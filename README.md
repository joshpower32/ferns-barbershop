# Fern's Barbershop — Demo Site

Prospect demo built on the PowerStudio **barbershop** framework, using Fern's own Google Maps photos (`assets/`).

## Preview

```bash
python3 -m http.server 5522   # then open http://localhost:5522
```

## Details used (from Google, Fresha, Birdeye, Instagram and Facebook)

- 257 Robinson St N, Grimsby, ON L3M 3E2 · (289) 921-1860
- Google 4.9 (135 reviews)
- Services, prices and times copied from their Resurva booking page (Dec 2026)
- Booking goes to their existing Resurva page (http://ferns.resurva.com/), the website listed on their Google profile. Every "Book" button uses `CONFIG.bookingUrl`
- Instagram @ferns_barbershop_ · Facebook /thebarberroger
- Barbers Roger and Barney, named in a public Google review
- Shop Rules and Kids Policy wording come from their own signs (`sticker-2.jpg`, `sticker-4.jpg`)

## Pitch angle

Their Google "Website" link currently goes straight to the bare Resurva booking page. This demo gives them a real site that still sends every Book button to that same Resurva page, so nothing changes for regulars.

## Confirm before going live

- `HOURS`: the listings disagree. Tue–Thu use Fresha (Tue 10–5, Wed 9:30–6, Thu 10–7). Fri–Sat use Birdeye (Fri 9–6, Sat 8–4). Birdeye also lists Tuesday as closed. Confirm with Roger.
- Barber names and the About copy: confirm that Roger and Barney are both still at the shop, and get a line or two in their own words.
- Products: Victory Barber & Brand is shown in their photos. Confirm they still stock it.
- `CONFIG.demoMode`: set it to `false` to remove the "Concept website" ribbon. Also remove the `noindex` meta tag in `index.html`, set `"demo": false` in `site.json` and rebuild the legal pages.
- Resurva's privacy-policy link is blank in `site.json`. Add it once you've confirmed the address.

## Legal pages, consent & accessibility

Built with the PowerStudio compliance kit (`Frameworks/_compliance-kit`). Settings live in `site.json`; to rebuild the legal pages after a change:

```bash
python3 "../../Frameworks/_compliance-kit/build.py" .
```

- **Pages:** `privacy.html`, `terms.html`, `cookies.html`, `booking-policy.html`, `accessibility.html`, all linked in the footer with a **Cookie settings** button
- **Cookie consent:** opt-in banner where Reject is as prominent as Accept, plus a preferences dialog. The Google Map only loads after consent, and there's an "Open in Google Maps" link as a fallback
- **No third-party requests on first load:** fonts are self-hosted (`fonts.css`, `assets/fonts/`)
- **Accessibility:** passes an automated axe scan at WCAG 2.2 AA with 0 violations (desktop and mobile). The site also has:
  - a skip link and landmarks
  - a native `<dialog>` photo viewer (traps focus, Esc closes, focus returns to the photo you opened)
  - Esc to close the mobile menu
  - links marked when they open a new tab
  - no auto-playing motion, and reduced motion is respected
- **No forms:** booking happens on Resurva, so no consent checkbox is needed here
- In demo mode (`"demo": true` in `site.json`), the legal pages show a "Draft for review" note and are `noindex`

**Before going live:** have the owner read every policy, and confirm the booking/cancellation terms. Those terms are sensible defaults, not the shop's stated rules. Also add an email address to `site.json` if they have one, then rebuild. These templates are not legal advice.

## Hosting (demo)

Intended URL: https://joshpower32.github.io/ferns-barbershop/ (repo `joshpower32/ferns-barbershop`, GitHub Pages from main / root).
`assets/share-card.jpg` is the 1200×630 link-preview image. The Open Graph tags in `index.html` point to it by absolute URL, so update them if the URL changes.

## Design

- Cream paper with forest green, taken from the shop's green "Shop Rules" and "Kids Policy" signs
- Barber-chair red for the booking buttons, and black ink from the Fern's logo
- Type: Oswald (condensed, like their signs), Fraunces italic for "Have a seat.", and Inter for body text
- The logo uses `mix-blend-mode: multiply` so its white background disappears on cream, and the footer shows it inverted
- Photos are ~225px Google Maps thumbnails, so tiles stay modest in size. Get the originals from Roger (or Instagram) for the live build
