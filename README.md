# Wish Disc — iPod Classic

A static page that recreates the iPod Classic album browsing experience using the 11 albums from https://my-wish-disc.vercel.app/

## Mobile test

Run a local server from this folder:

```bash
python -m http.server 8000 --bind 0.0.0.0
```

Then open on the phone (same Wi-Fi as this PC):

- `http://<PC-LAN-IP>:8000/`
- or `http://localhost:8000/` on the PC itself

On mobile:
- Drag up/down on the screen or click wheel to scroll the album list.
- Tap the center of the wheel to open the cover.
- Tap Back / Prev / Next to navigate.
- Use All / Vinyl / CD filters.

No build step required — just `index.html`, `styles.css`, and `app.js`.
