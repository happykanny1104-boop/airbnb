# Spec: Airbnb

<!--
The AI writes this file from my-docs/inbox when you ask it to organize your documents. To change something, tell the AI in the chat.
WHAT the website does and WHY — not how it is built.
-->

## User stories

### Story 1 — Search for a place (Priority: P1)

As a visitor on the Home page, I want to type a place in "Where" and press the round search button so that I see only the stays in that place.

Why P1: my documents describe it as the one action on the page with a real result ("show only the stay cards with that place").

Acceptance scenarios:

1. Given the Home page with its 12 stay cards, When I type a place in "Where" and press the search button, Then only the stay cards with that place are shown.
2. Given no stay card has the place I typed, When I press the search button, Then "No stays found." is shown.
3. Given the search bar, When I look at "Check-in", "Check-out" and "Who", Then they are shown and nothing happens.
4. Given "Where" is empty, When I press the search button, Then all 12 stay cards are shown.

### Story 2 — See my reservations (Priority: P1)

As a visitor, I want to see my reservations on the Home page so that I can see the status and the reservation code of each stay.

Why P1: "my reservations" is one of the three things my documents say the page is for.

Acceptance scenarios:

1. Given the Home page, When I look at "Your reservations", Then 4 cards are shown in a row, each with "Your reservation", "CANCELED", the stay name "tiny house, tiny farm" and "Reservation code: XMPQKAPZ6D".
2. Given the row of 4 reservation cards where the 4th card does not fit, When I scroll the row sideways, Then the 4th card comes into view.
3. Given a reservation card, When I click it, Then nothing happens.

### Story 3 — Look at the stays in Seoul (Priority: P1)

As a visitor, I want to see the stays in Seoul so that I can read their place, dates, price and rating.

Why P1: "stays in Seoul" is one of the three things my documents say the page is for.

Acceptance scenarios:

1. Given the Home page, When I look at "Stay in Seoul", Then the title "Stay in Seoul", the 4 chips ("Hotels", "Motel", "Guesthouse", "Resort") with "Hotels" selected, and 12 stay cards with 4 in one row are shown.
2. Given a stay card, When I read it, Then it shows "Groveland, California", "Yosemite National Park", "Oct 23 - 28", "$289 night" and the rating "4.91".
3. Given a chip, When I click it, Then that chip becomes selected and the cards do not change.
4. Given the heart on a stay card, When I click it, Then it turns full or empty, and it is not saved.
5. Given a stay card, When I click the card itself, Then nothing happens for now.

### Story 4 — Choose a service tab and look at inspiration (Priority: P2)

As a visitor, I want to choose one of the 5 service tabs and one of the 8 Inspiration tabs so that the page shows which one I picked.

Acceptance scenarios:

1. Given the hero, When the page opens, Then the 5 service tabs ("All", "Homes", "Hotels", "Experiences", "Services") are shown with "All" selected.
2. Given a service tab, When I click it, Then it becomes selected and nothing else changes.
3. Given the Inspiration section, When I click one of the 8 tabs, Then that tab becomes selected and the list of places stays the same.
4. Given "Show more", When I click it, Then nothing happens.

### Story 5 — Use the header and read the footer (Priority: P2)

As a visitor, I want the logo to take me to "/" and to see the header and footer items so that I can get back to the Home page.

Acceptance scenarios:

1. Given the header, When I look at it, Then the logo is on the left, and "Become a Host", a globe icon and the menu button with my profile picture are on the right.
2. Given the logo, When I click it, Then I go to "/".
3. Given the header buttons, When I click them, Then nothing happens.
4. Given the footer, When I look at it, Then the 3 link columns ("Support", "Hosting", "Airbnb") and the bottom line "© 2026 Airbnb, Inc." are shown, and clicking a footer link does nothing.

### Story 6 — Read a listing's details (Priority: P1)

As a traveller on the Detail page, I want to read everything about one listing so that I can decide whether to reserve it.

Why P1: the Detail page is page 2 of my three pages and leads to the Booking page.

Acceptance scenarios:

1. Given the Detail page, When I look at it, Then the header with the centered "Anywhere", "Any week", "Add guests" pill, the title "H HOSTEL Itaewon", the photo mosaic with "사진 모두 보기", the listing content and the booking card side by side, "Where you'll sleep", Inspiration and the footer are shown in that order.
2. Given the booking card, When I read it, Then it shows the price, "★ 4.98 · 487 reviews", the CHECK-IN / CHECKOUT / GUESTS box, "Reserve", "You won't be charged yet" and the price lines down to "Total before taxes".
3. Given "Reserve", When I click it, Then I go to "/booking".
4. Given the 공유하기, 저장, "Show original", "Show more" and 허위 신고하기 buttons, When I click them, Then nothing happens.

