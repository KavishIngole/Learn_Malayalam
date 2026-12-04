# Put Kili on GitHub Pages (about 5 minutes, free)

You need: a free GitHub account and the file `kili-web-github-pages.zip`.

1. **Unzip** `kili-web-github-pages.zip` on your computer. You get a folder with `index.html`, `sw.js`, `manifest.webmanifest`, icons, a `fonts` folder and a hidden `.nojekyll` file.
2. Go to **github.com > New repository**. Name it e.g. `kili-malayalam`, choose **Public**, click **Create repository**.
3. On the new repo page click **uploading an existing file**. Drag **everything inside** the unzipped folder (not the folder itself, and include the `fonts` folder) into the page. Click **Commit changes**.
   - Windows hides `.nojekyll` by default. It is optional, so it is fine if it doesn't upload.
4. Open **Settings > Pages**. Under "Build and deployment" pick **Source: Deploy from a branch**, **Branch: main**, folder **/ (root)**, then **Save**.
5. Wait 1-2 minutes and refresh the Pages screen. Your link appears at the top:
   `https://<your-github-name>.github.io/kili-malayalam/`

Then open that link on your phone:
- **Android (Chrome):** menu ⋮ > **Install app** / Add to Home screen.
- **iPhone (Safari):** Share > **Add to Home Screen**.

It works offline after the first visit. Progress is saved on each phone.

## Updating later
Upload the new files over the old ones (same names) and commit. Phones pick up the new version the next time the app is opened online (sometimes it takes one extra reopen).

## Notes
- Free GitHub Pages needs the repo to be **Public** (a private repo needs a paid plan).
- "Hear it" uses the phone's text-to-speech. Malayalam voice quality depends on the phone; Chrome on Android is best.
- The microphone speech check works in Chrome/Edge. In other browsers the app falls back to "I said it" self-check.
- Rebuild from source: `python3 app/web/tools/build_pages.py` (uses the latest lessons and app code).
