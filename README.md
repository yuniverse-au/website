# the yuniverse.

🌐 Web Site.

## Camcorder

Static pages in `public/`, copied into `dist/` as they are (no React):

| URL | File | Notes |
|---|---|---|
| `/Cam` | `public/Cam.html` | The app's page. |
| `/Camcorder` | `public/Camcorder.html` | Redirects to `/Cam` (meta refresh: GitHub Pages has no server redirects). |
| `/T#<frame>` | `public/T.html` | Where the app's QR codes land without the app. Decodes the frame inline; never shows, sends or logs it. No analytics or third-party scripts here, ever. |
| `/.well-known/assetlinks.json` | `public/.well-known/assetlinks.json` | Android App Links. |

`/T` and `/Cam` must be `T.html` / `Cam.html`, not `T/index.html`: GitHub Pages redirects a folder to its trailing-slash URL, and the app's link filter is the exact path `/T`. The React app also strips URL fragments on load, which is why `/T` is not a React route.

> **Known exception on `/T`: Cloudflare's detection script.** Cloudflare adds a script before `</body>` on every HTML page, `/T` included. It loads `/cdn-cgi/challenge-platform/scripts/jsd/main.js` (JavaScript Detections). It is still added with Bot Fight Mode and AI Labyrinth both off (checked December 2026), and no dashboard setting removes it on the Free plan. On `/T` its inline part runs, but the page's Content-Security-Policy blocks its script file and any request it makes, and the frame is already gone from the address bar by then. So nothing from the frame can leave the page. Keep `/T`'s CSP strict (no `'self'` in `script-src`, `default-src 'none'`) so it stays blocked. If Cloudflare later offers a switch for it, turn it off and delete this note.

`npm test` checks the `/T` decoder against the app's test codes. `npm run deploy` passes `--dotfiles` (otherwise `.well-known` is not published) and `--nojekyll` (otherwise Jekyll drops `.well-known`).

> **TODO (Dylan): App signing key.** `assetlinks.json` lists two SHA-256 fingerprints. Open Play Console → Test and release → App integrity → App signing, copy the **App signing key certificate** SHA-256, and add it to `sha256_cert_fingerprints` if it isn't already one of them. Without it, App Links won't verify for installs from Google Play. Check afterwards with
> `https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://yuniverse.au&relation=delegate_permission/common.handle_all_urls`
