# SPDX-License-Identifier: GPL-3.0-or-later
"""Apply Preview 1 to a clean pinned checkout, never to upstream main."""
import argparse
from pathlib import Path
import shutil
import subprocess
import theme

HERE = Path(__file__).resolve().parent
ART = HERE / 'art'
PINS = {'windows': '6dba84d904e6d8ed72ba6c96396bd0417bf821b5',
        'android': '2ca6aa7b2800179e5e80ceff261168b274265e7a'}
APP = 'us.universalgaming.ugnblender'


def replace(path, old, new):
    src = path.read_text(encoding='utf8')
    if old not in src:
        raise ValueError(f'Missing anchor {old!r} in {path}')
    path.write_text(src.replace(old, new), encoding='utf8')


def menu(root):
    path = root / 'scripts/startup/bl_ui/space_topbar.py'
    source = (HERE.parent / path.relative_to(root)).read_text(encoding='utf8')
    anchor = '        layout.operator("wm.splash_about")'
    links = source[source.index(anchor):].split('\n\n', 1)[0]
    replace(path, anchor, links)
    replace(path, 'layout.menu("TOPBAR_MT_blender", text=""',
            'layout.menu("TOPBAR_MT_blender", text="UGN"')
    replace(path, 'layout.menu("TOPBAR_MT_blender", text="Blender")',
            'layout.menu("TOPBAR_MT_blender", text="UGN Model Engine")')
    replace(path, 'class TOPBAR_MT_blender(Menu):\n    bl_label = "Blender"',
            'class TOPBAR_MT_blender(Menu):\n    bl_label = "UGN Model Engine"')
    replace(path, 'Load Factory Blender Settings', 'Load Factory Settings')


def common(root):
    wm = root / 'source/blender/windowmanager/intern'
    splash = wm / 'wm_splash_screen.cc'
    replace(splash, '/* Blender logo. */', '  /* UGN emblem. */')
    replace(splash, '0.2f * dialog_width', '0.085f * dialog_width')
    for icon in ('blender', 'blender_logo_large'):
        shutil.copyfile(ART / 'light.svg', root / f'release/datafiles/icons_svg/{icon}.svg')
    menus = root / 'scripts/startup/bl_operators/wm.py'
    replace(menus, 'label = "Blender Dark"', 'label = "UGN Cosmic"')
    replace(menus, 'text="Support", icon=\'URL\').url = "https://www.blender.org/support/"',
            'text="UGN Support", icon=\'URL\').url = "https://github.com/Universal-Gaming/UGN-Blender/issues"')
    replace(menus, 'Blender is free software', 'UGN Model Engine is free software')
    rc = root / 'release/windows/icons/winblender.rc'
    replace(rc, '"Blender Foundation"', '"UGN Studios"')
    replace(rc, ', "Blender"', ', "UGN Model Engine Preview 1"')
    for name in ('winblender', 'winblenderfile'):
        shutil.copyfile(ART / 'app.ico', rc.with_name(name + '.ico'))


def android_compiler_fixes(root):
    # Backport the KD-tree fix from upstream 5087d6fa for NDK r28c Clang.
    replace(root / 'source/blender/blenlib/intern/kdtree.cc',
            'this->allocator->allocate_array<Node>(batch_size)',
            'this->allocator->template allocate_array<Node>(batch_size)')


def android_paint_atomics(root):
    # NDK r28c libc++ lacks atomic_ref. Blender's uint32 helpers provide
    # sequential consistency, covering the original acquire/release pair.
    paint = root / 'source/blender/editors/sculpt_paint/mesh/paint_image_3d.cc'
    replace(paint, '#include <atomic>', '#include "atomic_ops.h"')
    replace(paint, 'std::atomic_ref<uint32_t> pushed(tile_pushed[tile_index]);',
            'uint32_t *pushed = &tile_pushed[tile_index];')
    replace(paint, 'pushed.load(std::memory_order_acquire)', 'atomic_load_uint32(pushed)')
    replace(paint, 'pushed.store(1, std::memory_order_release);', 'atomic_store_uint32(pushed, 1);')


def android_vulkan_headers(root):
    # The ARM64 bundle only provides SPIR-V. r28c's system headers predate
    # VK_KHR_dynamic_rendering_local_read. Keep the device loader and ABI.
    headers = root / 'lib/linux_x64/vulkan/include/vulkan/vulkan_core.h'
    if 'VK_KHR_DYNAMIC_RENDERING_LOCAL_READ_EXTENSION_NAME' not in headers.read_text():
        raise ValueError('Missing pinned Vulkan 1.4.341 headers for Android')
    setting = 'set(VULKAN_INCLUDE_DIRS "${LIBDIR}/vulkan/include")'
    replace(root / 'build_files/cmake/platform/platform_unix.cmake', setting,
            setting + '\n      list(APPEND VULKAN_INCLUDE_DIRS "${CMAKE_SOURCE_DIR}/lib/linux_x64/vulkan/include")')


