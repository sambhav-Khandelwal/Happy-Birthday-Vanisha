# Gunnu Birthday Website 💖

A cute static birthday website made for **Gunnu**.

## Files included

- `index.html` — main website content
- `styles.css` — full design and responsive styling
- `script.js` — surprise confetti and wish interactions
- `assets/photos/` — put your photos here
- `README.md` — setup instructions

## How to add photos

Place your photos inside:

```text
assets/photos/
```

Use these exact file names for the easiest setup:

```text
photo-1.jpg
photo-2.jpg
photo-3.jpg
photo-4.jpg
photo-5.jpg
photo-6.jpg
```

If your photos are PNG files, either rename them to `.jpg` after converting, or update the paths inside `index.html`.

Example:

```html
<img src="assets/photos/photo-1.jpg" alt="Add photo 1 of Gunnu">
```

Change it to:

```html
<img src="assets/photos/my-sister-photo.png" alt="Gunnu smiling">
```

## How to publish on GitHub Pages

1. Create a new GitHub repository.
2. Upload all files and folders from this package.
3. Go to **Settings**.
4. Click **Pages**.
5. Under **Build and deployment**, choose:
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/root**
6. Click **Save**.
7. Wait a short while and open the GitHub Pages link.

## Customization tips

- Change the birthday letter inside the `letter-section` in `index.html`.
- Change captions below the photos inside each `<figcaption>`.
- Change theme colors inside `:root` in `styles.css`.

The design is intentionally red-pink dominant with soft light-blue accents, not a blue-heavy theme.


## Mobile note

This version has been polished for mobile viewing because the birthday recipient is likely to open it on a phone.
