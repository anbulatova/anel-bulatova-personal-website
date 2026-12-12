# Anel Bulatova — Personal Portfolio

A responsive, multilingual personal portfolio website in Kazakh, Russian and English. Built with HTML, CSS and vanilla JavaScript.

## Project structure

- `index.html` — detects the browser language or saved preference and opens the matching language page.
- `kk/index.html`, `ru/index.html`, `en/index.html` — language entry pages.
- `assets/css/styles.css` — shared responsive styling and light/dark themes.
- `assets/js/main.js` — multilingual content and interactions.
- `docs/` — project documentation.

## Run locally

1. Download or clone this repository.
2. Keep the folder structure unchanged.
3. Open `index.html` in a browser.
4. You can also open `kk/index.html`, `ru/index.html` or `en/index.html` directly.

No build tools or package installation are required.

## Features

- Kazakh, Russian and English content.
- Responsive layout for desktop, tablet and mobile.
- Language selector.
- Light/dark theme toggle.
- Contact form that prepares an email in the visitor's email application.
- Semantic HTML and basic keyboard accessibility.

## Personal content to verify before publishing

Please confirm that all biographical details, education dates, course names, extracurricular activities, achievements and employment information are accurate and approved for public display. Update `assets/js/main.js` if anything needs changing.

The email address is currently set to `an_bulatova@kbtu.kz` in `assets/js/main.js` and in the contact section of each language page. Change both places if needed.

## GitHub Pages deployment

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`.
5. Save and wait for the deployment URL to appear.

The site uses relative paths and is structured to work from the repository root on GitHub Pages.

## Technologies

HTML5, CSS3, vanilla JavaScript, GitHub.
