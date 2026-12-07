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

`assetlinks.json` lists three SHA-256 fingerprints: the two from the app project, and the Play **App signing key certificate** (`deployment_cert.der` from Play Console → Test and release → App integrity, `FC:8E:7F:…:B2:4F`). If Play ever rotates the signing key, add the new fingerprint. Check with
`https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://yuniverse.au&relation=delegate_permission/common.handle_all_urls`