### Story 7 — Confirm and pay (Priority: P1)

As a traveller on the Booking page, I want to see my stay summary and the payment steps so that I can read what I would pay before booking.

Why P1: the Booking page is page 3 of my three pages ("We are now ready to build Page 3 (Booking / 'Confirm and pay')").

Acceptance scenarios:

1. Given the Booking page, When I look at it, Then the back arrow with "Confirm and pay", the summary card with the listing picture, the pink "Rare find!" banner, the three payment step cards, Inspiration and the footer are shown in that order.
2. Given the summary card, When I read it, Then it shows "STAY 2572", "★ 4.98 (487)", "Guest favourite", "Free cancellation", "Cancel before 21 January for a full refund.", "Dates" "22–24 Jan 2027", "Guests" "1 adult", "2 nights x £170.46" = "£340.91" and "Total" "GBP" "£340.91".
3. Given the first payment card, When I look at it, Then "1. Choose when to pay" shows the three options "Pay £340.91 now", "Pay £0 now" and "Pay in 3 payments with Klarna" with their sub-lines, and a "Next" button.
4. Given the three pay options, When I look at them, Then they only show, with the first option ("Pay £340.91 now") looking selected.
5. Given "Next", When I click it, Then nothing happens.
6. Given the "Change" buttons next to Dates and Guests, When I click them, Then nothing happens.
7. Given the cards "2. Add a payment method" and "3. Review your reservation", When I click them, Then nothing happens.
8. Given the back arrow next to "Confirm and pay", When I click it, Then I go to "/detail".
9. Given the Booking page, When I look at the header and footer, Then they are the exact same header and footer as the Home and Detail pages.

## Edge cases

- Nothing is really charged or booked on the Booking page: the pay options, "Next" and the step cards only show or select (from: "Nothing is really booked, saved or sent").
- The kit has no usable radio part (RadioButton is unsupported), so the three pay options show as text rows with the two radio SVGs as Icon names (`radio-on`, `radio-off`); the names are added to the Icon plan and reviewed with `pnpm ds:review Icon` before the page is built (chosen in chat).
- The back arrow icon next to "Confirm and pay" has no file in `my-assets/icons` yet: the student exports one into `my-assets/icons` (chosen in chat); the page uses its exact geometry once the file is there.
- A search with no matching stay card shows "No stays found.".
- A search with an empty "Where" shows all 12 stay cards.
- The reservation row scrolls sideways because the 4th card does not fit.
- The heart is not saved after the page is loaded again.
- No pictures: the stay cards and reservation cards are made without a picture (from: "No pictures yet.", "No picture yet.").
- Only one page exists for now, so no link on the page goes to another page except the logo, which goes to "/".

## Functional requirements

