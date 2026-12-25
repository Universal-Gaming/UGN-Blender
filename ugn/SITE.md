# UGN Model Engine website

Edit site/ on development/ugn-rebrand. It adapts the supplied website archive, with icon.svg and logo.svg copied from ugn/art and orbit.svg and stars.svg derived from the editor splash. The WebGL exercise is isolated in demo.html and loads Three.js r128 from cdnjs only when opened.

Serve locally with `python -m http.server 8080 --directory site --bind 127.0.0.1`. Check the mobile layout, wiki search, 3D exercise and download state. The hits.sh image counts repeat page loads on the production host only. A blocked image displays a dash. GitHub API failure likewise displays a dash for download totals.

Public package links use GitHub Releases only. Until a package is available, each platform shows build status. The owner may open a separate download fragment with the authenticated Cloud preview host ID. The website accepts only the pinned preview origin and keeps it in memory for that tab. Authentication remains the responsibility of the preview service. Never commit the private URL or include it on the public homepage. Keep private test files out of this tree. Publish packages only after satisfying UGN-RELEASE-STANDARDS.md. The page expects the exact Preview 1 package names and an uploaded SHA256SUMS in the same release. It counts matching package downloads across public releases, including the portable ZIP in Windows totals. It does not verify package contents or replace release checks.

GitHub Pages publishes the root of main. The original Blender revision is tagged upstream-blender-5087d6fa. The gh-pages branch is a historical snapshot. For site updates, copy only the reviewed public files from site/ to the main root in a separate worktree. Omit .nojekyll so the main _config.yml excludes the Blender source directories. Check for filename prefix collisions with Jekyll exclusions. In particular, use viewport.css because tools.css matches the tools directory exclusion.

Review the site-only diff, preserve unrelated changes and push without force. Wait for the Pages deployment to succeed, then verify https://universal-gaming.github.io/UGN-Blender/ and all referenced assets on mobile and desktop.
