# Vatsalya Superspeciality Children Hospital — Website Revamp

Static, mobile-first website rebuild for **Vatsalya Superspeciality Children Hospital, Orderly Bazar, Varanasi** (`https://vatsalyavns.co.in/`).

## Stack
- Plain HTML5, CSS3 (`assets/css/styles.css`), and minimal vanilla JavaScript (`assets/js/main.js`)
- Static header and footer included in every HTML page so navigation works without JavaScript
- WebP images with explicit `width` and `height`, lazy loading below the fold, and click-to-load Google Maps
- `mail-handler.php` for appointment request form submissions (with honeypot spam check and consent validation)
- `.htaccess` for 301 redirects (`/vaccination_center/` → `/vaccination/`, `/Emergency/` → `/emergency/`), custom `404.html`, compression, and browser caching

## Local Preview
From the project root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/`. (Individual HTML files also use relative asset paths, so opening `index.html` directly displays full styling.)

## Pre-Launch Checklist
Review and resolve all `[CONFIRM]` and `[REVIEW BY DOCTOR]` items in [`TODO.md`](TODO.md) before pointing production traffic to this site, and test live email delivery from `mail-handler.php` on the target PHP host.
