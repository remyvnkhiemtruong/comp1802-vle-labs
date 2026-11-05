# COMP1802 — Web Design Projects (VLE)

A complete collection of **HTML5, CSS3, and jQuery** web design projects for **COMP1802**, featuring a clean English interface, modular directory layout, offline-ready local assets, and automated GitHub Pages deployment.

- **Live Demo:** https://remyvnkhiemtruong.github.io/comp1802-vle/
- **Repository:** https://github.com/remyvnkhiemtruong/comp1802-vle
- **Author:** Truong Minh Khiem (**Remy / RemyVN**)
- **Class:** `52.01.CNTT.B` — Faculty of Information Technology, Ho Chi Minh City University of Education (**HCMUE**)

---

## Table of Contents

1. [Technology Stack](#technology-stack)
2. [Directory Structure](#directory-structure)
3. [Live Demo & Quick Navigation](#live-demo--quick-navigation)
4. [Detailed Module Breakdown](#detailed-module-breakdown)
   - [Personal Website](#personal-website)
   - [Informatics Club Member Registration Form](#informatics-club-member-registration-form)
   - [Contact Us Form](#contact-us-form)
   - [Modular Feedback Form](#modular-feedback-form)
   - [HTML5 Web Layout & TechStore](#html5-web-layout--techstore)
5. [Running Locally](#running-locally)
6. [Deployment](#deployment)
7. [License & Contact](#license--contact)

---

## Technology Stack

| Layer | Technologies & Standards Used |
| --- | --- |
| **Markup** | Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<aside>`, `<section>`, `<article>`, `<footer>`, `<details>`, `<progress>`, `<output>`, `<datalist>`, `<iframe>`) |
| **Styling** | CSS3 (Flexbox, CSS Grid, `box-sizing`, `border-radius`, `box-shadow`, `text-shadow`, multi-layered `background-image` gradients, transitions, responsive media queries) |
| **Interactivity** | **jQuery 3.7.1** bundled locally at `assets/jquery-3.7.1.min.js` (DOM rendering, live search, client-side filtering, real-time form validation, smooth animations) |
| **Assets** | Local GitHub avatar (`avatar.jpg`), social media PNG icons (`32x32`), language flag GIFs (`24x24`), and custom product thumbnails (`420x260` PNG) |
| **Hosting & CI/CD** | GitHub Pages (deployed directly from `main`) |

---

## Directory Structure

```text
comp1802-vle/
├── assets/
│   └── jquery-3.7.1.min.js                  # Bundled jQuery 3.7.1 library (works offline & online)
├── personal-website/                        # Multi-page personal portfolio
│   ├── index.html                           # Home page: bio, profile table, projects, favorite sites
│   ├── study-plan.html                      # Study Plan: goals, weekly timetable, skill progress
│   ├── hobbies.html                         # Hobbies: programming, AI/RAG, embedded/IoT, languages
│   ├── contact.html                         # Contact: jQuery-validated form & OpenStreetMap embed
│   ├── style.css                            # Shared layout with distinct background themes per page
│   ├── script.js                            # jQuery animations, table hover highlights & form handling
│   └── avatar.jpg                           # Profile avatar image
├── member-registration/                     # Informatics Club registration form
│   └── member-registration.html             # HTML5 table form, CSS3 effects & jQuery validation
├── contact-form/                            # Contact Us form
│   └── contact-us-form.html                 # Inline-block form with CSS box-sizing & jQuery feedback
├── feedback-form/                           # Modular Feedback form
│   └── feedback-form.html                   # Reusable CSS controls, .half-size/.full-size & jQuery
├── web-layout/                              # HTML5 layout templates & TechStore product pages
│   ├── base-layout.html                     # Classic HTML5 layout template
│   ├── index.html                           # Customized TechStore home & featured products
│   ├── products.html                        # Product catalog with jQuery category filter & live search
│   ├── product-detail.html                  # Dynamic product details, specs table & cart notice
│   ├── style.css                            # Customized responsive CSS3 layout stylesheet
│   ├── products-data.js                     # Structured catalog data for 6 tech products
│   ├── app.js                               # jQuery renderer for featured grid, catalog search & details
│   └── images/                              # Social icons, language flags & product thumbnails
│       ├── facebook.png
│       ├── google_plus.png
│       ├── youtube.png
│       ├── yahoo.png
│       ├── eng.gif
│       ├── vi.gif
│       └── product-1.png ... product-6.png
├── index.html                               # Root portal linking all project modules with jQuery animation
├── .gitignore                               # Git ignore rules
├── LICENSE                                  # Project license
└── README.md                                # Project documentation
```

---

## Live Demo & Quick Navigation

| Module | Page / Component | Local Path | Live GitHub Pages Link |
| --- | --- | --- | --- |
| **Portal** | Project Hub | `index.html` | [Open Portal](https://remyvnkhiemtruong.github.io/comp1802-vle/) |
| **Portfolio** | Personal Website — Home | `personal-website/index.html` | [Open Home](https://remyvnkhiemtruong.github.io/comp1802-vle/personal-website/index.html) |
| **Portfolio** | Personal Website — Study Plan | `personal-website/study-plan.html` | [Open Study Plan](https://remyvnkhiemtruong.github.io/comp1802-vle/personal-website/study-plan.html) |
| **Portfolio** | Personal Website — Hobbies | `personal-website/hobbies.html` | [Open Hobbies](https://remyvnkhiemtruong.github.io/comp1802-vle/personal-website/hobbies.html) |
| **Portfolio** | Personal Website — Contact | `personal-website/contact.html` | [Open Contact](https://remyvnkhiemtruong.github.io/comp1802-vle/personal-website/contact.html) |
| **Forms** | Informatics Club Registration | `member-registration/member-registration.html` | [Open Registration](https://remyvnkhiemtruong.github.io/comp1802-vle/member-registration/member-registration.html) |
| **Forms** | Contact Us Form | `contact-form/contact-us-form.html` | [Open Contact Us](https://remyvnkhiemtruong.github.io/comp1802-vle/contact-form/contact-us-form.html) |
| **Forms** | Modular Feedback Form | `feedback-form/feedback-form.html` | [Open Feedback](https://remyvnkhiemtruong.github.io/comp1802-vle/feedback-form/feedback-form.html) |
| **Layout** | Base HTML5 Layout | `web-layout/base-layout.html` | [Open Base Layout](https://remyvnkhiemtruong.github.io/comp1802-vle/web-layout/base-layout.html) |
| **Layout** | TechStore Home | `web-layout/index.html` | [Open TechStore](https://remyvnkhiemtruong.github.io/comp1802-vle/web-layout/index.html) |
| **Layout** | TechStore Product Catalog | `web-layout/products.html` | [Open Catalog](https://remyvnkhiemtruong.github.io/comp1802-vle/web-layout/products.html) |
| **Layout** | TechStore Product Detail | `web-layout/product-detail.html?id=1` | [Open Detail](https://remyvnkhiemtruong.github.io/comp1802-vle/web-layout/product-detail.html?id=1) |

---

## Detailed Module Breakdown

### Personal Website

Located in [`personal-website/`](personal-website/). A 4-page personal website demonstrating semantic HTML5 elements, distinct per-page color themes, and jQuery interactivity:

- **Home (`index.html`):** Profile card with local avatar, personal information table, featured projects (RAG for Local Education, VVK STEM Portal, ESP32 Electric Bicycle Monitoring), informatics honors, and favorite websites grid (Codeforces, VNOJ, GitHub, VVK STEM Portal, MDN Web Docs).
- **Study Plan (`study-plan.html`):** Ordered academic goals, weekly schedule table using `colspan` and `rowspan`, technical progress bars (`<dl>`, `<progress>`), and collapsible education background (`<details>`, `<summary>`).
- **Hobbies (`hobbies.html`):** Card grid covering competitive programming (`HCMUE.cpp`), AI/RAG, embedded/IoT systems, automation & languages, plus a styled `<blockquote>`.
- **Contact (`contact.html`):** Interactive contact form validated via jQuery (`script.js`) with inline status feedback and an embedded OpenStreetMap `<iframe>` centered on HCMUE (280 An Duong Vuong, District 5, Ho Chi Minh City).

---

### Informatics Club Member Registration Form

Located in [`member-registration/member-registration.html`](member-registration/member-registration.html). A complete HTML5/CSS3/jQuery registration form:

- **Form & Table Structure (`#form1`):** Centered 2-column table with caption `INFORMATICS CLUB MEMBER REGISTRATION`, including:
  - Text & password inputs (`txtHoTen`, `txtUserName`, `txtPass`, `txtRepass`) with HTML5 `required`, `minlength`, and `placeholder`.
  - Radio buttons (`rdGioiTinh`: Male = `0` checked by default, Female = `1`).
  - Language checkboxes (`chkAnh`, `chkPhap`, `chkHoa`).
  - Occupation `<select>` (`cboNgheNghiep`, values `0`–`3`).
  - File upload (`fHinh`), hobbies `<textarea>` (`txtSoThich`), merged final row with Submit (`btnDangKy`), Reset (`btnXoa`), and hidden field (`NgayDangKy="03/23/2023"`).
- **Extended HTML5 Controls:**
  - **Average Age:** `<input type="range" min="18" max="45" value="20">` paired with live `<output>` updated by jQuery.
  - **City:** `<input list="dsThanhPho">` backed by a `<datalist>` containing 10 cities (Ho Chi Minh City, Ca Mau, Bac Lieu, Hanoi, Da Nang, Can Tho, Hai Phong, Nha Trang, Hue, Da Lat).
- **CSS3 & jQuery:** Styled with `.mytextbox`, `#form1 table`, and `#form1 table td` plus `border-radius`, `box-shadow`, `text-shadow`, and multi-layer `background-image` gradients, alongside real-time jQuery password match checking and registration summary output.

---

### Contact Us Form

Located in [`contact-form/contact-us-form.html`](contact-form/contact-us-form.html).

- Title and `<h1>` heading set to `"Contact Us"`.
- Fields: `First name`, `Last name`, `Email`, `Town` dropdown (`Sofia`, `Ohio`, `Alaba`), and `Submit` button.
- Styled with `inline-block` alignment, `box-sizing: border-box`, and jQuery submission confirmation.

---

### Modular Feedback Form

Located in [`feedback-form/feedback-form.html`](feedback-form/feedback-form.html).

- Modular CSS architecture: form inputs (`input[type="text"]`, `input[type="email"]`, `textarea`, `button`) are styled independently for cross-page reuse.
- Widths are controlled via reusable utility classes (`.half-size`, `.full-size`) inside `.contact-form`, with `box-sizing: border-box` and smooth hover transitions.
- Powered by jQuery for non-blocking inline confirmation upon submission.

---

### HTML5 Web Layout & TechStore

Located in [`web-layout/`](web-layout/). Includes both a classic HTML5 layout and a full interactive storefront:

- **Base Layout (`base-layout.html`):** Semantic HTML5 layout (`#container`, `<header>` with social icons, `<nav>` horizontal menu with language flags, `#content`, `#right` sidebar, `<footer>`) using local PNG/GIF assets in `images/`.
- **TechStore Storefront (`index.html`, `products.html`, `product-detail.html`):**
  - Modern responsive Flexbox/Grid layout (`style.css`) with horizontal top navigation and vertical right sidebar category menu.
  - **Product Catalog (`products.html`):** Displays product cards (thumbnail, category, title, short description, price, **Read More** button) rendered dynamically from `products-data.js` via `app.js` (jQuery). Supports instant client-side category filtering and live keyword search without page reloads.
  - **Product Detail (`product-detail.html?id=...`):** Reads the `id` query parameter with jQuery, displays full product details, pricing, technical specifications table, interactive **Add to Cart** counter notification, and related products.

---

## Running Locally

Because jQuery 3.7.1 and all images are bundled locally, no build step or package manager is required.

### Option 1 — Open directly in a browser
Open [`index.html`](index.html) in any modern web browser (Chrome, Firefox, Edge, Safari).

### Option 2 — Serve via a local HTTP server (recommended)
```bash
git clone https://github.com/remyvnkhiemtruong/comp1802-vle.git
cd comp1802-vle
python3 -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

---

## Deployment

This repository is published automatically from the `main` branch via **GitHub Pages** at:

> https://remyvnkhiemtruong.github.io/comp1802-vle/

---

## License & Contact

- **License:** See [`LICENSE`](LICENSE) for details.
- **Author:** Truong Minh Khiem (`RemyVN`)
- **Email:** [truongminhkhiemvta@gmail.com](mailto:truongminhkhiemvta@gmail.com)
- **Website:** [tmkhiem.id.vn](https://tmkhiem.id.vn)
- **GitHub:** [github.com/remyvnkhiemtruong](https://github.com/remyvnkhiemtruong)
- **Codeforces:** [codeforces.com/profile/RemyVN](https://codeforces.com/profile/RemyVN) · **VNOJ:** [oj.vnoi.info/user/remyvnkhiemtruong](https://oj.vnoi.info/user/remyvnkhiemtruong)
