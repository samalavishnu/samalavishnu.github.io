<<<<<<< HEAD
# Samala Vishnu Teja: Portfolio

Static portfolio site (HTML + CSS + vanilla JS). No build step, so it works on GitHub Pages as is.

## Deploy to `username.github.io`
1. On GitHub, create a **public** repo named exactly `<your-username>.github.io`
   (your username is `samalavishnu`, so the repo is `samalavishnu.github.io`).
2. Upload everything in this folder to the repo root (or use the git commands below).
3. Repo **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`** → Save.
4. Visit `https://samalavishnu.github.io` after a minute or two.

```bash
cd portfolio
git init
git add .
git commit -m "Add portfolio"
git branch -M main
git remote add origin https://github.com/samalavishnu/samalavishnu.github.io.git
git push -u origin main
```

## Customize
- **Photo:** put `photo.jpg` in `assets/`, then in `index.html` replace `<span>VT</span>` (inside `.avatar`) with `<img src="assets/photo.jpg" alt="Vishnu Teja">`.
- **Project GitHub links:** the cards link to your GitHub profile; swap in each repo URL.
- **Colors:** edit the CSS variables at the top of `css/style.css`.
- **Phone number:** left off on purpose since the site is public. Add it in the Contact section if you want.
- **Preview locally:** `python3 -m http.server` then open http://localhost:8000
=======
# Samala Vishnu Teja: portfolio

React + Vite portfolio, deployed to GitHub Pages by `.github/workflows/deploy.yml`.

```bash
npm install
npm run dev     # local preview
npm run build   # production build in dist/
```

Edit your content in `src/data.js`.
>>>>>>> 570901ac72270479e83fafeb933f7bff2f81dde0
