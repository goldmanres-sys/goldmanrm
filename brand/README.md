# Goldman brand assets

Logos, Instagram designs and the scripts that make them. Brand only as Goldman.

## Colours and type
Charcoal #2B2D30, gold #C19434 (bright gold #D8AE4F on charcoal), ivory #F7F3EA. Inter ExtraBold for headlines, Inter SemiBold for supporting lines.

## Files
- `goldman-logo-full*.png`, `goldman-monogram*.png`: logos ("light" for dark backgrounds).
- `instagram/profile-picture.png`: 1080 x 1080, safe for the round crop.
- `instagram/highlight-covers/`: story highlight covers (Switch, Products, Free sample, Prices, Translation, HR & business, Export, Contact).
- `instagram/grid-covers/`: Reel covers for Switch Series 05 to 16. Text sits inside the middle 3:4 area so the profile grid crop keeps it. Charcoal and ivory alternate for a checkerboard grid.
- `instagram/grid-preview.png`: how the grid looks once all 12 are posted.

## Rebuilding
The designs are HTML rendered to PNG with Playwright (open source, github.com/microsoft/playwright). Edit the text in `tools/grid-covers.js` or `tools/highlight-covers.js`, update the paths at the top, and run `node tools/grid-covers.js`.