- FR-001: The site MUST show one page, Home, at the address "/" with the tab title "Home".
- FR-002: The header MUST show the logo on the left and, on the right, "Become a Host", a globe icon and the menu button with my profile picture.
- FR-003: Clicking the logo MUST go to "/".
- FR-004: The hero MUST show the title "Start Your Trip with Airbnb" and the 5 service tabs "All", "Homes", "Hotels", "Experiences", "Services", with "All" selected.
- FR-005: Clicking a service tab MUST select it and change nothing else.
- FR-006: The hero MUST show the search bar with "Where", "Check-in", "Check-out", "Who" and a round search button.
- FR-007: Users MUST be able to type a place in "Where"; pressing the search button MUST show only the stay cards with that place, "No stays found." when there are none, and all 12 stay cards when "Where" is empty.
- FR-008: "Your reservations" MUST show 4 cards in a row, each with "Your reservation", "CANCELED", "tiny house, tiny farm" and "Reservation code: XMPQKAPZ6D".
- FR-009: The reservation row MUST scroll sideways when the 4th card does not fit, and clicking a reservation card MUST do nothing.
- FR-010: "Stay in Seoul" MUST show the title "Stay in Seoul", the 4 chips "Hotels", "Motel", "Guesthouse", "Resort" with "Hotels" selected, and 12 stay cards with 4 in one row.
- FR-011: Each stay card MUST show "Groveland, California", "Yosemite National Park", "Oct 23 - 28", "$289 night" and the rating "4.91".
- FR-012: Clicking a chip MUST select it and leave the stay cards unchanged.
- FR-013: Clicking the heart on a stay card MUST turn it full or empty; the state is not saved.
- FR-014: Clicking a stay card MUST do nothing for now.
- FR-015: "Inspiration" MUST show the title "Inspiration for future getaways", 8 tabs, a list of places and a "Show more" button; clicking a tab selects it and the list stays the same.
- FR-016: The footer MUST show the 3 link columns "Support", "Hosting" and "Airbnb", and the bottom line "© 2026 Airbnb, Inc.".
- FR-017: The header buttons, place links, "Show more" and footer links MUST only be shown; clicking them does nothing.
- FR-018: The layout MUST use an 80px page margin left and right (48px for the Inspiration and Footer part), 80px between sections, and 4 stay cards in one row, on a computer at 1440px.
- FR-019: The Inspiration tabs, the list of places and the links in the 3 footer columns MUST use the exact words listed in "Key entities".
- FR-020: The header MUST show the globe icon from `my-assets/icons/globe.svg`, and the heart on a stay card MUST swap between `my-assets/icons/heart.svg` (empty) and `my-assets/icons/heart-filled.svg` (full).
- FR-021: The Detail page MUST exist at "/detail" with the tab title "Detail" and show, top to bottom: header with the centered "Anywhere / Any week / Add guests" pill, "H HOSTEL Itaewon", the 5-photo mosaic with "사진 모두 보기", the listing content and the booking card side by side, "Where you'll sleep" with Bedroom 1 and Bedroom 2, Inspiration and the footer.
- FR-022: The Booking page MUST exist at "/booking" and show, top to bottom: the same header as Home and Detail, the back arrow with "Confirm and pay", the two columns (summary card + "Rare find!" banner on the left, the three payment step cards on the right), Inspiration and the same footer as Home and Detail.
- FR-023: The Booking summary card MUST show the listing picture, "STAY 2572", "★ 4.98 (487)", "Guest favourite", "Free cancellation" with "Cancel before 21 January for a full refund.", "Dates" with "22–24 Jan 2027" and a "Change" button, "Guests" with "1 adult" and a "Change" button, "Price details" with "2 nights x £170.46" and "£340.91", and "Total" "GBP" with "£340.91" and "Price breakdown".
- FR-024: The Booking page MUST show the pink banner "Rare find! This place is usually booked" with a heart, and the three step cards "1. Choose when to pay" (with the three pay options and "Next"), "2. Add a payment method" and "3. Review your reservation".
- FR-025: Nothing on the Booking page MUST charge, book or send anything.

## Key entities

