# Plan

<!--
The AI writes this file from spec.md and my-docs/inbox when you ask it to organize your documents. To change something, tell the AI in the chat.
HOW we build it: the Storybook design system and the website pages.
-->

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/BTfuUQDlhvqCg4wyDWH36l/testing-Airbnb-UI-Kit--Community---Copy-?node-id=389-2752&m=dev (the Home page frame)
- Mood words: not written in my documents — the look follows my Figma (from: "For the rest, follow my Figma.").

### Token intent

<!-- Real values come from Figma (the AI brings them in). -->

- Main action: not written in my documents. The only action with a result is the round search button in the hero (from: "When I press the search button, show only the stay cards with that place.").
- Text: not written in my documents. No font files in `my-assets/typo/`, so the kit's text defaults stay until my Figma text styles are brought in.
- Notes from the documents: colors and fonts always come from my Figma file through the kit's tokens. Layout values my documents give: page margin 80px left and right (48px for the Inspiration and Footer part), 80px between sections, 4 stay cards in one row, computer only at 1440px. The gap between cards and the widest content are not written in my documents → they come from the Figma design.

### Parts

<!-- Only the parts the Sections tables below use, picked by role from `node scripts/catalog-cli.mjs`. -->

| Part | Used for | Stories / FR |
|---|---|---|
| Text | the hero title, the section titles, the card text, "Become a Host", the search labels "Check-in", "Check-out" and "Who" (shown only, no typing), the place list, the footer columns, "No stays found.", "© 2026 Airbnb, Inc." | S1–S5; FR-002, FR-004, FR-006, FR-008, FR-010, FR-011, FR-015, FR-016, FR-017 |
| ServiceTab | the 5 service tabs in the hero, with the icons `typeall`, `typehomes`, `typehotels`, `typeexperiences`, `typeservices` | S4; FR-004, FR-005 |
| TextInput | the "Where" field in the search bar — the only field I type in | S1; FR-006, FR-007 |
| IconButton | the round search button (`typesearch`), the globe icon (`globe`), the menu button (`typemenu`, `typeprofile`) and the heart on a stay card (`heart` empty, `heart-filled` full) | S1, S3, S5; FR-002, FR-006, FR-007, FR-013, FR-020 |
| Icon | the icons inside those buttons and tabs, copied from `my-assets/icons/*.svg`; on Booking also the rating star (`Container-1.svg`), the Guest favourite medal (`Container-2.svg`), the two radio circles (`Radio Button.svg`, `Radio Button-1.svg`) and the banner heart (`Vector.svg`) | S1, S3, S4, S5, S7; FR-002, FR-004, FR-006, FR-013, FR-023, FR-024 |
| Card | the 12 stay cards, the 4 reservation cards, the Detail booking card and the Booking summary, banner and step cards | S2, S3, S6, S7; FR-008, FR-009, FR-010, FR-011, FR-014, FR-021, FR-022, FR-023, FR-024 |
| Badge | the "CANCELED" status on a reservation card | S2; FR-008 |
| Tag | the 4 chips "Hotels", "Motel", "Guesthouse", "Resort": clicking one selects it and the cards do not change | S3; FR-010, FR-012 |
| Tabs | the 8 Inspiration tabs | S4; FR-015 |
| StructuredList | the list of places in Inspiration (rows and columns) | S4; FR-015 |
| Button | "Show more", the Detail buttons ("공유하기", "저장", "사진 모두 보기", "Show original", "Show more", "Reserve", "허위 신고하기") and the Booking buttons ("Change" ×2, "Next") | S4, S6, S7; FR-015, FR-017, FR-021, FR-024 |

Notes on the kit:

- No Link part is used: "Become a Host", the place links and the footer links do nothing, and the kit's Link is only for going to another page, so they are shown as Text (chosen in chat).
- Icons (chosen in chat; all three new files are in `my-assets/icons/`): `globe` for the header globe, `heart` (empty) and `heart-filled` (full) for the heart on a stay card. Already there: `typeall`, `typeexperiences`, `typehomes`, `typehotels`, `typemenu`, `typenext`, `typeprevious`, `typeprofile`, `typeredirect`, `typesearch`, `typeservices`. The AI copies the exact geometry of these files and never draws an icon.
- Pictures (chosen in chat): the header logo uses `my-assets/images/airbnb-logo.png` and the hero background photo uses `my-assets/images/start-your-trip-with-airbnb.png`; the stay cards and reservation cards have no pictures. The Detail page uses the five listing photos (`listing-hero.jpg`, `listing-photo-2.jpg` … `listing-photo-5.jpg`) and `bedroom-1.png`, `bedroom-2.png`, plus the laurel, feature and host pictures. The Booking page uses exactly one picture, `my-assets/images/ImageP3.png` (the listing thumbnail in the summary card). A page may use a picture only through a part that accepts it; on this machine `pnpm ds:catalog` reports every part as `unsupported_api` / `Page use: blocked` and lists no public props, so picture and prop support must be checked again before the page plan is written.
- Booking icons (student export, 2026-12-07): `Container-1.svg` (rating star), `Container-2.svg` (Guest favourite medal), `Radio Button.svg` / `Radio Button-1.svg` (selected / unselected radio circle), `Vector.svg` (pink banner heart). The kit's RadioButton part is unsupported, so the three pay options show as text rows with the two radio SVGs as Icon names (`radio-on`, `radio-off`); those names are added to the Icon plan and reviewed with `pnpm ds:review Icon` before the page is built (chosen in chat). The star stays the "★" glyph and the medal waits for the same review if it is not added.
- No new part is planned. Anything the kit has no part for stays a question.

