# UGN Studios visual identity

The original three-panel emblem uses a hollow isometric frame, a suspended facet and an open geometric U. The orbit on the splash consists of rotated vector contours. The wordmark uses DejaVu Sans. All vectors, PNG exports, Android layers, density variants, installer artwork and the ten-resolution ICO are in ugn/art. Rebuild with Python 3, Pillow, Inkscape and DejaVu Sans installed.

```sh
python3 ugn/art/export.py
python3 ugn/validate.py
```

After changing artwork, synchronize the development copies of splash.png, the two winblender ICO files and the two emblem SVGs before validation. Release preparation copies the exports from ugn/art. The monochrome About and menu resources retain upstream icon identifiers. The external application ID differs from the Java namespace to preserve native bindings.

UGN Cosmic uses deep navy #10162b, violet #623db6 and cyan #52ecff. Factory preferences initialize a copy of the upstream theme. The matching XML preset allows switching back from Blender Dark or Light in Preferences → Themes. Existing preferences take priority. The generator in ugn/theme.py maps each field to its native and RNA names. Compare menu hover, selection, inactive text and status colors at 100%, 150% and 200% scaling. Color contrast and icon legibility still need in-app review.
