# Nekost Studio Website Template

A responsive, one-page static website for PT Nekost Creative Studio.

## Files
- `index.html` — page content and sections
- `style.css` — layout, responsive styling, and Nekost color palette
- `script.js` — mobile navigation and automatic copyright year
- `assets/nekost-logo.webp` — logo supplied for this project

## Color palette
- Warm orange: `#FDBD6E`
- Caramel brown: `#C68547`
- Charcoal: `#414141`
- Soft cream: `#FFF4E5`

## Edit before publishing
Search `index.html` for text in square brackets, `your-email@example.com`, and `href="#"`.
Replace:
- About and studio description
- Game descriptions and artwork placeholders
- Game/store links
- Business email, location, and social links

To replace a game artwork placeholder, replace the corresponding `<div class="game-image placeholder ...">...</div>` with:
`<div class="game-image"><img src="assets/your-game-image.jpg" alt="Game title artwork"></div>`
Then add this CSS rule to `style.css`:
`.game-image img { width:100%; height:100%; object-fit:cover; }`

## Publish for free with Cloudflare Pages (Direct Upload)
1. Extract this ZIP file.
2. Open the Cloudflare dashboard and sign in/create an account.
3. Go to **Workers & Pages** → **Create application** → **Pages**.
4. Choose **Upload assets** / **Direct Upload** (the label may vary).
5. Give the project a name, for example `nekost-studio`.
6. Upload the extracted website folder (the folder containing `index.html`, `style.css`, `script.js`, and `assets`).
7. Deploy. Cloudflare will provide a public `*.pages.dev` address.

Important: upload the contents/folder that has `index.html` at its root. Do not upload a folder that contains another nested copy of the website folder.

## Before using it for Google Play organization verification
Publishing a website does not guarantee Google will accept it for organization verification. Make sure the public site accurately represents PT Nekost Creative Studio and that the company details match official records. Confirm Google's current verification requirements before submitting.