## Website

### Pages

<!-- Name: one word in PascalCase. Route: "/" for Home. Title: the exact page title from my documents. -->

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | The first page people see: the search bar, my reservations and stays in Seoul | S1–S5; FR-001…FR-020 |
| Detail | /detail | Detail | One listing: photos, description and the booking card | S6; FR-021 |
| Booking | /booking | Booking | Confirm and pay: the stay summary and the three payment steps | S7; FR-022…FR-025 |

Three pages are in scope now: Home and Detail stay as they are, and Booking is page 3 (from: "We are now ready to build Page 3 (Booking / "Confirm and pay")", "Keep Page 1 (Home) and Page 2 (Detail) untouched.").

### Sections and copy

<!-- Copy = only exact words from my documents. -->

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | logo picture (`airbnb-logo`, alt "Airbnb"), Text ("Become a Host"), IconButton (globe with `globe`), IconButton (menu with `typemenu` and `typeprofile`) | "Become a Host". The logo goes to "/" and has no other words. |
| Hero | background photo (`start-your-trip-with-airbnb`), Text (title), ServiceTab ×5, TextInput ("Where"), Text ("Check-in", "Check-out", "Who"), IconButton (round search button with `typesearch`) | "Start Your Trip with Airbnb", "All", "Homes", "Hotels", "Experiences", "Services", "Where", "Check-in", "Check-out", "Who". "All" is selected. "Check-in", "Check-out" and "Who" are shown only as text — no typing. |
| Your reservations | Card ×4, Text, Badge | "Your reservation", "CANCELED", "tiny house, tiny farm", "Reservation code: XMPQKAPZ6D". All 4 cards are the same. No picture. |
| Stay in Seoul | Text (title), Tag ×4, Card ×12 with Text and IconButton (heart with `heart` empty and `heart-filled` full) | "Stay in Seoul", "Hotels", "Motel", "Guesthouse", "Resort" ("Hotels" is selected), "Groveland, California", "Yosemite National Park", "Oct 23 - 28", "$289 night", "4.91". All 12 cards are the same. No pictures. |
| Inspiration | Text (title), Tabs ×8, StructuredList with Text (17 place items), Button | "Inspiration for future getaways", "Show more", plus the 8 tab words and the 17 place items listed below this table. |
| Footer | Text (3 columns), Text (bottom line) | "Support", "Hosting", "Airbnb", "© 2026 Airbnb, Inc.", plus the links inside the 3 columns listed below this table. |

Exact words for the long lists (from my message):

- Inspiration tabs (8): "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments".
- Inspiration places (17): "Washington — Apartment rentals", "West Palm Beach — Cottage rentals", "Savannah — Villa rentals", "Manhattan — Vacation rentals", "Kansas City — Apartment rentals", "Destin — House rentals", "Amsterdam — Cabin rentals", "St. Petersburg — Vacation rentals", "Las Vegas — House rentals", "Cartagena — Villa rentals", "Milan — Condo rentals", "Pocono Mountains — Monthly Rentals", "Sacramento — Apartment rentals", "Jersey City — House rentals", "Broken Bow — Cottage rentals", "Osaka — House rentals", "Sarasota — House rentals".
- Footer column "Support" (8): "Help Center", "Get help with a safety issue", "AirCover", "Travel insurance", "Anti-discrimination", "Disability support", "Cancellation options", "Report neighborhood concern".
- Footer column "Hosting" (13): "Airbnb your home", "Airbnb your hotel", "Airbnb your experience", "Airbnb your service", "AirCover for Hosts", "Earnings Protection", "Hosting resources", "Community Center", "Hosting responsibly", "Airbnb-friendly apartments", "Join a free hosting class", "Find a co-host", "Refer a host".
- Footer column "Airbnb" (6): "2026 Summer Release", "Newsroom", "Careers", "Investors", "Gift cards", "Airbnb.org emergency stays".

Layout from my documents: 80px page margin left and right, 48px for the Inspiration and Footer part, 80px between sections, 4 stay cards in one row, computer only at 1440px. Everything else follows the Figma design.

