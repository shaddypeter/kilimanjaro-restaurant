# Kilimanjaro Hotel — Restaurant Website

A responsive, multi-page restaurant website for **Kilimanjaro Hotel in Narok Town, Narok County, Kenya**. The business offers restaurant dining and takeaway/delivery; this project intentionally contains **no accommodation or room-booking features**.

Built with HTML, CSS and vanilla JavaScript.

## Pages
- `index.html` — restaurant homepage
- `menu.html` — searchable/filterable menu and cart
- `offers.html` — promotions and OneSignal offer-notification opt-in
- `about.html` — restaurant story and gallery
- `contact.html` — contact details, map placeholder and inquiry form

## Run locally
Open `index.html` in a browser, or start a local static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project configuration before launch
1. Edit `config.js` with the restaurant's verified phone, WhatsApp number, email, opening hours, social links, exact map embed URL and directions link.
2. Edit `menu-data.js` to replace sample dishes, descriptions, images, categories and prices with the restaurant-approved menu. Remove categories that have no actual items.
3. Replace sample promotion content and dates in `menu-data.js` with approved offers, terms and validity.
4. Replace stock photography with licensed, authentic restaurant and food photographs.
5. Create a OneSignal Web Push app for the final website origin, then paste its **App ID** into `oneSignalAppId` in `config.js`. Never put a OneSignal REST API key in browser code.
6. Verify the exact business location and opening hours.
7. Connect the contact form to an approved backend/service before collecting customer information.
8. Add a privacy notice and retention process before collecting personal data.

## Ordering behaviour
- Cart items and quantities are stored in the visitor's browser using `localStorage`.
- The order summary calculates a subtotal; no delivery fee is invented or added.
- WhatsApp message generation uses the configured `whatsappNumber`.
- If the number is blank, the order flow explains that configuration is required and does not pretend to send anything.
- WhatsApp submission is an **order request**, not payment or order confirmation. The restaurant must reply to confirm availability and details.
- No payment gateway or online payment is implemented.

## Forms and integrations
- Homepage and Offers page include a OneSignal browser-push opt-in button. A visitor must click it and allow notifications in their browser.
- This project uses push notifications only; it does not collect email addresses or phone numbers for marketing.
- The OneSignal subscriber is tagged `marketing_interest=offers` for campaign targeting.
- The inquiry form currently validates in the browser and shows a demo message; it does not store or transmit customer data.
- Push delivery requires a live HTTPS domain, a correctly configured OneSignal Web Push app, and the root-level `OneSignalSDKWorker.js` file. Local `file://` previews will not support push.
- Menu and promotions are centralized in `menu-data.js`, making a future Google Sheets/API integration straightforward.

## OneSignal offer notification workflow
1. Configure Web Push in OneSignal with the exact production site origin. `www` and non-`www` are different origins.
2. Upload `OneSignalSDKWorker.js` to the website root.
3. Copy the OneSignal **App ID** into `config.js`. Never put the App API key in frontend JavaScript.
4. Deploy the site over HTTPS. Visitors subscribe from the homepage or Offers page using the “Subscribe to offers” button.
5. To send a promotion, create a Web Push message in OneSignal and set its Launch URL to a specific offer, e.g. `https://yourdomain.com/offers.html?offer=lunch-combo`.
6. Use the `marketing_interest` tag (value `offers`) or a segment based on it when targeting offer subscribers. Only send to people who opted in.

Sample offer IDs: `lunch-combo`, `family-meal`, and `midweek`. Replace all sample offer content with client-approved promotions before sending campaigns. Notification campaigns are created and sent from the OneSignal dashboard; this static website does not send push messages itself.

## Important
Menu names, prices, availability, offer descriptions, validity dates, phone details, hours and map pin are placeholders and must be verified by the restaurant before publishing. Prices in the sample menu are illustrative only.
