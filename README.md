# Benjamin Andrew Slates — Portfolio

A responsive static portfolio positioning Benjamin Andrew Slates primarily as a Red Teamer and offensive security professional, with software development as complementary expertise. It uses semantic HTML, CSS, and a small vanilla JavaScript file; no package installation or build step is required.

## Run locally

From this directory, start a static server:

```bash
python3 -m http.server 8080
```

Open <http://localhost:8080>. External Google Fonts and the public GitHub API are optional; repository links and a local fallback remain available when either service is unreachable.

## Deploy

Deploy the repository root as a static site. `vercel.json` explicitly publishes the root directory, routes `/` to `index.html`, and sets security headers. The included `_headers` supplies equivalent Netlify-style headers. In Vercel, set **Root Directory** to the directory containing `index.html` (the repository root), use the **Other** framework preset, and leave the build command empty. Enable HSTS only after HTTPS is confirmed for the deployment and all relevant subdomains. Update the canonical and social-sharing URLs if the production domain changes.

## Structure

```text
index.html                  Page content, metadata, and structured data
styles.css                  Responsive visual system and reduced-motion behavior
app.js                      Navigation, terminal, separate project filters, GitHub metadata
public/images/profile/      Optimized WebP portfolio portraits
public/resume/resume.pdf    Existing resume (source copy remains at repository root)
public/icons/               Uploaded BAS logo, favicon, touch, PWA, and maskable icons
manifest.webmanifest        Installable PWA metadata
service-worker.js           Offline cache for core portfolio assets
certs/                      Existing learning certificates
graph.html                  Existing interactive knowledge graph
```

The root source portraits are preserved. `hero.webp` derives from the transparent `hero.png`; the about and full-body images retain their source backgrounds and original pixels. They are not AI-generated or facially retouched.

## Integrations and known limits

- Public repository metadata is fetched directly from GitHub's unauthenticated API, cached in browser storage for six hours, and limited to eleven selected owned repositories grouped into Red Team/security and software development projects. A local fallback is rendered if the API is unavailable. No token is used or exposed.
- Websites are shown in a responsive table with direct links. No embedded previews or iframe permissions are used.
- The PWA manifest and service worker enable installation and an offline fallback for the cached portfolio, portraits, icons, and resume. HTTPS (or localhost for development) is required for service workers.
- Contact is an honest `mailto:` alternative. No message-delivery backend is configured, so the site does not claim to submit or deliver form messages.
- The original static-site deployment has no server runtime. Contact API, server-side rate limiting, and host-level response headers beyond the included Netlify-style `_headers` require deployment infrastructure.

## Quality checks

No framework build or dependency audit applies because this project has no package manifest or third-party runtime dependencies. Check JavaScript syntax with `node --check app.js`; preview the site with the local server above. Browser rendering, screen-reader testing, Lighthouse scores, and deployment response headers must be measured on the final deployed host; they are not claimed as measured here.

## Verified profiles

- Website: <https://benslates.xyz>
- GitHub: <https://github.com/ben-slates>
- LinkedIn: <https://www.linkedin.com/in/ʙᴇɴᴊᴀᴍɪɴ-ᴀɴᴅʀᴇᴡ-ꜱʟᴀᴛᴇꜱ-a2a0b7213/>
- Discord: <https://discord.com/users/855313876983611439>
- Email: <hello@benslates.xyz>
- Built websites: <https://quizclubuaf.online>, <https://rynexsecurity.com>, <https://atiuaf.com>, <https://www.fyslstudio.com/>
