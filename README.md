# Sri Chowdeshwari Travels

A responsive React website built with Vite.

## Run locally

Install Node.js, then open a terminal in this folder.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```sh
npm run build
npm run preview
```

The production files are generated in `dist/`.

## GitHub Pages

In the repository settings, open **Pages** and select **GitHub Actions** as the source. Push to `main` to build and deploy automatically, or run **Deploy to GitHub Pages** from the Actions tab. The deployment URL appears in the workflow run after deployment.

## Editing the site

- Vehicle categories and models are in `src/vehicles.js`.
- Services and page components are in `src/App.jsx`.
- Icons are in `src/Icons.jsx`.
- Styling is in `styles.css`.
- The emblem and illustrations are in `assets/`.

## Vehicle photos

The 48 catalogue photos are stored in `public/vehicles/`. Their authors, source links and licenses are recorded in `src/vehiclePhotos.json` and displayed on the vehicle cards. The photos illustrate the models and may show different years, trims and colours from the vehicles offered.

The optional `scripts/fetch-vehicle-photos.mjs` script retrieves missing photos from Wikimedia Commons. Review the images and attribution when changing the catalogue. Existing images are retained unless an override changes.

The enquiry form opens a prefilled WhatsApp conversation with Suman. The visitor must send the message in WhatsApp. Service categories are suggestions and should be confirmed by the business before publication.
# car-travel
