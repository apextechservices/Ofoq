# OFOQ Real Estate Development / أفق للتطوير العقاري

A static website in Arabic and English. No build step.

## Publish with GitHub Pages
1. Create a repository and upload everything in this folder. `index.html` must sit at the top level.
2. Open **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.

## Languages
The site opens in Arabic. The button in the menu bar switches language and the browser remembers the choice.
Add `#en` to the address to link straight to the English version.

## Editing
- `index.html`: Arabic text, with the English beside it in `data-en`
- `js/main.js`: projects, rooms, tower and calculator. Text is written as `['Arabic', 'English']`
- `css/style.css`: colours, type and layout
- `img/`: photos and logo

## Before going live
- The contact form is a demo and does not send anything yet.
- Company details, projects, prices and figures are placeholders. Photos are from Unsplash.

GSAP, Lenis and the Google Fonts load from public CDNs.
