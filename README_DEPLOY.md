# MistakeLab V34.2 — Modular Editorial Build

This GitHub Pages-ready build separates the application into HTML, CSS, JavaScript and image assets.

## Folders

- `index.html`: page structure, the GitHub Pages entry point
- `css/`: original styles, maintained in cascade order (4 files)
- `js/`: application scripts, maintained in original execution order (20 classic scripts)
- `assets/`: 6 unique image/GIF files, extracted losslessly from inline data URLs
- `.nojekyll`: ensures GitHub Pages serves the folder as plain static content

## Deploy

1. **Back up** your existing Supabase data from the app's Uploads & backup menu.
2. Extract the ZIP. The extracted folder contains `index.html`, `css`, `js`, `assets`, and `.nojekyll`.
3. In your existing GitHub repository, replace the root `index.html` with this `index.html` and upload **both folders recursively**: `css/`, `js/`, and `assets/`.
4. The easiest reliable way is via Git on your computer:

```bash
# In a fresh clone or an existing checkout of your GitHub repository:
git clone https://github.com/aadarshthe/Mistake-Lab-UPSC-Prelim-2027.git
cd Mistake-Lab-UPSC-Prelim-2027
# Copy index.html, css/, js/, assets/ and .nojekyll from this ZIP into this folder.
git add index.html css js assets .nojekyll
git commit -m "Deploy modular MistakeLab V34.2"
git push origin main
```

If you prefer the GitHub web uploader, use **Add file → Upload files** and drag the extracted files and directories together. Confirm folders remain in the paths shown below before committing. Do not upload the ZIP as the site source.

5. Confirm the latest green deployment in GitHub **Actions**.
6. Visit `https://aadarshthe.github.io/Mistake-Lab-UPSC-Prelim-2027/?v=34.2` and refresh. The landing/login/workspace shows **V34.2 · Modular Editorial**.

## Test

Start a local server in the project directory:

```bash
python3 -m http.server 5500
```

Open `http://localhost:5500/` in a browser. The external Supabase UMD SDK and PDF extraction packages still require internet access. For a quick code/link integrity check run `python3 verify.py`. If Node.js is installed, it checks JavaScript syntax too.

## Notes

- Existing Supabase project configuration, schema, and RLS policies are unchanged.
- No new database migration is required.
- Only the **public** Supabase client key is included in the browser source; do not add any secret/service_role keys.
- Browser-backed local data is origin-specific: running `file://` or `localhost` does not automatically read GitHub Pages local data; sign in and sync with Supabase.
- Only original files that are already public under this repository should be committed. Uploaded question and solutions PDFs remain private within Supabase Storage.
- Splitting large base64 data does not fix all network problems. A connection is required for CDN-hosted libraries and Supabase login.
