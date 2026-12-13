Lina app static bundle
Entry point: index.html
Serve this whole folder from the site root over HTTPS, keeping the structure:
  index.html, manifest.webmanifest, sw.js, icons/, fonts/
Content types: .webmanifest -> application/manifest+json, .js -> text/javascript, .woff2 -> font/woff2
Cache: index.html and sw.js no-cache; icons and fonts long-lived.
No build step, no server, no API. Data stays on the phone (localStorage) and the service worker caches the shell for offline use.
