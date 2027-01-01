# Shailesh C Bambhaniya — Portfolio Website

A modern, responsive personal portfolio website with a **PIN-protected Admin Edit Mode** — normal visitors see a clean portfolio, while the admin can unlock the editor anytime.

## Admin Edit Mode
Normal visitors do **not** see the big "Edit Details" buttons. To unlock editing:
- Click the discreet **`🔒 Admin`** button in the footer, **or**
- Press **`Ctrl + Shift + E`**, **or**
- Open the site with **`?admin=1`** at the end of the URL.

**Starter Admin PIN:** `1234`  
Change it immediately after unlocking: **Admin Editor → Save & List → Change Admin PIN**.

### Making Edits Live for Everyone
1. Unlock Admin Mode and edit your details live (changes auto-save in your browser preview).
2. Open **Save & List** → click **Download `data.js` (Keep Admin Enabled)**.
3. Replace `data.js` in your GitHub repository / hosting (Vercel, Netlify, or GitHub Pages) and your updated portfolio goes live for all visitors while staying admin-editable!

> **Note:** Since this is a static website (no backend database), the Admin PIN protects accidental/casual access in the browser, and public updates require replacing `data.js` on your host.

## Files
- `index.html` — Portfolio layout & Admin PIN modal
- `styles.css` — Dark/light themes, accent palettes, responsive design
- `data.js` — Published portfolio data (`adminMode: true`, `enableEditor: false`, hashed PIN)
- `app.js` — Rendering, filters, project modal, Admin PIN unlock & live editor