- Stay card: place "Groveland, California", area "Yosemite National Park", dates "Oct 23 - 28", price "$289 night", rating "4.91", heart (full or empty). All 12 cards are the same for now; no picture.
- Reservation card: label "Your reservation", status "CANCELED", stay name "tiny house, tiny farm", reservation code "XMPQKAPZ6D". All 4 cards are the same; no picture.
- Service tab: one of "All", "Homes", "Hotels", "Experiences", "Services", with an icon and a selected state.
- Chip: one of "Hotels", "Motel", "Guesthouse", "Resort", with a selected state.
- Inspiration tab (8): "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments".
- Inspiration place item (17, place — rentals): "Washington — Apartment rentals", "West Palm Beach — Cottage rentals", "Savannah — Villa rentals", "Manhattan — Vacation rentals", "Kansas City — Apartment rentals", "Destin — House rentals", "Amsterdam — Cabin rentals", "St. Petersburg — Vacation rentals", "Las Vegas — House rentals", "Cartagena — Villa rentals", "Milan — Condo rentals", "Pocono Mountains — Monthly Rentals", "Sacramento — Apartment rentals", "Jersey City — House rentals", "Broken Bow — Cottage rentals", "Osaka — House rentals", "Sarasota — House rentals".
- Footer column "Support" (8): "Help Center", "Get help with a safety issue", "AirCover", "Travel insurance", "Anti-discrimination", "Disability support", "Cancellation options", "Report neighborhood concern".
- Footer column "Hosting" (13): "Airbnb your home", "Airbnb your hotel", "Airbnb your experience", "Airbnb your service", "AirCover for Hosts", "Earnings Protection", "Hosting resources", "Community Center", "Hosting responsibly", "Airbnb-friendly apartments", "Join a free hosting class", "Find a co-host", "Refer a host".
- Footer column "Airbnb" (6): "2026 Summer Release", "Newsroom", "Careers", "Investors", "Gift cards", "Airbnb.org emergency stays".
- Icons in `my-assets/icons/`: `globe` (the header globe), `heart` (empty heart), `heart-filled` (full heart), `typesearch` (round search button), `typemenu` and `typeprofile` (menu button), `typeall`, `typehomes`, `typehotels`, `typeexperiences`, `typeservices` (the 5 service tabs).
- Detail listing: title "H HOSTEL Itaewon"; "Hosted in Yongsan-gu, Seoul, South Korea"; "4 guests · 2 bedrooms · 2 beds · 2 bathrooms"; "Guest favourite", "One of the most loved homes on Airbnb, according to guests", "4.98", "★★★★★", "487", "Reviews"; five feature rows ("Top 10% of homes", "Near Anmok Beach", "Roomy home with a full kitchen", "Guests praise the cleanliness", "Hosted by 준구" with "Superhost · 6 years hosting"); "Learn more about summaries"; "Some info has been automatically translated." with "Show original"; the five description lines; "Show more"; booking card "$200", "$140", "night", "★ 4.98 · 487 reviews", "CHECK-IN" "20/1/2027", "CHECKOUT" "25/1/2027", "GUESTS" "1 guest", "Reserve", "You won't be charged yet", "200 x 5 nights" "$1,000", "Long stay discount" "-$300", "Cleaning fee" "$200", "Service fee" "$0", "Total before taxes" "$900"; "허위 신고하기"; "Where you'll sleep", "Bedroom 1" "1 queen bed", "Bedroom 2" "1 queen bed"; Korean buttons "공유하기", "저장", "사진 모두 보기".
- Booking summary: picture `stay-2572.png` (the kebab-case copy of `ImageP3.png`, original untouched); "STAY 2572", "★ 4.98 (487)", "Guest favourite"; "Free cancellation", "Cancel before 21 January for a full refund.", "Full policy"; "Dates", "22–24 Jan 2027", "Change"; "Guests", "1 adult", "Change"; "Price details", "2 nights x £170.46", "£340.91"; "Total", "GBP", "£340.91", "Price breakdown".
- Booking banner: "Rare find! This place is usually booked" with a pink heart.
- Booking steps: "1. Choose when to pay" with "Pay £340.91 now", "Pay £0 now" + "£340.91 charged on 13 Jan 2027. No extra fees." + "More info", "Pay in 3 payments with Klarna" + "3 payments of £113.63 each (0% APR). 18+, T&C apply. Credit subject to status." + "More info", and "Next"; "2. Add a payment method"; "3. Review your reservation".
- Booking icons in `my-assets/icons/`: `Radio Button.svg` (selected radio circle), `Radio Button-1.svg` (unselected radio circle), `Container-1.svg` (rating star), `Container-2.svg` (Guest favourite medal), `Vector.svg` (pink banner heart). No back-arrow file exists yet.

## Success criteria

- SC-001: The Home page at "/" looks like my Figma screen on a computer at 1440px, checked with the kit's compare page.
- SC-002: Typing a place in "Where" and pressing the search button shows only the stay cards with that place, or "No stays found." when there are none.
- SC-003: All 6 sections — Header, Hero, Your reservations, Stay in Seoul, Inspiration, Footer — show from top to bottom in that order, with my exact words.
- SC-004: The Detail page at "/detail" looks like my Detail2.png screen on a computer at 1440px, checked with the kit's compare page.
- SC-005: The Booking page at "/booking" looks like my Booking2.png screen on a computer at 1440px, checked with the kit's compare page, with the same header and footer as Home and Detail.

## Clarifications

<!-- The AI adds each answered question here. Your answers in the chat count. -->

### Session 2026-12-06

