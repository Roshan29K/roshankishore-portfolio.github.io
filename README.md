# Roshan Kishore — Portfolio Website

A standalone, zero-cost static portfolio built in **British Editorial** style, ready to host for free on **GitHub Pages**.

## Local Preview

Run a local server from the `portfolio/` folder:

```bash
cd portfolio
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Deploy for Free on GitHub Pages

1. Create a free GitHub account (if you don't have one) and create a new public repository named `<your-github-username>.github.io` (for example, `roshankishore91.github.io`).
2. Upload the contents of this `portfolio/` folder (`index.html`, `styles.css`, `script.js`, and `assets/` if you add a photo) — either via **Add file → Upload files** on GitHub.com or via Git:
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-github-username>/<your-github-username>.github.io.git
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings → Pages**, ensure **Source** is set to **Deploy from a branch** (`main` / `/ (root)`). Within 1–2 minutes, your site will be live at `https://<your-github-username>.github.io`.
4. Once live, update `portfolio_url` in `config/profile.yml` and `cv.md` to replace your old Wix URL.

## Adding a Portrait Photo

1. Save your headshot as `portfolio/assets/portrait.jpg`.
2. In `portfolio/index.html`, uncomment the `<img src="assets/portrait.jpg" ... />` line inside `.portrait-card` and remove or comment out `<div class="monogram">RK</div>`.
