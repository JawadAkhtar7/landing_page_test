# Know Your Gold – landing page

A one-page static site (gold value calculator, karat chart, unit converter, buying and selling tips) for testing ad networks. No build step.

## Deploy on Netlify

1. Netlify → **Add new site → Import an existing project → GitHub** → pick `landing_page_test`.
2. Leave the build command empty. Publish directory: `.` (already set in `netlify.toml`).
3. Click **Deploy**.

## Where the ads go

Each ad slot is a `<div>` in `index.html`, marked with an `<!-- AD SLOT -->` comment. Adsterra banners are loaded with `adSlot(key, width, height, mediaQuery)` (defined in `<head>`), so each banner loads only on screens where it fits. Empty slots take no space.

| Slot id | Size | Where |
|---|---|---|
| `ad-728x90` | 728×90 | Top banner, desktop |
| `ad-320x50` | 320×50 | Top banner, phones |
| `ad-300x250` | 300×250 | After the calculator |
| `ad-native` | Native banner | After the converter |
| `ad-160x600` | 160×600 | Right sidebar, wide screens only |
| `ad-160x300` | 160×300 | Under the 160×600, wide screens only |
| `ad-468x60` | 468×60 | Bottom of the page (screens 480 px and wider) |

Scripts that apply to the whole page (pop-under, social bar) go just before `</body>`.

The Smartlink is the "Sponsored" link in the hero section.
