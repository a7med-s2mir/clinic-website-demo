# Nile Dental Clinic (demo website)

A bilingual (Arabic / English, RTL / LTR) landing site for a **fictional** dental clinic. Personal portfolio project by Ahmad Samir. Not a real clinic and not client work. All names, prices and reviews are made up.

**Live demo:** https://a7med-s2mir.github.io/clinic-website-demo/

![Desktop](screenshots/desktop.svg)

## Features
- Modern responsive design (desktop, tablet, mobile with a sticky booking bar), Cairo Arabic font
- Hand-made SVG illustrations (hero, doctors, clinic gallery, before/after): no stock photos, no external images
- Motion: staged hero entrance, scroll reveals, count-up numbers, floating cards, card tilt, button ripple, scroll progress bar, auto-playing testimonials, respects `prefers-reduced-motion`
- Draggable before/after whitening slider (pointer + touch)
- Gallery with lightbox, FAQ accordion, language toggle that remembers your choice
- Working booking flow: service, doctor, date, time slots (Fridays closed, past and taken slots disabled), validation (Egyptian mobile format), confirmation, "my bookings" list with cancel. Data stays in `localStorage` only.

![Booking](screenshots/booking.svg)
![Mobile](screenshots/mobile.svg)

## Run
No build step. Open `index.html`, or serve the folder (`npx serve .`). Add `?noanim` to the URL to disable animations (used for screenshots).

## Stack
HTML, CSS, vanilla JavaScript. No dependencies. Google Fonts (Cairo) is the only external request.
