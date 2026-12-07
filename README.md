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

`assetlinks.json` lists five SHA-256 fingerprints:

| Fingerprint | Comes from |
|---|---|
| `D8:0B:0E:B6:B0:A6:BE:F2:F7:14:EB:68:86:80:C6:4F:84:63:08:C1:58:D9:70:FE:5F:AE:57:2E:29:35:17:58` | The app project (the original two; check there which key each is) |
| `B6:3B:A8:0F:25:E6:E3:49:8E:3D:B2:60:A5:F7:1C:E0:74:2E:19:81:44:E2:F9:BF:30:34:B4:C7:62:D4:32:F4` | The app project (the original two; check there which key each is) |
| `FC:8E:7F:0A:5D:71:21:11:46:EE:93:C2:34:07:50:4D:FE:B7:13:0E:A2:72:DB:6D:D0:36:28:0C:DD:DB:B2:4F` | `deployment_cert.der`: Play app signing key certificate |
| `51:EB:AE:28:AC:47:96:63:D2:A9:AE:57:3D:0D:0C:32:80:96:CA:AF:68:98:14:29:4D:F9:67:55:E0:C1:BB:5D` | `hybrid_classical_cert.der` |
| `26:BB:B3:3E:6E:98:B9:0B:E2:69:8D:27:BF:B0:99:41:33:C9:CF:DA:97:82:45:2A:E6:BA:B9:CA:A1:BF:2E:66` | `hybrid_pqc_cert.der` |

The last three are from `certificates.zip`, downloaded from Play Console → Test and release → App integrity. If Play ever rotates the signing key, add the new fingerprint. Check with
`https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://yuniverse.au&relation=delegate_permission/common.handle_all_urls`
