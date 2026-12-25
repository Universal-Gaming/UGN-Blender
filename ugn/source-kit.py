# SPDX-License-Identifier: GPL-3.0-or-later
"""Package an already prepared source tree plus build inputs. No signing material."""
from pathlib import Path
import argparse, hashlib, io, json, re, subprocess, tarfile
from prepare import PINS

project = Path(__file__).resolve().parent.parent
libraries = ['07d7c9eb3349974f2d52d3f570b367951037100c',
             '14eb5d119dd3eaf16f92bbae7e59f46c3874659e']


def git(root, *args):
    return subprocess.check_output(['git','-C',root,*args],text=True).strip()


def index(root, mirror, platform):
    result = subprocess.run(['cmake', '-DROOT='+root.as_posix(), '-P',
                             project/'ugn/source-index.cmake'], check=True, capture_output=True, text=True)
    sources = {}
    for rev in libraries:
        for line in git(mirror, 'ls-tree', rev).splitlines():
            meta, name = line.split('\t')
            sources.setdefault(name,(rev,meta.split()[-1]))
    entries = []
    for line in result.stderr.splitlines():
        if not line.startswith('ROW|'):
            continue
        _, lib, name, algo, digest, version, url, license_id = line.split('|',7)
        rev, oid = sources[name]
        pointer = git(mirror,'cat-file','blob',oid)
        sha = re.search(r'oid sha256:([0-9a-f]{64})',pointer)[1]
        if algo.upper()=='SHA256' and sha.lower()!=digest.lower():
            raise ValueError('Source mismatch: '+name)
        entries.append(dict(library=lib,version=version,archive=name,license=license_id,
                            upstream=url,checksum=algo+':'+digest,sha256=sha,revision=rev))
    if not entries:
        raise ValueError('No dependencies found')
    return dict(platform=platform,mirror='https://projects.blender.org/blender/lib-source.git',
                dependencies=entries)


def pack(platform, root, mirror, output, deps, revision):
    revision = git(project,'rev-parse','--verify','--end-of-options',revision+'^{commit}')
    if git(root,'rev-parse','HEAD') != PINS[platform]:
        raise ValueError('Unexpected upstream revision')
    output.mkdir(parents=True, exist_ok=True)
    manifest = index(root,mirror,platform)
    actual = dict(re.findall(r'^\| `([^`]+)` \| `([^`]+)`', deps.read_text(), re.M))
    pins = {entry['library']: entry for entry in manifest['dependencies']}
    if not actual or actual.keys() != pins.keys():
        raise ValueError('Library list disagrees with the pinned binary dependency inventory')
    for lib, version in actual.items():
        if version == pins[lib]['version']:
            continue
        if (platform, lib, version, pins[lib]['version']) != ('windows','BROTLI','1.0.9','1.0.10'):
            raise ValueError('Check dependency mismatch for '+lib)
        # Windows binaries predate the Brotli update in the Blender source checkout.
        pins[lib]['build_recipe_version'] = '1.0.10'
        oid = git(mirror,'show',libraries[1]+':brotli-v1.0.9.tar.gz')
        sha = 'f9e8d81d0405ba66d181529af42a3354f838c939095ff99930da6aa9cdf6fe46'
        if 'oid sha256:'+sha not in oid:
            raise ValueError('Unexpected Brotli source')
        pins[lib].update(version=version, archive='brotli-v1.0.9.tar.gz', sha256=sha,
                         checksum='SHA256:'+sha,revision=libraries[1],
                         upstream='https://github.com/google/brotli/archive/refs/tags/v1.0.9.tar.gz')
    manifest.update(ugn=revision,blender=PINS[platform],submodules=git(root,'ls-tree','HEAD:lib').splitlines())
    info = output/'dependency-sources.json'
    info.write_text(json.dumps(manifest,indent=2)+'\n')
    files = git(root,'ls-files','-z').strip('\0').split('\0')
    files.append('scripts/presets/interface_theme/UGN_Cosmic.xml')
    if platform=='android':
        files.append('release/android/app/src/main/java/org/blender/blender/Navigation.java')
    kit = output/('UGN-Model-Engine-Preview-1-'+platform.title()+'-source.tar.gz')
    with tarfile.open(kit.with_suffix('.partial'),'w:gz',compresslevel=2) as tar:
        def add(file, path):
            if file.suffix.lower() in ('.key','.jks','.keystore','.p12','.pem') or file.name=='local.properties':
                raise ValueError('Unexpected private file: '+path)
            if not file.is_symlink() and file.stat().st_size<200:
                if file.read_bytes().startswith(b'version https://git-lfs.github.com/spec/v1'):
                    raise ValueError('Unresolved Git LFS entry: '+path)
            tar.add(file,arcname=path,recursive=False)
        for name in files:
            if name.startswith(('tests/','doc/')) and not name.startswith('doc/license/'):
                continue
            f = root/name
            if f.is_dir() and not f.is_symlink():
                continue
            add(f,'prepared/'+name)
        # Read release inputs from the exact commit, excluding local working changes.
        tracked=git(project,'ls-tree','-r','--name-only',revision,'--','ugn','.github/workflows',
                    'source/blender/windowmanager/intern/wm_splash_screen.cc',
                    'scripts/startup/bl_ui/space_topbar.py')
        docs=[n for n in git(project,'ls-tree','--name-only',revision).splitlines() if n.endswith('.md')]
        for name in tracked.splitlines()+docs:
            if Path(name).suffix in ('.key','.jks','.keystore','.p12','.pem') or name.endswith('local.properties'):
                raise ValueError('Unexpected private file')
            content=subprocess.check_output(['git','-C',project,'show',revision+':'+name])
            if content.startswith(b'version https://git-lfs.github.com/spec/v1'):
                raise ValueError('Missing LFS data for '+name)
            entry=tarfile.TarInfo('project/'+name)
            entry.size=len(content)
            tar.addfile(entry,io.BytesIO(content))
        add(Path(__file__), 'source-kit.py')
        add(project/'ugn/source-index.cmake','source-index.cmake')
        add(info,info.name)
        add(deps,'deps.md')
        if platform=='android':
            add(root/'lib/linux_x64/deps.md','host-deps.md')
            for file in sorted((root/'release/android/app/src/main/assets/UGN-Licensing').rglob('*')):
                if file.is_file() and file.relative_to(root).as_posix() not in files:
                    add(file,'prepared/'+file.relative_to(root).as_posix())
            for file in sorted((output/'runtime-notices').glob('*')):
                add(file,'runtime-notices/'+file.name)
    kit.with_suffix('.partial').replace(kit)
    print(platform, len(manifest['dependencies']),kit.name,hashlib.file_digest(kit.open('rb'),'sha256').hexdigest())


if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('platform', choices=PINS)
    cli.add_argument('--revision',required=True,help='UGN source commit recorded by the native build')
    for arg in ['root','mirror','output','deps']:
        cli.add_argument(arg,type=Path)
    args=cli.parse_args()
    pack(args.platform,args.root.resolve(),args.mirror,args.output,args.deps,args.revision)
