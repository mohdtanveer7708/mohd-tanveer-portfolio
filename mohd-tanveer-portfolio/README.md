# Mohd Tanveer — Personal Portfolio Website

A futuristic, responsive personal portfolio website built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** for **Mohd Tanveer** (`AI & Data Science Engineer | Aspiring Full Stack Developer`).

## Project Structure

```text
mohd-tanveer-portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    │   ├── profile-avatar.jpg
    │   ├── skin-cancer-ai.jpg
    │   └── driver-drowsiness-ai.jpg
    ├── icons/
    │   └── favicon.svg
    └── resume/
        └── README.txt
```

## Key Features

- **Dynamic Toggle Navigation**: Sticky glassmorphism navbar on desktop with active link detection (`IntersectionObserver`), plus an animated mobile navigation drawer with backdrop overlay, close button, outside-click dismissal, `Escape` key support, background scroll lock, and ARIA accessibility attributes.
- **Hero Section**: Typing animation cycling through `Aspiring Full Stack Developer`, `AI Enthusiast`, and `Software Developer`, alongside portrait photo, CTA buttons, and GitHub/LinkedIn links.
- **About Me & Education**: Accurate academic summary (`Bachelor of Engineering in Artificial Intelligence and Data Science`, `Government Engineering College Bidar`, `CGPA: 7.52`) and animated timeline indicator.
- **Technical Skills**: Interactive category filters (`All`, `Frontend`, `Programming & DB`, `Developer Tools`, `Technology Interests`) with honest representation (no fabricated percentages).
- **AI Projects**: Displays *Skin Cancer Detection Using AI* and *Driver Drowsiness Detection Using AI* with interactive overview modals and clearly marked pending repository/demo placeholders.
- **Contact Form & Direct Channels**: Client-side required and email-format validation with accessible error messages, honest static-site feedback (no fake email delivery claim), phone (`+91 7795398835`), LinkedIn, and GitHub links.
- **Utilities**: Scroll progress bar, scroll-reveal animations (`prefers-reduced-motion` aware), toast notifications, back-to-top button, and dynamic copyright year.

## Running Locally

You can run the site locally using any static HTTP server from the `mohd-tanveer-portfolio` directory:

### Option 1: Python
```bash
cd mohd-tanveer-portfolio
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

### Option 2: Node.js (`npx serve`)
```bash
cd mohd-tanveer-portfolio
npx serve . -l 8080
```

### Option 3: VS Code Live Server
Open `mohd-tanveer-portfolio/index.html` in VS Code and click **Go Live**.
