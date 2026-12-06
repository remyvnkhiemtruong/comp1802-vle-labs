# COMP1802 VLE Labs

A collection of **HTML5, CSS3, and jQuery** web design lab exercises for **COMP1802** (VLE track) at **FIT HCMUE**, featuring modular directory organization, bundled offline assets, and automated GitHub Pages deployment.

- **Repository:** https://github.com/remyvnkhiemtruong/comp1802-vle-labs
- **Live Demo:** https://remyvnkhiemtruong.github.io/comp1802-vle-labs/
- **Class:** `52.01.CNTT.B` — Faculty of Information Technology, HCMUE
- **Tech Stack:** Semantic HTML5, CSS3 (Flexbox & Grid), jQuery 3.7.1 (bundled locally), GitHub Pages
- **Author:** Truong Minh Khiem (`RemyVN`)

---

## Modules & Live Navigation

| Module | Page / Component | Local Path | Live Link |
| --- | --- | --- | --- |
| **Portal** | Project Hub | `index.html` | [Open Portal](https://remyvnkhiemtruong.github.io/comp1802-vle-labs/) |
| **Portfolio** | Personal Website (4 pages) | `personal-website/index.html` | [Open Portfolio](https://remyvnkhiemtruong.github.io/comp1802-vle-labs/personal-website/index.html) |
| **Forms** | Informatics Club Registration | `member-registration/member-registration.html` | [Open Registration](https://remyvnkhiemtruong.github.io/comp1802-vle-labs/member-registration/member-registration.html) |
| **Forms** | Contact Us Form | `contact-form/contact-us-form.html` | [Open Contact Us](https://remyvnkhiemtruong.github.io/comp1802-vle-labs/contact-form/contact-us-form.html) |
| **Forms** | Modular Feedback Form | `feedback-form/feedback-form.html` | [Open Feedback](https://remyvnkhiemtruong.github.io/comp1802-vle-labs/feedback-form/feedback-form.html) |
| **Layout** | Base HTML5 Layout | `web-layout/base-layout.html` | [Open Base Layout](https://remyvnkhiemtruong.github.io/comp1802-vle-labs/web-layout/base-layout.html) |
| **Layout** | TechStore Storefront | `web-layout/index.html` | [Open TechStore](https://remyvnkhiemtruong.github.io/comp1802-vle-labs/web-layout/index.html) |
| **Layout** | TechStore Catalog | `web-layout/products.html` | [Open Catalog](https://remyvnkhiemtruong.github.io/comp1802-vle-labs/web-layout/products.html) |
| **Layout** | TechStore Product Detail | `web-layout/product-detail.html?id=1` | [Open Detail](https://remyvnkhiemtruong.github.io/comp1802-vle-labs/web-layout/product-detail.html?id=1) |

---

## Directory Structure

```text
comp1802-vle-labs/
├── assets/jquery-3.7.1.min.js      # Bundled jQuery 3.7.1 (offline-ready)
├── personal-website/               # 4-page portfolio (Home, Study Plan, Hobbies, Contact + OSM embed)
├── member-registration/            # HTML5 table registration form with range/output, datalist & jQuery validation
├── contact-form/                   # Inline-block Contact Us form with CSS box-sizing & jQuery feedback
├── feedback-form/                  # Modular reusable CSS feedback form (.half-size / .full-size)
├── web-layout/                     # Classic HTML5 layout + responsive TechStore catalog & detail views
├── index.html                      # Root hub linking all lab modules
└── LICENSE
```

---

## Getting Started

No build step or package manager is required. Open `index.html` directly or serve locally:

```bash
git clone https://github.com/remyvnkhiemtruong/comp1802-vle-labs.git
cd comp1802-vle-labs
python3 -m http.server 8000
```

Visit `http://localhost:8000/`.

---

## Deployment & License

Published automatically from `main` via GitHub Pages at https://remyvnkhiemtruong.github.io/comp1802-vle-labs/. See [LICENSE](LICENSE) for license details.
