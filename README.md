# Tote rental website

A website for a moving-tote rental company serving Waukesha and Milwaukee. It is plain HTML, CSS and JavaScript, so there is nothing to build.

**This is a preview.** The booking and quote forms work on screen, but they do not take payments, save bookings or send messages yet.

## Look at it

Download the files and open `index.html` in a browser.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Homepage with packages and live prices |
| `book.html` | Booking, payment and confirmation |
| `quote.html` | Quote request for bigger moves |

## Change things

- **Company name and tote color:** the first lines of `js/site.js`.
- **Prices:** `js/index.js` and `js/book.js`. Change both. The FAQ in `index.html` and "From $89" also mention prices.
- **Words on the page:** the `.html` files.

## Before launch

- [ ] Choose the final company name ("Bubbler Totes" is a stand-in, and has not been checked for availability)
- [ ] Replace `[YOUR PHONE]` and `[YOUR EMAIL]` in `index.html`
- [ ] Write the rental agreement the payment page asks customers to accept
- [ ] Confirm prices, fees, delivery windows and service area
- [ ] Connect card payments, replacing `[SECURE CARD FORM]` in `book.html`
- [ ] Remove the `noindex` line near the top of each page so search engines can list the site
- [ ] Connect bookings and quotes to somewhere that saves them and checks tote stock

Pages use [Vue](https://vuejs.org) 3.5.13, included in `js/vendor`.
