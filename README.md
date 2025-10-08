# Landing Page – Documentation

## 1️ Introduction
This is a **professional HTML/CSS/JS landing page template**, fully responsive and optimized for desktop and mobile.  
It can be used as a **landing page template for websites, Shopify, or WordPress** (as an HTML template to integrate).

**Key Features:**
- Fully responsive and mobile-friendly
- Smooth animations and elegant transitions
- Mobile dropdown menu with accordion behavior
- Semi-transparent navbar that appears on scroll
- Modern Google Fonts: Rubik & Zalando Sans
- Font Awesome icons included

---

## 2️ Folder Structure
landing-page/
│
├─ index.html → main landing page file
├─ style.css → main stylesheet
├─ script.js → JavaScript file
├─ images/ → all images used in the template
│ └─ sfondo.jpg
└─ README.md → this documentation


> All files are linked correctly, so opening `index.html` will display the fully working page.

---

## 3️ How to Use
1. **Open** `index.html` in any browser to view the landing page.  
2. **Edit content**:
   - Main title: `<h1>` inside `.hero-left`
   - Subtitle/description: `<z>` inside `.hero-right p`
   - CTA buttons: `<a class="cta">`
   - Feature boxes: `.feature-box`
3. **Replace images**:
   - Replace `images/sfondo.jpg` with your own image
   - Keep paths the same or update the `src` in `index.html`
4. **Modify colors and styles**:
   - Open `style.css` to customize colors, fonts, and backgrounds
   - Navbar: `.navbar` and `.navbar.scrolled`
   - CTA buttons: `.cta`
   - Feature boxes: `.feature-box`
5. **Mobile dropdown menu**:
   - JS handles the accordion behavior automatically
   - No changes needed unless you want a different behavior
6. **JavaScript**:
   - `script.js` handles hamburger menu, dropdowns, and navbar scroll effect
   - No modifications are required for default functionality

---

## 4️ External Libraries
- **Google Fonts**
```html
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@300;500;700&family=Zalando+Sans:wght@200;400;600&display=swap" rel="stylesheet">
```
- **Font Awesome (social icons, menu arrows, etc.)**
```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"/>
```
Both libraries are free for commercial use.

## 5️ License

- This template is distributed under the standard Creative Market license:

    - You may use it for personal projects or client projects, but reselling the template as-is is not allowed.

    - For resale or unlimited client usage, an extended license is required.

- All original content (HTML, CSS, JS, included images) is the property of the author and is licensed as described above.

- If you replace images or fonts with third-party assets, ensure they are free for commercial use.

6️⃣ Preview

Open index.html directly in your browser or deploy it online using GitHub Pages / Netlify / Vercel for a live demo.