- Q: Which pages are you building? → A: Only the Home page for now; address "/", tab title "Home"; it is the first page people see and it has the search bar, my reservations and stays in Seoul. (chosen in chat)
- Q: Do you have a Figma link for the page? → A: Home: https://www.figma.com/design/BTfuUQDlhvqCg4wyDWH36l/testing-Airbnb-UI-Kit--Community---Copy-?node-id=389-2752&m=dev (chosen in chat)
- Q: What sections does the Home page have, from top to bottom? → A: Header, Hero, Your reservations, Stay in Seoul, Inspiration, Footer, as described in my message. (chosen in chat)
- Q: What do the stay card and the reservation card show? → A: Stay card "Groveland, California · Yosemite National Park · Oct 23 - 28 · $289 night · rating 4.91", all 12 the same, no pictures yet. Reservation card "tiny house, tiny farm · CANCELED · Reservation code: XMPQKAPZ6D", all 4 the same, no picture yet. (chosen in chat)
- Q: What does each section do? → A: The logo goes to "/"; service tabs, chips and Inspiration tabs only become selected; search shows only the stay cards with the typed place, or "No stays found."; "Check-in", "Check-out" and "Who" only show; the reservation row scrolls sideways and its cards do nothing; the heart turns full or empty and is not saved; a stay card does nothing for now; header buttons, place links, "Show more" and footer links only show. (chosen in chat)
- Q: Do you have design rules? → A: 80px page margin left and right, only the Inspiration and Footer part is 48px; 80px between sections; 4 stay cards in one row; computer only, 1440px; for the rest, follow my Figma. (chosen in chat)
- Q: What should happen with the empty Page 2 and Page 3 blocks in the inbox file? → A: Delete them — only the Home page is in scope for now. (chosen in chat)
- Q: What is the website called? → A: Airbnb. (chosen in chat)
- Q: Who are the main users of the website? → A: Travellers looking for a stay. (chosen in chat)
- Q: What happens when the search button is pressed with an empty "Where"? → A: All 12 stay cards are shown. (chosen in chat)
- Q: How will you know the website works? → A: The Home page matches my Figma screen at 1440px; search filters the stay cards or shows "No stays found."; all 6 sections show in my order with my exact words. (chosen in chat)
- Q: Which kit part should the 4 chips ("Hotels", "Motel", "Guesthouse", "Resort") use? → A: Tag. (chosen in chat)
- Q: "Become a Host", the place links and the footer links do nothing when clicked — Link, Button or Text? → A: Text only, not clickable. (chosen in chat)
- Q: Are "Check-in", "Check-out" and "Who" fields I can type in, or shown only? → A: Shown only as text, no typing. (chosen in chat)
- Q: The 8 Inspiration tabs, the list of places and the footer link columns — where do the exact words come from? → A: I will paste the exact words in the chat. (chosen in chat)
- Q: There is no globe icon in my-assets/icons — export one, or leave the globe out? → A: I will export a globe icon into my-assets/icons. (chosen in chat)
- Q: There is no heart icon in my-assets/icons — export one, or leave the heart out? → A: I will export both hearts (empty and full) into my-assets/icons. (chosen in chat)
- Q: Use my-assets/images/start-your-trip-with-airbnb.png as the hero background photo? → A: Yes, use that picture. (chosen in chat)
- Q: Which exact words do the 8 Inspiration tabs, the list of places and the footer link columns use? → A: The words I pasted in the chat — 8 Inspiration tabs, 17 place items, and the footer columns "Support" (8), "Hosting" (13) and "Airbnb" (6) — now written in "Key entities". (chosen in chat)
- Q: Which icon files did you export into my-assets/icons? → A: `globe.svg` (globe), `heart.svg` (empty heart) and `heart-filled.svg` (full heart); all three files are there. (chosen in chat)

### Session 2026-12-07 (Detail + Booking tidy)

- Q: Which pages are in scope now? → A: Three: Home and Detail stay as they are, Booking ("/booking") is page 3. (chosen in chat)
- Q: What happens when I click Reserve on the Detail page? → A: It goes to "/booking". (chosen in chat)
- Q: What do the Detail page's share, save, show-original, show-more and report buttons do? → A: Only show, nothing happens. (chosen in chat)
- Q: Do the three pay options only show, or does clicking one select it? → A: Shown only, the first ("Pay £340.91 now") looks selected. (chosen in chat)
- Q: What happens when I click Next on the Booking page? → A: Nothing happens. (chosen in chat)
- Q: What do the two Change buttons on the Booking page do? → A: Nothing happens. (chosen in chat)
- Q: What happens when I click the collapsed step 2 and step 3 cards? → A: Nothing happens. (chosen in chat)
- Q: Where does the back arrow on the Booking page go? → A: It goes to "/detail". (chosen in chat)
- Q: The kit's RadioButton part is unsupported and the radio SVGs are not in Icon's reviewed scope yet — how should the three pay options be shown? → A: As text rows with the two radio SVGs as Icon names (radio-on / radio-off), added to the Icon plan and reviewed with pnpm ds:review Icon before the page is built. (chosen in chat)
- Q: There is no back-arrow SVG in my-assets/icons — export one, or leave the back arrow out? → A: The student exports a back-arrow SVG into my-assets/icons; the page uses its exact geometry. (chosen in chat)
- Q: What is the Booking page's tab title? → A: "Booking". (chosen in chat)
- Q: Booking2.png shows the Dates/Guests rows as label left, Change at the right edge and the value on the next line, but the built page puts them in one line. → A: Leave it for later; a recorded difference until a later Card/layout revision. (chosen in chat)
