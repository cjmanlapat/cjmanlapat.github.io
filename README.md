# My Portfolio Website

A portfolio that works like slides: the menu (and the arrows/dots at the bottom) switches between
full-screen pages instead of one long scroll. It works on phones, tablets, laptops and big monitors.

Pages: **Home · About · Tech Stack · Experience · Projects (Case Studies + Map Portfolio) · Research · Certificates & Training · Contact**

Light mode is the default; visitors can switch to dark mode with the sun/moon button.

You only edit **one file**: `assets/js/content.js`.

---

## 1. What's inside

```
index.html                 ← page layout (no need to edit)
assets/
  css/style.css            ← design and colours
  js/content.js            ← ✏️ YOUR TEXT, JOBS, PROJECTS, MAPS, CERTIFICATES (edit this)
  js/main.js               ← makes everything work (no need to edit)
  img/profile.webp         ← your photo (colour, shown through the hover lens)
  img/profile-halftone*.png← dot versions of your photo (light & dark mode)
  img/maps/full/           ← big map & dashboard pictures (shown full screen)
  img/maps/thumb/          ← small copies (shown on cards, load fast)
  img/certificates/        ← certificate pictures
  files/CJ-Manlapat-CV.pdf ← your CV (the Download CV button)
  fonts/                   ← Geist, Geist Mono, Instrument Serif (bundled, open licence)
google-apps-script.js      ← contact form → Google Sheet + email (see section 4)
```

---

## 2. Put it online with GitHub Pages (free)

1. Create a free account at **github.com**.
2. Click **+** (top right) → **New repository**.
3. Name it exactly **`yourusername.github.io`** (your real GitHub username). Set it to **Public** → **Create repository**.
4. Click **uploading an existing file**.
5. Unzip the portfolio, open the folder, select **everything inside it** and drag it into the GitHub page.
   (Upload what's *inside* the folder, not the folder itself.)
6. Click **Commit changes**.
7. Go to **Settings → Pages**. Under *Branch* choose **main** and **/ (root)** → **Save**.
8. After 1–2 minutes your site is live at **https://yourusername.github.io**

Each page also has its own link, e.g. `…github.io/#maps` or `…github.io/#project-1`.

---

## 3. Replace the sample content

Open `assets/js/content.js` (on GitHub: click the file → ✏️ pencil icon), edit, then **Commit changes**.

Everything is filled in.

### Photo
Your photo is already in. To change it, ask Claude to regenerate the colour and dot versions.

### CV
Upload the new PDF into `assets/files/` named **`CJ-Manlapat-CV.pdf`** (replace the old one).

### New maps or dashboards
Big map exports (300 dpi, 30 MB+) are too heavy for a website. For each picture make two copies:
- **full**: about 2600 px wide, saved as `.webp` or `.jpg` (usually 200–600 KB)
- **thumb**: about 900 px wide (usually 40–130 KB)

Free and easy: **squoosh.app** → drop the image → *Resize* width 2600 (then 900) → *WebP*, quality 80 → download.
Put them in `assets/img/maps/full/` and `assets/img/maps/thumb/` with the **same name**, then copy one
block in the `gallery` list of `content.js` and change the names and text.

### Certificates (from PDF)
The site shows certificates as pictures, because pictures preview nicely and open full screen.
1. Turn the PDF into a picture, either way:
   - **Windows:** open the PDF → press **Win + Shift + S** → drag around the certificate → paste into Paint → *Save as JPG*.
   - **Any computer:** go to **ilovepdf.com → PDF to JPG** (or **smallpdf.com**) → upload → download the JPG.
2. Shrink it at **squoosh.app** to about 1600 px wide.
3. Upload it to `assets/img/certificates/`, e.g. `azure-dp900.jpg`.
4. In `content.js` → `certifications`, fill in one block per certificate:
   ```js
   { title: "Exact certificate title", issuer: "Who issued it", credential: "ID-12345",
     year: "2025", image: "assets/img/certificates/azure-dp900.jpg",
     link: "https://verification-link-if-any" },
   ```
   Want visitors to download the original PDF too? Upload it to `assets/files/` and put its path in `link`.

*(Or just send the PDFs to Claude and they'll be converted and added for you.)*

---

## 4. Contact form → Google Sheet + email (already set up ✅)

The contact form is connected and tested:
- Every message is saved to the Google Sheet **"Portfolio Contact Messages"** in the
  **ccmanlapat@up.edu.ph** Google Drive.
- You get an email at **ccmanlapat@up.edu.ph** for each message (press Reply to answer the visitor).
- Visitors who click your email address on the site write to **cjfrancismanlapat@gmail.com**.

It runs on the Apps Script project **"Portfolio Contact Form"** (script.google.com, same account).
A copy of its code is in `google-apps-script.js`. To change where alerts go, edit `NOTIFY_EMAIL`
in that project, then **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**
(the link stays the same).

## 5. Handy extras

- **Change the main colour:** in `assets/css/style.css`, change `--accent` (dark and light mode).
- **Keyboard:** ← → or Page Up / Page Down switch pages; Esc closes windows.
- **Test on your computer:** double-click `index.html`.
- **Site went blank after an edit?** A quote `"` or comma `,` is probably missing in `content.js` near your last change.


## Play page: Data Hunt

- The game lives in `assets/js/game.js` (5 fixed sets, 10 issues each). You don't need to edit it.
- The shared leaderboard uses its own Google Apps Script web app, separate from the contact form.
  Its code is in `leaderboard-apps-script.js` (project "Data Hunt Leaderboard" in ccmanlapat@up.edu.ph).
  Scores are stored in the Google Sheet "Data Hunt Leaderboard" in that account's Drive.
- The web app URL is set in `assets/js/content.js` → `game.leaderboardEndpoint`.
- To remove a score, delete its row in the sheet. Each name keeps only its best result on the board.

**After editing CSS or JS:** bump the `?v=` number on the `<link>`/`<script>` tags in `index.html`
(e.g. `?v=20261213b` → `?v=20261214a`) so visitors' browsers load the new version immediately.
