# Unresolved Preview 1 risks

* No validated installer, portable archive or signed APK. No owner or trademark approval.
* A full Windows release may need GPU vendor toolkits missing from hosted images. Confirm the configured device list and actual RTX 4050 rendering. User preferences, application IDs inside desktop shell registration and upstream paths can still overlap an existing Blender installation. Test on a clean account.
* Android uses upstream 5.3 alpha. Vulkan manifest filtering cannot certify driver support. Unsupported-device recovery, surface recreation, touch target sizes, on-screen shortcuts, gesture arbitration, keyboard focus, stylus behavior and low-memory handling still require work and device tests. Touch gestures currently translate to editor mouse and keyboard actions across the surface. An initial finger can select before a second finger lands.
* Android VIEW intents import a temporary copy. Saving that copy does not update the original provider URI. Reopening while already running, persistent document export, permission lifetimes and external asset paths remain unverified. Use Save As and backups. Verify file transfer before editing real work.
* The two 5.3 trees have different development histories. Do not assume round-trip compatibility, feature parity, GPU rendering, extension wheels or all simulations on mobile. No benchmark or stability claims.