def android_shared_runtime(root):
    # The pinned ARM64 libraries use a newer libc++ than the r28c compiler.
    # Select one identical shared runtime for both the linker and APK.
    anchor = 'add_library(blender SHARED ${SRC})'
    replace(root / 'source/creator/CMakeLists.txt', anchor, anchor + '''
  set(ugn_runtime "${CMAKE_BINARY_DIR}/ugn-runtime")
  if(NOT EXISTS "${ugn_runtime}/libc++_shared.so")
    message(FATAL_ERROR "Stage the UGN ARM64 runtime before configuring (ugn/android.sh)")
  endif()
  target_link_directories(blender BEFORE PRIVATE "${ugn_runtime}")
  set_property(TARGET blender APPEND PROPERTY LINK_DEPENDS "${ugn_runtime}/libc++_shared.so")''')
    replace(root / 'build_files/cmake/platform/platform_android_stage.cmake',
            'set(libcxx_shared "${ndk_toolchain_dir}/sysroot/usr/lib/${ANDROID_ARCH_TRIPLE}/libc++_shared.so")',
            'set(libcxx_shared "${GRADLE_STAGING_DIR}/../ugn-runtime/libc++_shared.so")')


def android(root):
    android_compiler_fixes(root)
    android_shared_runtime(root)
    android_paint_atomics(root)
    android_vulkan_headers(root)
    app = root / 'release/android/app'
    main = app / 'src/main'
    res = main / 'res'
    replace(app / 'build.gradle', "applicationId = 'org.blender.blender'", f"applicationId = '{APP}'")
    replace(app / 'build.gradle', 'debuggable = true', 'debuggable = false')
    tools = root / 'build_files/cmake/platform/platform_android_gradle.cmake'
    replace(tools, 'org.blender.blender/.BlenderActivity', APP + '/org.blender.blender.BlenderActivity')
    for command in ('force-stop', 'clear'):
        replace(tools, command + ' org.blender.blender', command + ' ' + APP)
    java = main / 'java/org/blender/blender/BlenderActivity.java'
    src = java.read_text().replace('import java.util.Collections;','')
    java.write_text(src[:src.index('        /* Utility hook')] +
                    '        List<String> arguments = new ArrayList<>();\n'
                    '        Intent intent = getIntent();\n\n' +
                    src[src.index('        /* Support opening'):])
    replace(main / 'AndroidManifest.xml', 'android:screenOrientation="userLandscape"',
            'android:resizeableActivity="true"')
    replace(res / 'values/strings.xml', '>Blender<', '>UGN Model Engine<')
    replace(res / 'values/colors.xml', '#181818', '#0b1025')
    shutil.copyfile(ART / 'background.xml', res / 'values/ic_launcher_background.xml')
    for name in ('foreground','monochrome'):
        shutil.copyfile(ART / (name+'.xml'), res / f'drawable/ic_launcher_{name}.xml')
    for path in res.glob('mipmap-*/ic_launcher*.webp'):
        shutil.copyfile(ART / (path.parent.name.split('-')[1]+'.webp'), path)
    navigation(main)


def navigation(main):
    java = main / 'java'
    shutil.copyfile(HERE / 'Navigation.java', java / 'org/blender/blender/Navigation.java')
    surface = java / 'org/libsdl/app/SDLSurface.java'
    replace(surface, '    // Touch events', '''    private final org.blender.blender.Navigation navigation = new org.blender.blender.Navigation();

    // Touch events''')
    anchor = 'public boolean onTouch(View v, MotionEvent event) {'
    replace(surface, anchor, anchor + '\n        if (navigation.handle(v, event)) return true;')
    replace(surface, 'void handlePause() {', 'void handlePause() {\n        navigation.release();')


def prepare(platform, root):
    head = subprocess.check_output(['git','rev-parse','HEAD'], cwd=root, text=True).strip()
    if head != PINS[platform]:
        raise ValueError(f'Unexpected upstream revision {head}')
    menu(root)
    wm = root / 'source/blender/windowmanager/intern'
    win = wm / 'wm_window.cc'
    replace(win, 'StringRef("Blender")', 'StringRef("UGN Model Engine")')
    replace(win, 'StringRef(" — Blender ")', 'StringRef(" — UGN Model Engine ")')
    splash = wm / 'wm_splash_screen.cc'
    credits = (HERE.parent / splash.relative_to(root)).read_text(encoding='utf8')
    credits = credits[credits.index('  uiItemL_ex(&col, IFACE_("UGN Model Engine"'):]
    replace(splash, '  uiItemL_ex(&col, IFACE_("Blender"), ICON_NONE, true, false);',
            credits.split('\n\n')[0])
    replace(splash, 'About Blender', 'About UGN Model Engine')
    replace(splash, 'information about Blender', 'information about UGN Model Engine')
    shutil.copyfile(ART / 'splash.png', root / 'release/datafiles/splash.png')
    common(root)
    theme.apply(root)
    if platform == 'android':
        android(root)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('platform', choices=PINS)
    parser.add_argument('checkout', type=Path)
    args = parser.parse_args()
    prepare(args.platform, args.checkout.resolve())
