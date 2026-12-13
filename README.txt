Lina app static bundle (real app build, not a snapshot)
Entry point: index.html
Serve this whole folder from the site root over HTTPS, keeping the structure:
  index.html, app.js, app.css, kit.css, manifest.webmanifest, sw.js, icons/, fonts/
Content types: .webmanifest -> application/manifest+json, .js -> text/javascript, .woff2 -> font/woff2
Cache: index.html, sw.js and app.js no-cache; icons and fonts long-lived.
No build step, no server, no API. The list is stored in localStorage on the phone and the service worker caches the shell for offline use.
