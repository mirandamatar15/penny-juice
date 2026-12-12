# Penny Juice Website — Final Project

A five-page responsive website built from Miranda's supplied Penny Juice loaded-frame PDF.

## Pages
- `index.html` — Home
- `about.html` — About
- `flavors.html` — Flavors (working category filters)
- `ingredients.html` — Ingredients (working FAQ accordions)
- `register.html` — Register/contact

## Folder structure
```text
Penny_Juice_Final/
├── index.html
├── about.html
├── flavors.html
├── ingredients.html
├── register.html
├── CSS/
│   └── mystyle.css
├── JS/
│   └── site.js
└── README.md
```

## Run locally
Open `index.html` in a browser, or open the folder in Visual Studio Code and use the Live Server extension.

## Publish with GitHub Pages
1. Sign in to GitHub and create a new **public** repository named `penny-juice`.
2. Upload the contents of this folder to the repository root (not the ZIP file itself).
3. In the repository, open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. After GitHub finishes publishing, the site URL will be:
   `https://YOUR-GITHUB-USERNAME.github.io/penny-juice/`

Replace `YOUR-GITHUB-USERNAME` with the actual GitHub username. No username or repository URL was available in the project materials, so a live public URL cannot be truthfully supplied until the repository is created and published.

## Functionality notes
- All five pages share working navigation and footer links.
- Mobile navigation opens and closes.
- The search control opens a search field and routes to matching site pages.
- Flavor category buttons filter the flavor cards.
- Ingredient FAQ items expand and collapse using accessible native details elements.
- The registration form validates required fields and shows a confirmation message. It is a front-end demonstration only: it does not transmit or store visitor information. Connect a client-approved form service or backend before collecting real customer data.
- The Instagram and Facebook labels currently route to the contact email because official social profile URLs were not provided. Replace those links with the client's verified URLs before launch.

## Originality and assets
The visual artwork is drawn with CSS shapes and gradients. No third-party photographs, logos, icon packs, fonts, or copied template assets are included. The Penny Juice brand name and project design are retained from the client brief.
