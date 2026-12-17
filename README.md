# Putting the Llanhafren game on a WordPress site

The game is one file: `llanhafren.html` (about 12 MB, videos included). It's shown on a page inside an iframe, so your theme's styles can't break the game and the game can't break your theme.

## 1. Upload the game file

**Option A: Media Library (simplest)**
1. In WordPress, go to **Media → Add New** and upload `llanhafren.html`.
2. Open the uploaded file and click **Copy URL to clipboard**.
   It will look something like `https://yoursite.org/wp-content/uploads/2026/12/llanhafren.html`.

If WordPress says *"Sorry, you are not allowed to upload this file type"* or the file is too big, use Option B.
- HTML uploads need an Administrator account on a self-hosted site.
- Some hosts limit uploads to 2–8 MB.

**Option B: your host's File Manager or FTP**
1. Upload `llanhafren.html` into `wp-content/uploads/` (or any folder on the site).
2. The address is then `https://yoursite.org/wp-content/uploads/llanhafren.html`.

## 2. Add it to a page

1. Edit the page, add a **Custom HTML** block.
2. Paste everything from `embed-snippet.html`.
3. Replace `GAME_URL` with the address from step 1.
4. Preview, then publish.

The snippet makes the frame grow to fit the game (no inner scrollbar), and scrolls the page back to the top of the game when it moves to a new screen.

If your site strips `<script>` from the block (some non-admin roles and WordPress.com plans do), the game still works: it shows in a fixed 900px-tall frame with its own scrollbar. Change `height:900px` in the snippet if you want it taller or shorter.

## Rebuilding after changes

The source used for this build is in `../build/`. It's a copy of the Figma Make project with the videos bundled. To change the game, edit `build/src/App.tsx` (Welsh text: `build/src/welsh.ts`), then run:

```bash
cd build && pnpm exec vite build && node make-single-file.mjs
```

This rewrites `wordpress/llanhafren.html`.
