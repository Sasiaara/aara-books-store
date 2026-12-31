# Aara Books – புதிய இணையதள அடித்தளம்

Tamil-first storefront starter for Aara Books. The catalogue is imported from the supplied `books (1).js` file.

## Run locally

Open `index.html` in a browser, or run `python3 -m http.server 8000` and visit `http://localhost:8000`.

## Current features
- Responsive Tamil-first catalogue
- Search by title/author
- Category filters
- Cart stored in the visitor's browser
- WhatsApp order summary
- Shipping calculation from `STORE_CONFIG`

## Before public launch
This is a frontend starter, not a production commerce system. It does **not** yet provide secure admin login, shared inventory, order database, payment verification, or Razorpay. Do not claim an order is paid from a client-side form. Add a trusted backend (Firebase/Supabase or equivalent), server-side authorization, order records, stock transactions, and verified payment webhooks before accepting online payments.

## Configuration
`books-source.js` contains the imported store settings and catalogue. Review public contact/payment details before publishing. Product image paths in the source require the corresponding `images/` folder; absent images use book-cover placeholders.

## GitHub Pages
Create a new repository named `aara-books`, set it to **Private** if desired, then upload these files. GitHub Pages availability for private repositories depends on the account/plan and repository settings. Enable Pages from the repository's Pages settings when supported.
