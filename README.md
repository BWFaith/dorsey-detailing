# Dorsey Detailing website

Plain HTML, CSS and JavaScript. No build step. Open `index.html` or upload the whole folder to any host (Netlify, GitHub Pages, your domain host).

## Pages (10)
index, services, service-exterior, service-interior, service-special, service-luxury, service-baptism, gallery, about, booking (contact is on the booking page and footer).

## 1. Turn on the quote emails (required, free)
A static site cannot send email by itself, so booking uses EmailJS (free tier).
1. Create an account at emailjs.com and add an Email Service (Gmail works).
2. Create one Email Template. Set **To Email** to `{{to_email}}`, **Subject** to `{{subject}}`, and put `{{message}}` in the body.
3. Open `js/config.js` and paste your Public Key, Service ID and Template ID, and set `ownerEmail`.
The site sends the same quote to the customer and to you. Until configured, the form shows the quote and a "send by email" link instead.

## 2. Swap in your own photos and video
Replace files in `assets/` keeping the same names:
- `gal-1.svg` to `gal-6.svg`, `before.svg`, `after.svg`, `before2.svg`, `after2.svg`, `svc-*.svg` are placeholders. To use a JPG, upload it and change the filename in the HTML.
- Add `assets/work-video.mp4` for the video players.
- Hero: `assets/car-foam.jpg`. For the exact "name behind the car" look, use a transparent PNG cutout of a car and set it as the `hero-car` image in `index.html`. Remove the mask lines in `.hero-car` in `css/style.css` if you do.

## 3. Prices and services
All prices live in `js/config.js` (calculator) and in the page text. Update both if prices change.

## Chat and call buttons
Bottom-right buttons call 419-370-6066 and open an FAQ chat assistant. Edit answers in `js/main.js` (`KB` list).
