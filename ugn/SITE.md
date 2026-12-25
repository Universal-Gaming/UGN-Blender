# UGN Blender website

Edit site/ on development/ugn-rebrand. It adapts the supplied website archive, with icon.svg and logo.svg copied from ugn/art and orbit.svg and stars.svg derived from the editor splash. The WebGL exercise is isolated in demo.html and loads Three.js r128 from cdnjs only when opened.

Serve locally with `python -m http.server 8080 --directory site --bind 127.0.0.1`. Check the mobile layout, wiki search, 3D exercise and download state. The hits.sh image counts repeat page loads on the production host only. A blocked image displays a dash. GitHub API failure likewise displays a dash for download totals.

Downloads use public GitHub Releases only. Keep private test files out of this tree. Publish packages only after satisfying UGN-RELEASE-STANDARDS.md. The page expects the exact Preview 1 package names and an uploaded SHA256SUMS in the same release. It counts matching package downloads across public releases, including the portable ZIP in Windows totals. It does not verify package contents or replace release checks.

Publish only the site subtree with GitHub Pages set to gh-pages at the root. From a clean development checkout, after reviewing and pushing changes, run the following. Stop on a non-fast-forward and reconcile other edits.

    git fetch origin refs/heads/gh-pages:refs/remotes/origin/gh-pages
    git diff --stat origin/gh-pages HEAD:site
    # Review the diff before proceeding. Only publish the intended site changes.
    publish=$(git commit-tree HEAD:site -p origin/gh-pages -m "Publish site from $(git rev-parse HEAD)")
    git push origin "$publish:refs/heads/gh-pages"
