# Constitution

<!--
The AI writes this file from my-docs/inbox when you ask it to organize your documents. To change something, tell the AI in the chat.
The rules every later step must follow. Keep it short.
-->

## Project

- Name: Airbnb
- In one sentence: A travel website whose Home page lets people search for a place, see their own reservations and look at stays in Seoul, whose Detail page shows one listing, and whose Booking page ("Confirm and pay") shows the stay summary and the payment steps. (from: "It's the first page people see. It has the search bar, my reservations and stays in Seoul.", "We are now ready to build Page 3 (Booking / "Confirm and pay").")

## Audience

- Main users: Travellers looking for a stay.
- What they want to do: search for a place to stay, see their own reservations, look at the stays in Seoul and at ideas for future getaways. (from the Home page sections and actions)

## Principles

1. Computer only: the page is laid out for 1440px (from: "Computer only, 1440px").
2. The page margin is 80px on the left and right; only the Inspiration and Footer part is 48px (from: the design rules).
3. There is 80px between sections (from: "80px between sections").
4. Clicking a tab or a chip only selects it — nothing else on the page changes (from: "when I click a tab it becomes selected. Nothing else changes.").
5. Nothing is really booked, saved or sent: the heart is not saved, and the header buttons, place links, "Show more" and footer links only show (from: "It doesn't need to be saved.", "nothing, just show them"). Nothing is really charged or booked on the Booking page either.
6. The words on the page come from my documents and my Figma, never made up (from: "Use the same words as my Figma.").
7. Cards show text only for now: no pictures on the stay cards or the reservation cards (from: "No pictures yet.", "No picture yet.").

## Voice and tone

- Only the exact words from my documents and my Figma; no extra text is added (from: "Use the same words as my Figma.").
- Exact words my documents give: "Start Your Trip with Airbnb", "All", "Homes", "Hotels", "Experiences", "Services", "Where", "Check-in", "Check-out", "Who", "Your reservation", "CANCELED", "Stay in Seoul", "Motel", "Guesthouse", "Resort", "Inspiration for future getaways", "Show more", "No stays found.", "Become a Host", "Support", "Hosting", "Airbnb", "© 2026 Airbnb, Inc.".

## Look and feel

- Figma file: https://www.figma.com/design/BTfuUQDlhvqCg4wyDWH36l/testing-Airbnb-UI-Kit--Community---Copy-?node-id=389-2752&m=dev (the Home page frame)
- Mood words: not written in my documents — the look follows my Figma (from: "For the rest, follow my Figma.").
- Notes from the documents: <!-- Colors and fonts come from your Figma file. --> Colors and fonts always come from my Figma file through the kit's tokens. Pictures that exist in `my-assets/images`: `airbnb-logo.png`, `start-your-trip-with-airbnb.png`, the Detail listing and bedroom pictures, and `ImageP3.png` (the Booking summary thumbnail). Icons that exist in `my-assets/icons`: `typeall`, `typeexperiences`, `typehomes`, `typehotels`, `typemenu`, `typenext`, `typeprevious`, `typeprofile`, `typeredirect`, `typesearch`, `typeservices`, `globe`, `heart`, `heart-filled`, plus the Booking exports `Container-1` (star), `Container-2` (medal), `Radio Button` / `Radio Button-1` (radio circles) and `Vector` (banner heart). No back-arrow icon exists yet. `my-assets/typo/` has no font files. The Home cards have no pictures.

## Out of scope

- Other pages beyond Home, Detail and Booking (from: "Keep Page 1 (Home) and Page 2 (Detail) untouched.", "We are now ready to build Page 3").
- Phone and tablet layouts (from: "Computer only, 1440px.").
- Linking a stay card to a listing page (from: "nothing for now. I will link it to the listing page later.").
- Saving the heart after the page is loaded again (from: "It doesn't need to be saved.").
- Real search results, bookings or sending anything: search only filters the 12 stay cards that are shown.
- "Check-in", "Check-out" and "Who" do nothing (from: "nothing, just show them.").
- Changing the stay cards when a chip is selected (from: "The cards don't change.").
- Changing the list when an Inspiration tab is selected (from: "The list stays the same.").

## Kit rules

These come from the starter kit. Don't change them.

- Build pages from the kit's parts: unchanged starter parts, or parts you changed and checked with `pnpm ds:review`.
- Use only design tokens from Figma. No made-up colors, sizes or fonts.
- Never invent facts. If something is missing, ask.
