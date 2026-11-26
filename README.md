# Isibuko website

Responsive landing page for Isibuko, the live virtual try-on app. The app itself lives in the `bamboo-harbor-cloud-harbor` repo; set `ISIBUKO_APP_URL` in `script.js` once it is deployed and every "Open the mirror" button links straight into it.

## Files
- `index.html` — page structure and copy
- `styles.css` — responsive design
- `script.js` — mobile navigation, footer year, and the two settings at the top: `ISIBUKO_APP_URL` (where the app is deployed) and `CONTACT_EMAIL` (shop enquiries)

## Deploy with Cloudflare Pages
1. Open Cloudflare **Workers & Pages**.
2. Choose **Create application → Pages → Connect to Git**.
3. Select `MalvinMakhuthe13/isibuko-website`.
4. Select branch `main`.
5. Leave the build command blank.
6. Set the build output directory to `/` (or `.` if the interface requests a relative path), then deploy.

No build step or environment variables are required.

Review product and privacy statements against the live prototype before publishing externally.