#### Detail (/detail)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | same as Home, plus a centered pill: Text ("Anywhere", "Any week", "Add guests") and IconButton (round search button with `typesearch`) | "Anywhere", "Any week", "Add guests". |
| Title row | Text (title), Button ("공유하기", "저장" with `heart`) | "H HOSTEL Itaewon", "공유하기", "저장". |
| Photos | 5 pictures (`listing-hero`, `listing-photo-2` … `listing-photo-5`), Button | "사진 모두 보기". |
| Listing content | Text, Card (Guest favourite award row, 5 feature rows with pictures), Button | "Hosted in Yongsan-gu, Seoul, South Korea", "4 guests · 2 bedrooms · 2 beds · 2 bathrooms", "Guest favourite", "One of the most loved homes on Airbnb, according to guests", "4.98", "★★★★★", "487", "Reviews", the 5 feature titles and descriptions listed below, "Learn more about summaries", "Some info has been automatically translated.", "Show original", the 5 description lines, "Show more". |
| Booking card | Card, Text, Button | "$200", "$140", "night", "★ 4.98 · 487 reviews", "CHECK-IN", "20/1/2027", "CHECKOUT", "25/1/2027", "GUESTS", "1 guest", "Reserve", "You won't be charged yet", "200 x 5 nights", "$1,000", "Long stay discount", "-$300", "Cleaning fee", "$200", "Service fee", "$0", "Total before taxes", "$900", "허위 신고하기". |
| Where you'll sleep | Text, 2 pictures (`bedroom-1`, `bedroom-2`) | "Where you'll sleep", "Bedroom 1", "1 queen bed", "Bedroom 2", "1 queen bed". |
| Inspiration + Footer | same as Home | same words as Home. |

Exact words for the Detail lists (from Detail2.png):

- Feature rows (5): "Top 10% of homes — This home is highly ranked based on ratings, reviews and reliability.", "Near Anmok Beach — Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing.", "Roomy home with a full kitchen — A roomy private home with a full kitchen gives your group space to cook and settle in.", "Guests praise the cleanliness — Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home.", "Hosted by 준구 — Superhost · 6 years hosting".
- Description lines (5): "Inbyulgram | @stay_2572", "This is' stay 2572 ', located on the way to Anmok Coffee Street.", "We will try to provide a complete 'rest' for our guests.", "Stay 2572 provides a 40-pyeong space used by the host as a private house.", "(This is for 4 people)".

#### Booking (/booking)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | same as Home and Detail (no centered pill) | same words as Home. |
| Page heading | back arrow (the student-exported back-arrow SVG, name taken from the file once it is in `my-assets/icons`), Text (h1) | "Confirm and pay". |
| Summary card | Card, picture (`stay-2572`, the kebab-case copy of `ImageP3.png`), Text, Icon (star, medal), Button ("Change" ×2) | "STAY 2572", "★ 4.98 (487)", "Guest favourite", "Free cancellation", "Cancel before 21 January for a full refund.", "Full policy", "Dates", "22–24 Jan 2027", "Change", "Guests", "1 adult", "Change", "Price details", "2 nights x £170.46", "£340.91", "Total", "GBP", "£340.91", "Price breakdown". |
| Rare find banner | Card, Icon (banner heart), Text | "Rare find! This place is usually booked". |
| Payment steps | Card ×3, Text, the three pay options (part decided by the question above), Button ("Next") | "1. Choose when to pay", "Pay £340.91 now", "Pay £0 now", "£340.91 charged on 13 Jan 2027. No extra fees.", "More info", "Pay in 3 payments with Klarna", "3 payments of £113.63 each (0% APR). 18+, T&C apply. Credit subject to status.", "More info", "Next", "2. Add a payment method", "3. Review your reservation". |
| Inspiration + Footer | same as Home and Detail | same words as Home. |

### Data and actions

<!-- For each button or form: what happens, and is it demo data or real? -->

- Search bar (demo data, nothing is sent anywhere): I type a place in "Where"; pressing the round search button shows only the stay cards with that place, "No stays found." when there are none, and all 12 stay cards when "Where" is empty. The 12 stay cards are one repeated demo item.
- "Check-in", "Check-out", "Who": shown only as text, no typing, nothing happens.
- Service tabs (5): clicking one selects it; nothing else changes.
- Reservation cards (4, one repeated demo item): the row scrolls sideways because the 4th card does not fit; clicking a card does nothing.
- Chips (4 Tags): clicking one selects it; the cards do not change.
- Heart on a stay card: swaps between `heart` (empty) and `heart-filled` (full) when clicked; not saved.
- Stay card: nothing for now; it will link to the listing page later.
- Inspiration tabs (8): clicking one selects it; the list stays the same. "Show more": nothing.
- Header logo: goes to "/" (the only address that exists). "Become a Host", the place links and the footer links are Text: they are shown and nothing is clickable.
- Detail page (demo data, nothing is sent anywhere): the header pill, "공유하기", "저장", "사진 모두 보기", "Show original", "Show more" and "허위 신고하기" are shown and nothing happens when clicked; "Reserve" goes to "/booking" (chosen in chat).
- Booking page (demo data, nothing is charged, booked or sent): the three pay options only show, with "Pay £340.91 now" looking selected; "Next", the two "Change" buttons and the collapsed cards "2. Add a payment method" and "3. Review your reservation" do nothing when clicked; the back arrow goes to "/detail" (all chosen in chat); "Full policy", "Price breakdown" and the two "More info" are Text like the other do-nothing links (chosen in chat for Home).
- Booking header and footer are the exact same ones as Home and Detail (from: "Reuse the exact same Header and Footer ... from Home and Detail pages.").
