# Awez Ahmed Khan — Portfolio

This repository contains a Vite + React portfolio site with Tailwind CSS. The site is configured to build and deploy to GitHub Pages via a GitHub Actions workflow.
https://awez123.github.io/AwezAhmedKhan-portfolio/
Local setup (Windows `cmd.exe`):

```
cd C:\Users\awezk\Desktop\AwezAhmedKhan-portfolio
npm install
npm run dev
```

Build locally:

```
npm run build
npm run preview
```

To publish to GitHub Pages:

1. Create a new empty repository on GitHub (for example `AwezAhmedKhan-portfolio`).
2. Add the remote and push (replace `<username>` and `<repo>`):

```
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

The included GitHub Actions workflow will build the site and deploy to GitHub Pages when you push to `main`.

If you want the site at `https://<username>.github.io/<repo>/` you don't need extra changes. For a user/org site (root domain), you must name the repo `<username>.github.io`.
