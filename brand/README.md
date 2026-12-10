# Goldman brand assets

Logos, Instagram designs and the scripts that make them. Brand only as Goldman.

## Colours and type
Logo colours: charcoal #2B2D30, gold #C19434, ivory #F7F3EA. Instagram accents (Dec 2026): eco green #1E8A55 / #2BB673, sunshine gold #F6C445, mint #5BE39A. Inter Black for headlines. 

## Brand toolkit (gold logo, Dec 2026)
The logo is always 3D metallic gold. Everything is in `toolkit/`; the guide is `toolkit/Goldman-Brand-Toolkit.pdf`.
- `toolkit/logo/`: horizontal, stacked and wordmark (on dark, on light), 3D gold mark at 2540 x 4630 px, and vector SVG marks (gold gradient, solid gold, black, white).
- `toolkit/social/`: Instagram and WhatsApp avatar, LinkedIn, Facebook and YouTube banners.
- `toolkit/print/`: business card front and back (600 dpi).
- `toolkit/email/`: email signature banner.
- `toolkit/web/`: favicons and site images.
The older flat logos below stay for documents that need the SSM line.

## Files
- `goldman-logo-full*.png`, `goldman-monogram*.png`: logos ("light" for dark backgrounds).

- `instagram/highlight-covers/`: story highlight covers (Switch, Products, Free sample, Prices, Translation, HR & compliance, Medical supply, Export, Contact).
- `instagram/grid-covers/`: Reel covers for Switch Series 05 to 16. Text sits inside the middle 3:4 area so the profile grid crop keeps it. Four colourways (eco green, sunshine gold, charcoal, cream) rotate for a vibrant grid.
- `instagram/grid-preview.png`: how the grid looks once all 12 are posted.

## Rebuilding
The designs are HTML rendered to PNG with Playwright (open source, github.com/microsoft/playwright). Edit the text in `tools/instagram-covers.js`, update the paths at the top, and run `node tools/instagram-covers.js`.
