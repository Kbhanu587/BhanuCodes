# Koosa Bhanu Prasad — Python Full Stack Developer Portfolio

A responsive Single Page Application (SPA) built with **React.js (Create React App)** and modular **CSS3** featuring a dark glassmorphism design system.

## Project Structure

```text
koosa-bhanu-prasad-portfolio/
├── public/
│   ├── index.html
│   └── Koosa_Bhanu_Prasad_Resume.pdf   # Your resume PDF for direct download
├── src/
│   ├── assets/
│   │   └── images/                     # Place profile.jpg (or .png/.webp) here
│   ├── components/
│   │   ├── About.js
│   │   ├── Contact.js
│   │   ├── Education.js
│   │   ├── Footer.js
│   │   ├── Github.js
│   │   ├── Hero.js
│   │   ├── Icons.js
│   │   ├── Navbar.js
│   │   ├── Projects.js
│   │   └── Skills.js
│   ├── data/
│   │   └── portfolioData.js            # All resume content, projects & URLs
│   ├── hooks/
│   │   └── useScrollReveal.js          # Scroll reveal & active nav tracking
│   ├── styles/
│   │   ├── About.css
│   │   ├── Contact.css
│   │   ├── Education.css
│   │   ├── Footer.css
│   │   ├── Github.css
│   │   ├── Hero.css
│   │   ├── Navbar.css
│   │   ├── Projects.css
│   │   ├── Skills.css
│   │   └── global.css
│   ├── App.js
│   └── index.js
└── package.json
```

## Quick Setup Guide

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add your Resume PDF (if not already included):**
   Place your resume inside `public/` named `Koosa_Bhanu_Prasad_Resume.pdf`.

3. **Add your Profile Photograph:**
   Place your headshot inside `src/assets/images/` named `profile.jpg` (also supports `.png` or `.webp`). It will automatically replace the `KBP` monogram placeholder.

4. **Configure GitHub & Project URLs (Optional):**
   Edit `src/data/portfolioData.js` to add your `github.username`, `github.profileUrl`, and individual `repoUrl` / `demoUrl` links once published.

5. **Enable Direct Contact Form Submissions (Optional):**
   Get a free access key from [Web3Forms](https://web3forms.com/) and paste it into `contact.web3formsAccessKey` in `src/data/portfolioData.js`. Without a key, submitting the form opens the visitor's email client pre-addressed to `kusabhanuprasad@gmail.com`.

6. **Run Locally & Build:**
   ```bash
   npm start
   npm run build
   ```
