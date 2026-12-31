# Our Little 2026 — Happy New Year 2027

A mobile-first, four-part friends memory website built with plain HTML, CSS, and vanilla JavaScript. There is no backend, package installation, framework, or build step. It is designed to be hosted free on GitHub Pages.

The four stages follow the supplied reference image:

1. **Rolling Wall** — two continuously looping rows of memory pictures.
2. **Photo Wheel** — a curved, draggable wheel with momentum and button / mouse-wheel alternatives.
3. **Polaroid Wall** — a responsive two-, three-, or four-column photo collage.
4. **Tap to View** — a fullscreen photo viewer with notes, previous / next controls, keyboard support, and touch-swipe navigation.

The winter overlay is decorative only (`pointer-events: none`): falling snow, a small reindeer and Santa peeking at the edges, and snowy trees along the bottom. Reduced-motion preferences turn off the snow and animations.

## Theme palette

The main page background is **Warm Terracotta** (`#D99B7F`). The original accents remain: **Soft Linen** (`#F5EDE1`) for paper-like details, **Nordic Crimson** (`#8B1E2B`) for New Year headings and key accents, **Frosted Sage Green** (`#A4B8A2`) for winter details, and **Dark Wine** (`#3B080D`) for the main text and deep contrast. The colours are defined as CSS variables at the top of `styles.css`.

## Background song

Add your MP3 file inside **`assets/music/`** and name it exactly **`new-year-song.mp3`**. The website will try to play it automatically when the page opens and will keep it looping. The audio is set to a gentle starting volume.

**Autoplay note:** Some browsers, especially on phones, block sound from starting before the visitor interacts with a page. The site retries automatically on the visitor's first tap, click, touch, or key press. This browser restriction cannot be overridden by a static website.

## 1. Current photo collection and future updates

The website reads its 107-photo list from **`assets/memories.csv`**. The current package includes 107 real photographs. You can continue to manage 108, 150, or many more photos in a spreadsheet. You do not need to edit `script.js` for each photo.

### The workflow

1. Open the **New-Year-2027-Memories-Database-Final.xlsx** workbook (or import it into Google Sheets). The final database in this package has 107 photo rows. The `Memories CSV` sheet in your workbook can be extended with more rows.
2. Add **one row per photograph**. If one friend submits 3 photos, add 3 rows and repeat their name.
3. Put the actual image files in the website's **`assets/photos/`** folder. The `photo_filename` value must exactly match the image file name, including `.jpg`, `.png`, or `.webp`. Do not enter a Google Drive sharing URL.
4. Fill in `friend_name`. `caption`, `note`, and `tag` are optional.
5. Export/download **only the `Memories CSV` sheet** as **CSV UTF-8** and name it exactly **`memories.csv`**.
6. Put that file in **`assets/`**, replacing the starter `assets/memories.csv`. The final path must be `assets/memories.csv`.
7. Upload the images and the updated CSV to GitHub, keeping the same folder structure, then commit the changes.

### Spreadsheet columns

| Column | Required? | Example |
|---|---|---|
| `photo_filename` | Yes | `sadia-01.jpg` |
| `friend_name` | Yes | `Sadia` |
| `caption` | No | `The day we all met` |
| `note` | No | `One of my favourite days.` |
| `tag` | No | `2026 MEMORIES` |

Blank rows are ignored automatically. The website creates a unique memory ID for every filled row, shuffles all valid rows once per visit, and uses the same order in the Rolling Wall, Photo Wheel, Polaroid Wall, and Lightbox. If the CSV is missing or has no completed photo rows, the 20 illustrated starter placeholders appear instead.

**Important:** The spreadsheet stores the photo list and captions, not the photo files themselves. The images still need to be uploaded into `assets/photos/`. The CSV is what saves you from editing dozens of JavaScript entries.

## 2. Test the site on your computer

You can open `index.html` directly in a browser for a quick preview. For a more reliable local preview, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser. Stop the local server with `Ctrl + C`.

## 3. Publish with GitHub Pages

1. Create a new GitHub repository. A public repository is fine for a free GitHub Pages site.
2. Upload **the contents of this folder** to the repository's top level. `index.html`, `styles.css`, `script.js`, `README.md`, `reference-flow.webp`, and the `assets` folder should sit together at the top level. Do not upload the outer project folder as an extra nested folder.
3. Commit the uploaded files.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Choose the `main` branch and the `/ (root)` folder, then save.
7. After GitHub finishes publishing, open the Pages URL shown in that settings panel.

When you add more photos later, upload them into `assets/photos/`, add rows to the spreadsheet, export `assets/memories.csv` again, and commit the changes. The published site will update after GitHub Pages finishes deploying the new commit. A browser hard refresh can help if an older version is cached.

## 4. Keep photo files manageable

Resize very large phone photos before uploading. A long edge around 1400–1800 pixels and a well-compressed WebP or JPG is usually plenty for this layout. Try to keep each image around 1–2 MB or smaller where practical, and comfortably below GitHub's per-file upload limits. Avoid uploading huge original camera files.

Because this is a static site, there is no automatic Google Form connection or photo database. Download the submissions yourself, choose the photos you have permission to share, copy them into `assets/photos/`, and record them in the spreadsheet. The site reads the exported CSV.

## Project files

```text
new-year-memory-site/
├── index.html
├── styles.css
├── script.js
├── README.md
├── New-Year-2027-Memory-Manager.xlsx (keep this workbook beside the project)
├── reference-flow.webp
└── assets/
    ├── photos/
    │   └── PUT-PHOTOS-HERE.txt
    └── placeholders/
        ├── fallback.svg
        └── memory-01.svg ... memory-20.svg
```
