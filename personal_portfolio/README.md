# Personal Portfolio — Template

This repository contains a responsive, accessible 6-page personal portfolio template built with plain HTML, CSS and JavaScript.

Pages:
- index.html — Homepage
- childhood.html — Childhood
- education.html — Education
- skills.html — Skills & Talents
- aspirations.html — Future Aspirations
- contact.html — Contact

## How to use
1. Unzip the provided files.
2. Replace placeholder content (Your Name, images, and text) with your personal content.
3. Edit `assets/css/style.css` and `assets/js/script.js` as desired.

## Deploying to GitHub Pages
1. Create a new repository on GitHub named `personal-portfolio` (or your chosen name).
2. Initialize git locally:
   ```
   git init
   git add .
   git commit -m "Initial commit - personal portfolio"
   git branch -M main
   git remote add origin https://github.com/<yourusername>/personal-portfolio.git
   git push -u origin main
   ```
3. In the repository settings on GitHub, enable GitHub Pages from branch `main` (or `gh-pages`) and set folder to `/ (root)`.
4. Your site will be available at: `https://<yourusername>.github.io/personal-portfolio/`

## Security & Best Practices (brief)
- Do not store sensitive secrets (API keys, passwords) in the repo.
- Sanitize server-side inputs if you add a backend.
- Use HTTPS (GitHub Pages uses HTTPS by default).
- Add Content Security Policy and other headers when you host on a proper server.

## Accessibility & SEO tips
- Keep semantic HTML and use ARIA roles where necessary.
- Add meaningful alt text for images.
- Use descriptive page titles and meta descriptions (already included).
