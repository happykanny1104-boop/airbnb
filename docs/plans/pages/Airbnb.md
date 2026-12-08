---
kind: page
site: Airbnb
revision: 30
status: approved
source_ref: my-docs/specs/plan.md; my-docs/specs/spec.md; my-docs/inbox/Home2.png (student target export, added 2026-12-07); my-website/figma/Home.png (Figma frame 389:2752)
facts_complete: true
open_questions: 0
---

# Website assembly plan — Airbnb (pages 1-3: Home, Detail, Booking)

Sourced facts, AI interpretations and student decisions are kept separate. Only the student approves this plan.
Revision 7 supersedes revisions 1-6: it wires the approved component revisions (Card 2, Tag 1, Badge 1, Icon 4, ServiceTab 3, Text 3, tokens 4) and the student's 2026-12-07 Home2.png requests. It supersedes Q-05 (footer bottom bar now included without social icons), Q-12 (search pill now a Card surface) and the spec's 12 identical cards (now the 12 varied listings read from Home2.png).
Revision 19 adds page 3 Booking ("/booking", tab title "Booking") from my-docs/inbox/Booking2.png + my-website/figma/Booking.png and the student's chat decisions of 2026-12-07/12-08, and changes Detail's "Reserve" from a do-nothing Button to a Link to "/booking" (student choice "It goes to /booking"). Home stays unchanged; Detail changes only that one item. Icon revision 5 plus the student's `pnpm ds:review Icon` (2026-12-07) make back-arrow, radio-on, radio-off, guest-favourite and star page-eligible.
Revision 20 renames the Booking thumbnail to the kebab-case copy `stay-2572.png` (Q-41) because `pnpm ds:page` rejects the uppercase original name; nothing else changes.
Revision 21 removes the icon/button layout keys after `pnpm ds:page` rejected them: page layout may only name root, section ids and image ids (Q-42). The five Booking icons therefore render at the reviewed md size and Next sits in the card flow; both are recorded differences.
Revision 22 refreshes only the ServiceTab catalog dependencyHash after the student's `pnpm ds:review ServiceTab` (2026-12-08), which the Icon change had made stale (Q-43). No page, section, copy or layout value changes.
Revision 23 wires the student's 2026-12-08 Booking2.png fixes (Q-44..Q-49) through the approved part revisions (tokens 5, Icon 6, Button 1, Card 7, Text 4, Link 1): header right cluster, 40px circle back link, divided summary/step cards, two-line Dates/Guests rows, underlined fragments, black compact Next in a right-aligned row, pink Rare-find banner and the grouped footer-bottom cluster with the three new social icons. Booking only — Home and Detail stay untouched (student standing instruction).
Revision 24 refreshes only the ServiceTab catalog dependencyHash after the student's `pnpm ds:review ServiceTab` (2026-12-08, second time), which the Icon revision 6 change had made stale (same cascade as Q-43). No page, section, copy or layout value changes.
Revision 25 wires the student's 2026-12-08 Home compare fixes (Q-50..Q-56) through the approved part revisions (tokens 6, Card 8, Icon 7): listing media 303/287 + Neutral 06 surface + white/Neutral 03 dots, search bar 4 equal divided slots with the round button inside the pill, reservation cards as label-over-row with 361px hug cards (4th clips), inspiration items as 18 two-line cells in row-major 6×3 with the tab-row hairline only, and the footer-bottom cluster with the choose badge plus facebook/x/instagram. Booking and Detail stay untouched (student standing instruction).
Revision 26 changes one layout value only: the reservations section scroll key `overflow-x` is not in the generator's layout allow-list (`pnpm ds:page` 2026-12-08: "Only layout properties/values are allowed: overflow-x"), so it becomes the already-allowed `overflow: "auto"` (the same value revision 24 used on the flex row). No section, part, copy or other layout value changes.
Revision 27 spreads Home's grouped footer-bottom cluster (revision 25) onto Booking and Detail, at the student's 2026-12-08 request, and touches no other section on any page. Booking: its `copyright` Text moves into a new `privacy-unit` plain row Card with the reviewed `choose` badge (Icon revision 7) as its second child; its lang-unit Card, ₩ KRW and three social icons already exist and stay as they are. Detail: `copyright` moves into the same `privacy-unit` Card with the `choose` badge, the loose `footer-globe` IconButton and `footer-language` Text move into a new `lang-unit` plain row Card (matching Home and Booking), and facebook/x/instagram are added as static decorative Icons; footer-bottom therefore becomes 1fr + 5 auto columns so its six items stay on one row. Home is not edited by this revision — `pnpm ds:page` only rewrites its plan-hash comment line. No part, token or catalog hash changes: Card (plain/row/row) and Icon (choose sm, facebook/x/instagram/globe md, all inherit + decorative) are already inside the reviewed scopes the catalog block records.
Revision 28 wires the student's 2026-12-08 Detail compare fixes (Q-60..Q-66) through the approved part revisions (Button 2, Card 10 & 11), Detail only: the two laurel images swap sides so they curve outward around "Guest favourite" (Figma 812:11148 is 20.25px wide on the left and 812:11151 23.64px on the right, i.e. the opposite files of today's order); `award-right` becomes plain + row + row body + divided so Card revision 11 draws the 1px vertical hairline (Figma 812:11167) with 24px on each side between the 4.98/stars and 487/Reviews blocks; `detail-columns` takes Figma's 160px inset (padding spacing*40) with a 653px track (spacing*163.25, Figma 812:11134) and a 373px track (spacing*93.25, the booking card 812:7432) plus justify-content space-between, which leaves Figma's 93.33px leftover (the 466.66px column 812:7431 minus the card) between the columns and puts the card's right edge at 1280 exactly as Figma; `sleep-head`/`sleep-grid` move into the 653px column as capped sections (margin-inline spacing*40 + max-width spacing*163.25, tracks repeat(2, spacing*79.66) with a spacing*4 gap per Figma 812:11248/812:11255) because the generator can only lay out root/section/image ids, and Figma's booking column ends at y=622, above the sleep block at y=1028, so the capped sections land where a nested column would; the 653px hairline above "Where you'll sleep" (Figma 812:11239) is drawn in src/pages-extra.css on .page-Detail__sleep-head with padding-top spacing*12, while the hairline below the host summary (812:11224) is the muted Card's own reviewed border-top (Card revision 10) because pages-extra.css cannot reach a nested Card without a forbidden .ds-* override; the translation banner becomes Card variant="muted" (812:11225 gray band) and Show more becomes Button variant="muted" size="xl" (26px side padding, 48px high, 812:11236). The catalog block refreshes only Button and Card to the hashes the student's 2026-12-08 reviews produced. Card's stored review scope (record 2026-12-08T10:50:06Z, examples end at TranslationBanner) still lacks plain + row + row body + divided with bodyEqual false, so after this revision is approved the student runs `pnpm ds:review Card` once more selecting the AwardScoreRow story (Card plan revision 11, no code change) and `pnpm ds:page` runs after that review; until then the generator reports BLOCKED_CATALOG and no page code changes. Home and Booking stay untouched (student standing instruction).
Revision 29 swaps only the two image names of Detail's photo grid (Q-67): the asset file my-assets/images/listing-photo-3.jpg holds the kitchen picture and listing-photo-4.jpg the rooftop terrace, while the plan paired name 3 with the terrace alt in the top-right slot and name 4 with the kitchen alt in the middle-right slot, so both pictures rendered in the opposite slot from my-docs/inbox/Detail2.png and my-website/figma/Detail.png (checked by eye in var/compare/Detail on 2026-12-08). photo-3 keeps its id, its top-right slot (layout photo-3) and its terrace alt but takes image listing-photo-4; photo-4 keeps its id, its middle-right slot (layout photo-4) and its kitchen alt but takes image listing-photo-3. No section, part, copy, layout, catalog or token value changes; Home and Booking stay untouched (student standing instruction).
Revision 30 adds one event binding on Home (Q-68), at the student's 2026-12-08 request: clicking the first "Stay in Seoul" listing card (stay-1, "Yongsan-gu, Seoul" / "Itaewon H Hostel"), including its gray media box and card container, navigates to the Detail page /detail — the same route Detail's Reserve Link uses for /booking. Card has no href prop and wrapping the card in a Link would change its look (link colors/underline, grid item structure), which the student forbade ("visual appearance, layout and card dimensions completely unchanged"), so the plan's standard bindings mechanism adds onClick=openStay1 on the stay-1 Card item; Card spreads native attributes onto its root div, the reviewed scope check ignores bound props, and the reconciled page handler calls window.location.assign("/detail"). No section, part, prop, copy, layout, catalog or token value changes; stay-2..stay-12, Detail and Booking stay untouched. Because `pnpm ds:page` never overwrites existing pages, the change is reconciled by editing my-website/pages/HomePage.tsx to match this plan (stay-1 Card gains onClick={openStay1}, the PAGE_SLOT handler is connected) and updating its first-line plan hash; HomePage.css is unchanged (no layout keys change).

```page-spec
{
  "title": "Airbnb",
  "locale": "en",
  "catalog": {
    "Text": {
      "codeHash": "e60cea0820ef356c0c03a52ab997e94b8c1486fe2af276b8e505bb8d6a9d21b3",
      "cssHash": "fb01f131333642549c7478273b0d0fa1507d93ef772574835b04029d565558e2",
      "dependencyHash": "754b2107b7a9016a6857cea1147a86b09fd6ec9dcf610f10ac170322df3e0949",
      "tokensHash": "5863593ade881f9148b1e8b58424396fbf1ad3e81d302c1fb4b1a1c36cc5bdb7"
    },
    "Icon": {
      "codeHash": "eb366953a95d785df680d405d3a26155be3553ccd95ed7d2916d97627962306c",
      "cssHash": "4a095ee73208d0c336fe198b5c6d1d496d3a273d79850e954641e35b318b61fd",
      "dependencyHash": "754b2107b7a9016a6857cea1147a86b09fd6ec9dcf610f10ac170322df3e0949",
      "tokensHash": "5863593ade881f9148b1e8b58424396fbf1ad3e81d302c1fb4b1a1c36cc5bdb7"
    },
    "IconButton": {
      "codeHash": "7b6fa19756d5cdb7927d618c2e33b84cbb85e5f67da69d424a9434d1c06938c6",
      "cssHash": "b01ffddcad9fe9a6deab6a71a57cef53d091a0cf7f81e56b015a2e215c8fcfd5",
      "dependencyHash": "754b2107b7a9016a6857cea1147a86b09fd6ec9dcf610f10ac170322df3e0949",
      "tokensHash": "5863593ade881f9148b1e8b58424396fbf1ad3e81d302c1fb4b1a1c36cc5bdb7"
    },
    "Link": {
      "codeHash": "a9149cc84bc4e60598a1d7e99a83567b73fc1763808207b084259ec24e6b3b8a",
      "cssHash": "ca54ab3cb9b8cf5dad21dbbac8d2521d911ce3ddd5f9bfd389c8843e67ac5d4b",
      "dependencyHash": "b4034d52518dabc2ee414970534da00d1d0dc5258c0cc2f0c8ef6f2749ac9bc9",
      "tokensHash": "5863593ade881f9148b1e8b58424396fbf1ad3e81d302c1fb4b1a1c36cc5bdb7"
    },
    "Button": {
      "codeHash": "19eb99696dfed280d5457043890959ac13590b55cefd05ca311815f57380cdc5",
      "cssHash": "85bac2bd1d2361eb1d1fb2a26189fd3bc084b71aec9458dd39907cda0460fbbc",
      "dependencyHash": "754b2107b7a9016a6857cea1147a86b09fd6ec9dcf610f10ac170322df3e0949",
      "tokensHash": "5863593ade881f9148b1e8b58424396fbf1ad3e81d302c1fb4b1a1c36cc5bdb7"
    },
    "Card": {
      "codeHash": "20b8d21589d6109f87a72d1ca5406da7d0f91abb529949a55033564f14438795",
      "cssHash": "cff5c2650971b777919d03234fb8afa4c01b8e2b04d71ed7c0106b42cbdf06d2",
      "dependencyHash": "754b2107b7a9016a6857cea1147a86b09fd6ec9dcf610f10ac170322df3e0949",
      "tokensHash": "5863593ade881f9148b1e8b58424396fbf1ad3e81d302c1fb4b1a1c36cc5bdb7"
    },
    "Badge": {
      "codeHash": "7173c78b494d8ebfe05dde2deb439dabf075e0c1656ce95ac6c7b1426a2ebb3c",
      "cssHash": "e15b5add34b2b9aff00093ae37b7ef61ab72cd04bca46e5d2bebd1031a7f652c",
      "dependencyHash": "754b2107b7a9016a6857cea1147a86b09fd6ec9dcf610f10ac170322df3e0949",
      "tokensHash": "5863593ade881f9148b1e8b58424396fbf1ad3e81d302c1fb4b1a1c36cc5bdb7"
    },
    "Tag": {
      "codeHash": "359d49379564041c8fec45cdc3bb7abc29d9abe2aebfecd416674b590078533e",
      "cssHash": "691dde8ebecef7a61e33a4f3b6371b6cfaa16d81f9764379dbaaf2c4ac87fced",
      "dependencyHash": "b4034d52518dabc2ee414970534da00d1d0dc5258c0cc2f0c8ef6f2749ac9bc9",
      "tokensHash": "5863593ade881f9148b1e8b58424396fbf1ad3e81d302c1fb4b1a1c36cc5bdb7"
    },
    "Tabs": {
      "codeHash": "17af55844dab84a292b5a4b3ea3587668bca8655d20a3e1cb3856d96a4963ba4",
      "cssHash": "0a09328c73b881c3275b61a03e9b0608101c65241adda164c5ffa3901f110398",
      "dependencyHash": "b4034d52518dabc2ee414970534da00d1d0dc5258c0cc2f0c8ef6f2749ac9bc9",
      "tokensHash": "5863593ade881f9148b1e8b58424396fbf1ad3e81d302c1fb4b1a1c36cc5bdb7"
    },
    "ServiceTab": {
      "codeHash": "015a8b40aeef13c5b03bced680f3f33a6bcd153ed06ad8875d328c6ed3a92033",
      "cssHash": "ed2a49eab8aeb71dd3d705e5f5d3c568ddf6f88eeebb6eddbc3fdd4114998b57",
      "dependencyHash": "a2260fd871757d54c42a2b3e5c15aba3b0704b85e28721b2cf9a9c0fc0bfa4e4",
      "tokensHash": "5863593ade881f9148b1e8b58424396fbf1ad3e81d302c1fb4b1a1c36cc5bdb7"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Home",
      "evidence": "my-docs/inbox/Home2.png (student target, added 2026-12-07; 12 listing cards and footer bar words read from it by zoom; 2026-12-08 zooms of the search bar, reservation card, listing card dots, inspiration rows and footer-bottom clusters); my-website/figma/Home.png + Home.layers.xml (Figma frame 389:2752; Card 303.5×387, Your reservations 767:348 = 1513×165, footer Icon 389:7465 = 26×12, social List 389:7492); my-docs/specs/plan.md + spec.md; student chat decisions 2026-12-07 (Q-01..Q-15) and 2026-12-08 (Q-50..Q-56, Q-68 stay-1 card navigates to /detail)",
      "responsive": "Computer only at 1440px (my documents). No other breakpoint is planned; media list is empty.",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "logo-link",
              "component": "Link",
              "props": { "href": "/" },
              "states": ["default"],
              "children": [
                { "id": "logo", "image": "airbnb-logo", "alt": "Airbnb" }
              ]
            },
            { "id": "become-a-host", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Become a Host"] },
            {
              "id": "globe-button",
              "component": "IconButton",
              "props": { "variant": "ghost", "size": "md", "label": "Language and region" },
              "states": ["default", "hover", "active", "focus"],
              "children": [
                { "id": "globe-icon", "component": "Icon", "props": { "name": "globe", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
              ]
            },
            {
              "id": "menu-button",
              "component": "IconButton",
              "props": { "variant": "ghost", "size": "md", "label": "Main menu" },
              "states": ["default", "hover", "active", "focus"],
              "children": [
                { "id": "menu-icon", "component": "Icon", "props": { "name": "typemenu", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] },
                { "id": "profile-icon", "component": "Icon", "props": { "name": "typeprofile", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
              ]
            }
          ]
        },
        {
          "id": "hero-photo",
          "items": [
            { "id": "hero-picture", "image": "start-your-trip-with-airbnb", "alt": "A modern house with a pool and palm trees" }
          ]
        },
        {
          "id": "hero",
          "items": [
            { "id": "hero-title", "component": "Text", "props": { "as": "h1", "variant": "title", "tone": "inverse" }, "states": ["default", "static"], "children": ["Start Your Trip with Airbnb"] }
          ]
        },
        {
          "id": "hero-tabs",
          "items": [
            { "id": "tab-all", "component": "ServiceTab", "props": { "label": "All", "selected": true }, "states": ["default", "hover", "focus"] },
            { "id": "tab-homes", "component": "ServiceTab", "props": { "label": "Homes", "selected": false }, "states": ["default", "hover", "focus"] },
            { "id": "tab-hotels", "component": "ServiceTab", "props": { "label": "Hotels", "selected": false }, "states": ["default", "hover", "focus"] },
            { "id": "tab-experiences", "component": "ServiceTab", "props": { "label": "Experiences", "selected": false }, "states": ["default", "hover", "focus"] },
            { "id": "tab-services", "component": "ServiceTab", "props": { "label": "Services", "selected": false }, "states": ["default", "hover", "focus"] }
          ]
        },
        {
          "id": "search",
          "items": [
            {
              "id": "search-bar",
              "component": "Card",
              "props": { "variant": "surface", "layout": "row", "bodyDirection": "row", "bodyEqual": true },
              "states": ["default"],
              "children": [
                {
                  "id": "search-slots",
                  "component": "Card",
                  "props": { "variant": "plain", "layout": "row", "bodyDirection": "row", "divided": true, "bodyEqual": true },
                  "states": ["default"],
                  "children": [
                    {
                      "id": "slot-where",
                      "component": "Card",
                      "props": { "variant": "plain" },
                      "states": ["default"],
                      "children": [
                        { "id": "where-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Where"] },
                        { "id": "where-hint", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Search destinations"] }
                      ]
                    },
                    {
                      "id": "slot-checkin",
                      "component": "Card",
                      "props": { "variant": "plain" },
                      "states": ["default"],
                      "children": [
                        { "id": "checkin-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Check-in"] },
                        { "id": "checkin-hint", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Add dates"] }
                      ]
                    },
                    {
                      "id": "slot-checkout",
                      "component": "Card",
                      "props": { "variant": "plain" },
                      "states": ["default"],
                      "children": [
                        { "id": "checkout-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Check-out"] },
                        { "id": "checkout-hint", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Add dates"] }
                      ]
                    },
                    {
                      "id": "slot-who",
                      "component": "Card",
                      "props": { "variant": "plain" },
                      "states": ["default"],
                      "children": [
                        { "id": "who-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Who"] },
                        { "id": "who-hint", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Add guests"] }
                      ]
                    }
                  ]
                },
                {
                  "id": "search-button",
                  "component": "IconButton",
                  "props": { "variant": "primary", "size": "md", "label": "Search" },
                  "bindings": { "onClick": { "name": "runSearch", "purpose": "While Where is display-only (TextInput blocked), shows all 12 stay cards; typed filtering returns after TextInput is unblocked" } },
                  "states": ["default", "hover", "active", "focus"],
                  "children": [
                    { "id": "search-icon", "component": "Icon", "props": { "name": "typesearch", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "reservations",
          "items": [
            {
              "id": "reservation-1",
              "component": "Card",
              "props": { "variant": "surface" },
              "states": ["default"],
              "children": [
                { "id": "reservation-1-label", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Your reservation"] },
                {
                  "id": "reservation-1-row",
                  "component": "Card",
                  "props": { "variant": "plain", "layout": "row", "media": "placeholder" },
                  "states": ["default"],
                  "children": [
                    { "id": "reservation-1-status", "component": "Badge", "props": { "tone": "danger", "variant": "quiet" }, "states": ["default"], "children": ["CANCELED"] },
                    { "id": "reservation-1-name", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["tiny house, tiny farm"] },
                    { "id": "reservation-1-code", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Reservation code: XMPQKAPZ6D"] }
                  ]
                }
              ]
            },
            {
              "id": "reservation-2",
              "component": "Card",
              "props": { "variant": "surface" },
              "states": ["default"],
              "children": [
                { "id": "reservation-2-label", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Your reservation"] },
                {
                  "id": "reservation-2-row",
                  "component": "Card",
                  "props": { "variant": "plain", "layout": "row", "media": "placeholder" },
                  "states": ["default"],
                  "children": [
                    { "id": "reservation-2-status", "component": "Badge", "props": { "tone": "danger", "variant": "quiet" }, "states": ["default"], "children": ["CANCELED"] },
                    { "id": "reservation-2-name", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["tiny house, tiny farm"] },
                    { "id": "reservation-2-code", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Reservation code: XMPQKAPZ6D"] }
                  ]
                }
              ]
            },
            {
              "id": "reservation-3",
              "component": "Card",
              "props": { "variant": "surface" },
              "states": ["default"],
              "children": [
                { "id": "reservation-3-label", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Your reservation"] },
                {
                  "id": "reservation-3-row",
                  "component": "Card",
                  "props": { "variant": "plain", "layout": "row", "media": "placeholder" },
                  "states": ["default"],
                  "children": [
                    { "id": "reservation-3-status", "component": "Badge", "props": { "tone": "danger", "variant": "quiet" }, "states": ["default"], "children": ["CANCELED"] },
                    { "id": "reservation-3-name", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["tiny house, tiny farm"] },
                    { "id": "reservation-3-code", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Reservation code: XMPQKAPZ6D"] }
                  ]
                }
              ]
            },
            {
              "id": "reservation-4",
              "component": "Card",
              "props": { "variant": "surface" },
              "states": ["default"],
              "children": [
                { "id": "reservation-4-label", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Your reservation"] },
                {
                  "id": "reservation-4-row",
                  "component": "Card",
                  "props": { "variant": "plain", "layout": "row", "media": "placeholder" },
                  "states": ["default"],
                  "children": [
                    { "id": "reservation-4-status", "component": "Badge", "props": { "tone": "danger", "variant": "quiet" }, "states": ["default"], "children": ["CANCELED"] },
                    { "id": "reservation-4-name", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["tiny house, tiny farm"] },
                    { "id": "reservation-4-code", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Reservation code: XMPQKAPZ6D"] }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "seoul-head",
          "items": [
            { "id": "seoul-title", "component": "Text", "props": { "as": "h2", "variant": "title", "tone": "default" }, "states": ["default", "static"], "children": ["Stay in Seoul"] }
          ]
        },
        {
          "id": "seoul-chips",
          "items": [
            { "id": "chip-hotels", "component": "Tag", "props": { "tone": "neutral", "size": "md", "dismissible": false, "selected": true }, "states": ["default", "static"], "children": ["Hotels"] },
            { "id": "chip-motel", "component": "Tag", "props": { "tone": "neutral", "size": "md", "dismissible": false, "selected": false }, "states": ["default", "static"], "children": ["Motel"] },
            { "id": "chip-guesthouse", "component": "Tag", "props": { "tone": "neutral", "size": "md", "dismissible": false, "selected": false }, "states": ["default", "static"], "children": ["Guesthouse"] },
            { "id": "chip-resort", "component": "Tag", "props": { "tone": "neutral", "size": "md", "dismissible": false, "selected": false }, "states": ["default", "static"], "children": ["Resort"] }
          ]
        },
        {
          "id": "seoul-grid",
          "items": [
            {
              "id": "stay-1",
              "component": "Card",
              "props": { "variant": "plain", "media": "placeholder", "mediaAction": true, "mediaDots": 5, "headRow": true },
              "bindings": { "onClick": { "name": "openStay1", "purpose": "Navigates to the Detail page (/detail) when the card is clicked anywhere, including the gray media box, matching Detail's Reserve link to /booking (Q-68, student request 2026-12-08); no visual change, the heart IconButton click bubbles here too" } },
              "states": ["default"],
              "children": [
                { "id": "stay-1-heart", "component": "IconButton", "props": { "variant": "ghost", "size": "sm", "label": "Save this stay" }, "states": ["default", "hover", "active", "focus"], "children": [ { "id": "stay-1-heart-icon", "component": "Icon", "props": { "name": "heart", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] } ] },
                { "id": "stay-1-place", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Yongsan-gu, Seoul"] },
                { "id": "stay-1-rating", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["★ 4.98"] },
                { "id": "stay-1-area", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Itaewon H Hostel"] },
                { "id": "stay-1-dates", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Dec 12 - 17"] },
                { "id": "stay-1-price", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["$140 night"] }
              ]
            },
            {
              "id": "stay-2",
              "component": "Card",
              "props": { "variant": "plain", "media": "placeholder", "mediaAction": true, "mediaDots": 5, "headRow": true },
              "states": ["default"],
              "children": [
                { "id": "stay-2-heart", "component": "IconButton", "props": { "variant": "ghost", "size": "sm", "label": "Save this stay" }, "states": ["default", "hover", "active", "focus"], "children": [ { "id": "stay-2-heart-icon", "component": "Icon", "props": { "name": "heart", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] } ] },
                { "id": "stay-2-place", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Seoul, South Korea"] },
                { "id": "stay-2-rating", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["★ 4.81"] },
                { "id": "stay-2-area", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Near Seoul Station & Myeongdong"] },
                { "id": "stay-2-dates", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Dec 14 - 19"] },
                { "id": "stay-2-price", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["$115 night"] }
              ]
            },
            {
              "id": "stay-3",
              "component": "Card",
              "props": { "variant": "plain", "media": "placeholder", "mediaAction": true, "mediaDots": 5, "headRow": true },
              "states": ["default"],
              "children": [
                { "id": "stay-3-heart", "component": "IconButton", "props": { "variant": "ghost", "size": "sm", "label": "Save this stay" }, "states": ["default", "hover", "active", "focus"], "children": [ { "id": "stay-3-heart-icon", "component": "Icon", "props": { "name": "heart", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] } ] },
                { "id": "stay-3-place", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Suyeong-gu, Busan"] },
                { "id": "stay-3-rating", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["★ 4.97"] },
                { "id": "stay-3-area", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Gwangan Bridge Ocean View"] },
                { "id": "stay-3-dates", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Dec 15 - 20"] },
                { "id": "stay-3-price", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["$142 night"] }
              ]
            },
            {
              "id": "stay-4",
              "component": "Card",
              "props": { "variant": "plain", "media": "placeholder", "mediaAction": true, "mediaDots": 5, "headRow": true },
              "states": ["default"],
              "children": [
                { "id": "stay-4-heart", "component": "IconButton", "props": { "variant": "ghost", "size": "sm", "label": "Save this stay" }, "states": ["default", "hover", "active", "focus"], "children": [ { "id": "stay-4-heart-icon", "component": "Icon", "props": { "name": "heart", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] } ] },
                { "id": "stay-4-place", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Haeundae-gu, Busan"] },
                { "id": "stay-4-rating", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["★ 4.96"] },
                { "id": "stay-4-area", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Haeundae Beach 5 min walk"] },
                { "id": "stay-4-dates", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Dec 18 - 23"] },
                { "id": "stay-4-price", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["$128 night"] }
              ]
            },
            {
              "id": "stay-5",
              "component": "Card",
              "props": { "variant": "plain", "media": "placeholder", "mediaAction": true, "mediaDots": 5, "headRow": true },
              "states": ["default"],
              "children": [
                { "id": "stay-5-heart", "component": "IconButton", "props": { "variant": "ghost", "size": "sm", "label": "Save this stay" }, "states": ["default", "hover", "active", "focus"], "children": [ { "id": "stay-5-heart-icon", "component": "Icon", "props": { "name": "heart", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] } ] },
                { "id": "stay-5-place", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Yeongdo-gu, Busan"] },
                { "id": "stay-5-rating", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["★ 4.93"] },
                { "id": "stay-5-area", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Huinnyeoul Culture Village"] },
                { "id": "stay-5-dates", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Dec 20 - 25"] },
                { "id": "stay-5-price", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["$135 night"] }
              ]
            },
            {
              "id": "stay-6",
              "component": "Card",
              "props": { "variant": "plain", "media": "placeholder", "mediaAction": true, "mediaDots": 5, "headRow": true },
              "states": ["default"],
              "children": [
                { "id": "stay-6-heart", "component": "IconButton", "props": { "variant": "ghost", "size": "sm", "label": "Save this stay" }, "states": ["default", "hover", "active", "focus"], "children": [ { "id": "stay-6-heart-icon", "component": "Icon", "props": { "name": "heart", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] } ] },
                { "id": "stay-6-place", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Gujwa-eup, Jeju-si"] },
                { "id": "stay-6-rating", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["★ 4.87"] },
                { "id": "stay-6-area", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Deokcheon Night Art Stay"] },
                { "id": "stay-6-dates", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Jan 5 - 10"] },
                { "id": "stay-6-price", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["$195 night"] }
              ]
            },
            {
              "id": "stay-7",
              "component": "Card",
              "props": { "variant": "plain", "media": "placeholder", "mediaAction": true, "mediaDots": 5, "headRow": true },
              "states": ["default"],
              "children": [
                { "id": "stay-7-heart", "component": "IconButton", "props": { "variant": "ghost", "size": "sm", "label": "Save this stay" }, "states": ["default", "hover", "active", "focus"], "children": [ { "id": "stay-7-heart-icon", "component": "Icon", "props": { "name": "heart", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] } ] },
                { "id": "stay-7-place", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Aewol-eup, Jeju-si"] },
                { "id": "stay-7-rating", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["★ 4.94"] },
                { "id": "stay-7-area", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Jeju Waterfront & Coastal View"] },
                { "id": "stay-7-dates", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Jan 8 - 13"] },
                { "id": "stay-7-price", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["$168 night"] }
              ]
            },
            {
              "id": "stay-8",
              "component": "Card",
              "props": { "variant": "plain", "media": "placeholder", "mediaAction": true, "mediaDots": 5, "headRow": true },
              "states": ["default"],
              "children": [
                { "id": "stay-8-heart", "component": "IconButton", "props": { "variant": "ghost", "size": "sm", "label": "Save this stay" }, "states": ["default", "hover", "active", "focus"], "children": [ { "id": "stay-8-heart-icon", "component": "Icon", "props": { "name": "heart", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] } ] },
                { "id": "stay-8-place", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Seogwipo-si, Jeju"] },
                { "id": "stay-8-rating", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["★ 4.89"] },
                { "id": "stay-8-area", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Quiet Nature Retreat"] },
                { "id": "stay-8-dates", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Jan 12 - 17"] },
                { "id": "stay-8-price", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["$154 night"] }
              ]
            },
            {
              "id": "stay-9",
              "component": "Card",
              "props": { "variant": "plain", "media": "placeholder", "mediaAction": true, "mediaDots": 5, "headRow": true },
              "states": ["default"],
              "children": [
                { "id": "stay-9-heart", "component": "IconButton", "props": { "variant": "ghost", "size": "sm", "label": "Save this stay" }, "states": ["default", "hover", "active", "focus"], "children": [ { "id": "stay-9-heart-icon", "component": "Icon", "props": { "name": "heart", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] } ] },
                { "id": "stay-9-place", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Gangneung-si, Gangwon"] },
                { "id": "stay-9-rating", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["★ 4.92"] },
                { "id": "stay-9-area", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Gyeongpo Beach & Pine Forest"] },
                { "id": "stay-9-dates", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Jan 15 - 20"] },
                { "id": "stay-9-price", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["$148 night"] }
              ]
            },
            {
              "id": "stay-10",
              "component": "Card",
              "props": { "variant": "plain", "media": "placeholder", "mediaAction": true, "mediaDots": 5, "headRow": true },
              "states": ["default"],
              "children": [
                { "id": "stay-10-heart", "component": "IconButton", "props": { "variant": "ghost", "size": "sm", "label": "Save this stay" }, "states": ["default", "hover", "active", "focus"], "children": [ { "id": "stay-10-heart-icon", "component": "Icon", "props": { "name": "heart", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] } ] },
                { "id": "stay-10-place", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Gyeongju-si, North Gyeongsang"] },
                { "id": "stay-10-rating", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["★ 4.95"] },
                { "id": "stay-10-area", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Hwangnidan-gil Hanok Stay"] },
                { "id": "stay-10-dates", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Jan 18 - 23"] },
                { "id": "stay-10-price", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["$162 night"] }
              ]
            },
            {
              "id": "stay-11",
              "component": "Card",
              "props": { "variant": "plain", "media": "placeholder", "mediaAction": true, "mediaDots": 5, "headRow": true },
              "states": ["default"],
              "children": [
                { "id": "stay-11-heart", "component": "IconButton", "props": { "variant": "ghost", "size": "sm", "label": "Save this stay" }, "states": ["default", "hover", "active", "focus"], "children": [ { "id": "stay-11-heart-icon", "component": "Icon", "props": { "name": "heart", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] } ] },
                { "id": "stay-11-place", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Seoul, South Korea"] },
                { "id": "stay-11-rating", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["★ 4.98"] },
                { "id": "stay-11-area", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["STAY 2572 · Guest favourite"] },
                { "id": "stay-11-dates", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Jan 22 - 24"] },
                { "id": "stay-11-price", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["$216 night"] }
              ]
            },
            {
              "id": "stay-12",
              "component": "Card",
              "props": { "variant": "plain", "media": "placeholder", "mediaAction": true, "mediaDots": 5, "headRow": true },
              "states": ["default"],
              "children": [
                { "id": "stay-12-heart", "component": "IconButton", "props": { "variant": "ghost", "size": "sm", "label": "Save this stay" }, "states": ["default", "hover", "active", "focus"], "children": [ { "id": "stay-12-heart-icon", "component": "Icon", "props": { "name": "heart", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] } ] },
                { "id": "stay-12-place", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Mapo-gu, Seoul"] },
                { "id": "stay-12-rating", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["★ 4.88"] },
                { "id": "stay-12-area", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Hongdae Street & Yeonnam Park"] },
                { "id": "stay-12-dates", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Jan 22 - 27"] },
                { "id": "stay-12-price", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["$118 night"] }
              ]
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            { "id": "inspiration-title", "component": "Text", "props": { "as": "h2", "variant": "title", "tone": "default" }, "states": ["default", "static"], "children": ["Inspiration for future getaways"] },
            {
              "id": "inspiration-tabs",
              "component": "Tabs",
              "props": {
                "variant": "line",
                "size": "md",
                "orientation": "horizontal",
                "defaultTab": "popular",
                "label": "Inspiration categories",
                "items": [
                  { "id": "popular", "label": "Popular", "content": "" },
                  { "id": "arts-culture", "label": "Arts & culture", "content": "" },
                  { "id": "beach", "label": "Beach", "content": "" },
                  { "id": "mountains", "label": "Mountains", "content": "" },
                  { "id": "outdoors", "label": "Outdoors", "content": "" },
                  { "id": "things-to-do", "label": "Things to do", "content": "" },
                  { "id": "travel-tips", "label": "Travel tips & inspiration", "content": "" },
                  { "id": "airbnb-friendly", "label": "Airbnb-friendly apartments", "content": "" }
                ]
              },
              "states": ["default", "hover", "focus"]
            }
          ]
        },
        {
          "id": "inspiration-grid",
          "items": [
            { "id": "place-1-cell", "component": "Card", "props": { "variant": "plain" }, "states": ["default"], "children": [
              { "id": "place-1", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Washington"] },
              { "id": "place-1-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Apartment rentals"] } ] },
            { "id": "place-2-cell", "component": "Card", "props": { "variant": "plain" }, "states": ["default"], "children": [
              { "id": "place-2", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["West Palm Beach"] },
              { "id": "place-2-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Cottage rentals"] } ] },
            { "id": "place-3-cell", "component": "Card", "props": { "variant": "plain" }, "states": ["default"], "children": [
              { "id": "place-3", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Savannah"] },
              { "id": "place-3-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Villa rentals"] } ] },
            { "id": "place-4-cell", "component": "Card", "props": { "variant": "plain" }, "states": ["default"], "children": [
              { "id": "place-4", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Manhattan"] },
              { "id": "place-4-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Vacation rentals"] } ] },
            { "id": "place-5-cell", "component": "Card", "props": { "variant": "plain" }, "states": ["default"], "children": [
              { "id": "place-5", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Kansas City"] },
              { "id": "place-5-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Apartment rentals"] } ] },
            { "id": "place-6-cell", "component": "Card", "props": { "variant": "plain" }, "states": ["default"], "children": [
              { "id": "place-6", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Destin"] },
              { "id": "place-6-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["House rentals"] } ] },
            { "id": "place-7-cell", "component": "Card", "props": { "variant": "plain" }, "states": ["default"], "children": [
              { "id": "place-7", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Amsterdam"] },
              { "id": "place-7-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Cabin rentals"] } ] },
            { "id": "place-8-cell", "component": "Card", "props": { "variant": "plain" }, "states": ["default"], "children": [
              { "id": "place-8", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["St. Petersburg"] },
              { "id": "place-8-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Vacation rentals"] } ] },
            { "id": "place-9-cell", "component": "Card", "props": { "variant": "plain" }, "states": ["default"], "children": [
              { "id": "place-9", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Las Vegas"] },
              { "id": "place-9-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["House rentals"] } ] },
            { "id": "place-10-cell", "component": "Card", "props": { "variant": "plain" }, "states": ["default"], "children": [
              { "id": "place-10", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Cartagena"] },
              { "id": "place-10-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Villa rentals"] } ] },
            { "id": "place-11-cell", "component": "Card", "props": { "variant": "plain" }, "states": ["default"], "children": [
              { "id": "place-11", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Milan"] },
              { "id": "place-11-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Condo rentals"] } ] },
            { "id": "place-12-cell", "component": "Card", "props": { "variant": "plain" }, "states": ["default"], "children": [
              { "id": "place-12", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Pocono Mountains"] },
              { "id": "place-12-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Monthly Rentals"] } ] },
            { "id": "place-13-cell", "component": "Card", "props": { "variant": "plain" }, "states": ["default"], "children": [
              { "id": "place-13", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Sacramento"] },
              { "id": "place-13-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Apartment rentals"] } ] },
            { "id": "place-14-cell", "component": "Card", "props": { "variant": "plain" }, "states": ["default"], "children": [
              { "id": "place-14", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Jersey City"] },
              { "id": "place-14-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["House rentals"] } ] },
            { "id": "place-15-cell", "component": "Card", "props": { "variant": "plain" }, "states": ["default"], "children": [
              { "id": "place-15", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Broken Bow"] },
              { "id": "place-15-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Cottage rentals"] } ] },
            { "id": "place-16-cell", "component": "Card", "props": { "variant": "plain" }, "states": ["default"], "children": [
              { "id": "place-16", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Osaka"] },
              { "id": "place-16-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["House rentals"] } ] },
            { "id": "place-17-cell", "component": "Card", "props": { "variant": "plain" }, "states": ["default"], "children": [
              { "id": "place-17", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Sarasota"] },
              { "id": "place-17-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["House rentals"] } ] },
            { "id": "show-more-cell", "component": "Card", "props": { "variant": "plain" }, "states": ["default"], "children": [
              { "id": "show-more", "component": "Button", "props": { "variant": "tertiary", "size": "m", "hasIcon": false }, "states": ["default", "hover", "active", "focus"], "children": ["Show more"] } ] }
          ]
        },
        {
          "id": "footer",
          "items": [
            { "id": "footer-support-head", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Support"] },
            { "id": "support-1", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Help Center"] },
            { "id": "support-2", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Get help with a safety issue"] },
            { "id": "support-3", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["AirCover"] },
            { "id": "support-4", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Travel insurance"] },
            { "id": "support-5", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Anti-discrimination"] },
            { "id": "support-6", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Disability support"] },
            { "id": "support-7", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Cancellation options"] },
            { "id": "support-8", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Report neighborhood concern"] },
            { "id": "footer-gap-1", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-2", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-3", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-4", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-5", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-hosting-head", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Hosting"] },
            { "id": "hosting-1", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb your home"] },
            { "id": "hosting-2", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb your hotel"] },
            { "id": "hosting-3", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb your experience"] },
            { "id": "hosting-4", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb your service"] },
            { "id": "hosting-5", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["AirCover for Hosts"] },
            { "id": "hosting-6", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Earnings Protection"] },
            { "id": "hosting-7", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Hosting resources"] },
            { "id": "hosting-8", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Community Center"] },
            { "id": "hosting-9", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Hosting responsibly"] },
            { "id": "hosting-10", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb-friendly apartments"] },
            { "id": "hosting-11", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Join a free hosting class"] },
            { "id": "hosting-12", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Find a co-host"] },
            { "id": "hosting-13", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Refer a host"] },
            { "id": "footer-airbnb-head", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb"] },
            { "id": "airbnb-1", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["2026 Summer Release"] },
            { "id": "airbnb-2", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Newsroom"] },
            { "id": "airbnb-3", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Careers"] },
            { "id": "airbnb-4", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Investors"] },
            { "id": "airbnb-5", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Gift cards"] },
            { "id": "airbnb-6", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb.org emergency stays"] },
            { "id": "footer-gap-6", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-7", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-8", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-9", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-10", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-11", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-12", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] }
          ]
        },
        {
          "id": "footer-bottom",
          "items": [
            {
              "id": "privacy-unit",
              "component": "Card",
              "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
              "states": ["default"],
              "children": [
                { "id": "copyright", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices"] },
                { "id": "privacy-choices-icon", "component": "Icon", "props": { "name": "choose", "size": "sm", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
              ]
            },
            {
              "id": "lang-unit",
              "component": "Card",
              "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
              "states": ["default"],
              "children": [
                {
                  "id": "footer-globe",
                  "component": "IconButton",
                  "props": { "variant": "ghost", "size": "sm", "label": "Language and region" },
                  "states": ["default", "hover", "active", "focus"],
                  "children": [
                    { "id": "footer-globe-icon", "component": "Icon", "props": { "name": "globe", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
                  ]
                },
                { "id": "footer-language", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["English (US)"] }
              ]
            },
            { "id": "footer-currency", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["₩ KRW"] },
            { "id": "social-facebook", "component": "Icon", "props": { "name": "facebook", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] },
            { "id": "social-x", "component": "Icon", "props": { "name": "x", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] },
            { "id": "social-instagram", "component": "Icon", "props": { "name": "instagram", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
          ]
        }
      ],
      "layout": {
        "root": { "display": "flex", "flex-direction": "column" },
        "header": { "display": "grid", "grid-template-columns": "1fr auto auto auto", "column-gap": "calc(var(--spacing) * 6)", "align-items": "center", "padding": "0 calc(var(--spacing) * 20)" },
        "hero-photo": { "width": "100%" },
        "hero": { "padding": "0 calc(var(--spacing) * 20)", "margin": "calc(var(--spacing) * -65) 0 0" },
        "hero-tabs": { "display": "flex", "gap": "calc(var(--spacing) * 20)", "padding": "0 calc(var(--spacing) * 20)", "margin": "calc(var(--spacing) * 3) 0 0" },
        "search": { "padding": "0 calc(var(--spacing) * 20)" },
        "reservations": { "display": "grid", "grid-template-columns": "repeat(4, calc(var(--spacing) * 90))", "column-gap": "calc(var(--spacing) * 6)", "overflow": "auto", "padding": "0 calc(var(--spacing) * 20)", "margin": "calc(var(--spacing) * 31) 0 0" },
        "seoul-head": { "padding": "0 calc(var(--spacing) * 20)", "margin": "calc(var(--spacing) * 20) 0 0" },
        "seoul-chips": { "display": "flex", "gap": "calc(var(--spacing) * 5)", "padding": "0 calc(var(--spacing) * 20)", "margin": "calc(var(--spacing) * 7) 0 0" },
        "seoul-grid": { "display": "grid", "grid-template-columns": "repeat(4, 1fr)", "column-gap": "calc(var(--spacing) * 6)", "row-gap": "calc(var(--spacing) * 10)", "padding": "0 calc(var(--spacing) * 20)", "margin": "calc(var(--spacing) * 5) 0 0" },
        "inspiration": { "display": "flex", "flex-direction": "column", "gap": "calc(var(--spacing) * 6)", "padding": "0 calc(var(--spacing) * 12)", "margin": "calc(var(--spacing) * 20) 0 0" },
        "inspiration-grid": { "display": "grid", "grid-template-columns": "repeat(6, 1fr)", "grid-template-rows": "repeat(3, auto)", "column-gap": "calc(var(--spacing) * 2)", "row-gap": "calc(var(--spacing) * 6)", "padding": "0 calc(var(--spacing) * 12)" },
        "footer": { "display": "grid", "grid-template-columns": "repeat(3, 1fr)", "grid-template-rows": "repeat(14, auto)", "grid-auto-flow": "column", "column-gap": "calc(var(--spacing) * 4)", "row-gap": "calc(var(--spacing) * 3)", "padding": "0 calc(var(--spacing) * 12)", "margin": "calc(var(--spacing) * 20) 0 0" },
        "footer-bottom": { "display": "grid", "grid-template-columns": "1fr auto auto auto auto auto", "column-gap": "calc(var(--spacing) * 6)", "align-items": "center", "padding": "0 calc(var(--spacing) * 12)", "margin": "calc(var(--spacing) * 6) 0 0" }
      },
      "media": []
    },
    {
      "name": "Detail",
      "path": "/detail",
      "title": "Detail",
      "evidence": "my-docs/inbox/Detail2.png (student target export, added 2026-12-07; all copy read from it by zoom); my-website/figma/Detail.png + Detail.layers.xml (Figma frame 812:393, saved 2026-12-07); Detail.layers.xml geometry read 2026-12-08 (main section 812:7263 with the 160px inset, left column 812:11134 = 653px, right column 812:7431 = 466.66px holding the 373px card 812:7432 at x=93.33, laurels 812:11148 = 20.25px and 812:11151 = 23.64px, award divider 812:11167 = 0.69x40 with 24px each side, hairlines 812:11224 and 812:11239 = 653x1, translation band 812:11225 = 653x82, Show more 812:11236 = 132x48 with 26px side padding, sleep list 812:11248/812:11255 = 318.66px cards with a 16px gap); student chat decisions 2026-12-07 (route /detail, header pill, side-by-side columns, Korean words, descriptive alts); student chat decisions 2026-12-08 (footer-bottom cluster Q-59, and the Detail compare fixes Q-60..Q-66)",
      "responsive": "Computer only at 1440px (my documents). No other breakpoint is planned; media list is empty.",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "logo-link",
              "component": "Link",
              "props": { "href": "/" },
              "states": ["default"],
              "children": [
                { "id": "logo", "image": "airbnb-logo", "alt": "Airbnb" }
              ]
            },
            {
              "id": "header-pill",
              "component": "Card",
              "props": { "variant": "surface", "layout": "row", "bodyDirection": "row" },
              "states": ["default"],
              "children": [
                { "id": "pill-anywhere", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Anywhere"] },
                { "id": "pill-anyweek", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Any week"] },
                { "id": "pill-guests", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Add guests"] },
                {
                  "id": "pill-search",
                  "component": "IconButton",
                  "props": { "variant": "primary", "size": "md", "label": "Search" },
                  "states": ["default", "hover", "active", "focus"],
                  "children": [
                    { "id": "pill-search-icon", "component": "Icon", "props": { "name": "typesearch", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
                  ]
                }
              ]
            },
            {
              "id": "header-right",
              "component": "Card",
              "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
              "states": ["default"],
              "children": [
                { "id": "become-a-host", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Become a Host"] },
                {
                  "id": "globe-button",
                  "component": "IconButton",
                  "props": { "variant": "ghost", "size": "md", "label": "Language and region" },
                  "states": ["default", "hover", "active", "focus"],
                  "children": [
                    { "id": "globe-icon", "component": "Icon", "props": { "name": "globe", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
                  ]
                },
                {
                  "id": "menu-button",
                  "component": "IconButton",
                  "props": { "variant": "ghost", "size": "md", "label": "Main menu" },
                  "states": ["default", "hover", "active", "focus"],
                  "children": [
                    { "id": "menu-icon", "component": "Icon", "props": { "name": "typemenu", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] },
                    { "id": "profile-icon", "component": "Icon", "props": { "name": "typeprofile", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "title-row",
          "items": [
            { "id": "listing-title", "component": "Text", "props": { "as": "h1", "variant": "title", "tone": "default" }, "states": ["default", "static"], "children": ["H HOSTEL Itaewon"] },
            {
              "id": "title-actions",
              "component": "Card",
              "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
              "states": ["default"],
              "children": [
                { "id": "share-button", "component": "Button", "props": { "variant": "tertiary", "size": "m", "hasIcon": false }, "states": ["default", "hover", "active", "focus"], "children": ["공유하기"] },
                { "id": "save-button", "component": "Button", "props": { "variant": "tertiary", "size": "m", "hasIcon": false }, "states": ["default", "hover", "active", "focus"], "children": [ { "id": "save-icon", "component": "Icon", "props": { "name": "heart", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }, "저장" ] }
              ]
            }
          ]
        },
        {
          "id": "photos",
          "items": [
            { "id": "photo-hero", "image": "listing-hero", "alt": "Bedroom with a queen bed and a green chair" },
            { "id": "photo-2", "image": "listing-photo-2", "alt": "Bathroom with white tiles and a glass shower" },
            { "id": "photo-3", "image": "listing-photo-4", "alt": "Rooftop terrace with tables and a sea view" },
            { "id": "photo-4", "image": "listing-photo-3", "alt": "Kitchen with wooden cabinets and a stove" },
            { "id": "photo-5", "image": "listing-photo-5", "alt": "White building entrance with parking spaces" }
          ]
        },
        {
          "id": "photos-action",
          "items": [
            { "id": "show-all-photos", "component": "Button", "props": { "variant": "secondary", "size": "m", "hasIcon": false }, "states": ["default", "hover", "active", "focus"], "children": ["사진 모두 보기"] }
          ]
        },
        {
          "id": "detail-columns",
          "items": [
            {
              "id": "detail-left",
              "component": "Card",
              "props": { "variant": "plain" },
              "states": ["default"],
              "children": [
                { "id": "hosted-title", "component": "Text", "props": { "as": "h2", "variant": "title", "tone": "default" }, "states": ["default", "static"], "children": ["Hosted in Yongsan-gu, Seoul, South Korea"] },
                { "id": "guests-line", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["4 guests · 2 bedrooms · 2 beds · 2 bathrooms"] },
                {
                  "id": "award",
                  "component": "Card",
                  "props": { "variant": "surface", "layout": "row", "bodyDirection": "row" },
                  "states": ["default"],
                  "children": [
                    {
                      "id": "award-left",
                      "component": "Card",
                      "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
                      "states": ["default"],
                      "children": [
                        { "id": "laurel-right", "image": "laurel-right", "alt": "" },
                        { "id": "award-title", "component": "Text", "props": { "as": "span", "variant": "title", "tone": "default" }, "states": ["default", "static"], "children": ["Guest favourite"] },
                        { "id": "laurel-left", "image": "laurel-left", "alt": "" }
                      ]
                    },
                    { "id": "award-sub", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["One of the most loved homes on Airbnb, according to guests"] },
                    {
                      "id": "award-right",
                      "component": "Card",
                      "props": { "variant": "plain", "layout": "row", "bodyDirection": "row", "divided": true },
                      "states": ["default"],
                      "children": [
                        {
                          "id": "award-score",
                          "component": "Card",
                          "props": { "variant": "plain" },
                          "states": ["default"],
                          "children": [
                            { "id": "award-rating", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["4.98"] },
                            { "id": "award-stars", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["★★★★★"] }
                          ]
                        },
                        {
                          "id": "award-counts",
                          "component": "Card",
                          "props": { "variant": "plain" },
                          "states": ["default"],
                          "children": [
                            { "id": "award-count", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["487"] },
                            { "id": "award-reviews", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Reviews"] }
                          ]
                        }
                      ]
                    }
                  ]
                },
                {
                  "id": "feature-1",
                  "component": "Card",
                  "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
                  "states": ["default"],
                  "children": [
                    { "id": "feature-1-icon", "image": "feature-top", "alt": "" },
                    {
                      "id": "feature-1-body",
                      "component": "Card",
                      "props": { "variant": "plain" },
                      "states": ["default"],
                      "children": [
                        { "id": "feature-1-title", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Top 10% of homes"] },
                        { "id": "feature-1-desc", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["This home is highly ranked based on ratings, reviews and reliability."] }
                      ]
                    }
                  ]
                },
                {
                  "id": "feature-2",
                  "component": "Card",
                  "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
                  "states": ["default"],
                  "children": [
                    { "id": "feature-2-icon", "image": "feature-beach", "alt": "" },
                    {
                      "id": "feature-2-body",
                      "component": "Card",
                      "props": { "variant": "plain" },
                      "states": ["default"],
                      "children": [
                        { "id": "feature-2-title", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Near Anmok Beach"] },
                        { "id": "feature-2-desc", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing."] }
                      ]
                    }
                  ]
                },
                {
                  "id": "feature-3",
                  "component": "Card",
                  "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
                  "states": ["default"],
                  "children": [
                    { "id": "feature-3-icon", "image": "details-kitchen", "alt": "" },
                    {
                      "id": "feature-3-body",
                      "component": "Card",
                      "props": { "variant": "plain" },
                      "states": ["default"],
                      "children": [
                        { "id": "feature-3-title", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Roomy home with a full kitchen"] },
                        { "id": "feature-3-desc", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["A roomy private home with a full kitchen gives your group space to cook and settle in."] }
                      ]
                    }
                  ]
                },
                {
                  "id": "feature-4",
                  "component": "Card",
                  "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
                  "states": ["default"],
                  "children": [
                    { "id": "feature-4-icon", "image": "details-cleanliness", "alt": "" },
                    {
                      "id": "feature-4-body",
                      "component": "Card",
                      "props": { "variant": "plain" },
                      "states": ["default"],
                      "children": [
                        { "id": "feature-4-title", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Guests praise the cleanliness"] },
                        { "id": "feature-4-desc", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home."] }
                      ]
                    }
                  ]
                },
                {
                  "id": "feature-5",
                  "component": "Card",
                  "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
                  "states": ["default"],
                  "children": [
                    { "id": "feature-5-icon", "image": "feature-host", "alt": "" },
                    {
                      "id": "feature-5-body",
                      "component": "Card",
                      "props": { "variant": "plain" },
                      "states": ["default"],
                      "children": [
                        { "id": "feature-5-title", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Hosted by 준구"] },
                        { "id": "feature-5-desc", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Superhost · 6 years hosting"] }
                      ]
                    }
                  ]
                },
                { "id": "info-line", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Learn more about summaries"] },
                {
                  "id": "translation",
                  "component": "Card",
                  "props": { "variant": "muted", "layout": "row", "bodyDirection": "row" },
                  "states": ["default"],
                  "children": [
                    { "id": "translation-text", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Some info has been automatically translated."] },
                    { "id": "translation-link", "component": "Button", "props": { "variant": "tertiary", "size": "m", "hasIcon": false }, "states": ["default", "hover", "active", "focus"], "children": ["Show original"] }
                  ]
                },
                { "id": "desc-1", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Inbyulgram | @stay_2572"] },
                { "id": "desc-2", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["This is' stay 2572 ', located on the way to Anmok Coffee Street."] },
                { "id": "desc-3", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["We will try to provide a complete 'rest' for our guests."] },
                { "id": "desc-4", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Stay 2572 provides a 40-pyeong space used by the host as a private house."] },
                { "id": "desc-5", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["(This is for 4 people)"] },
                {
                  "id": "show-more-wrap",
                  "component": "Card",
                  "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
                  "states": ["default"],
                  "children": [
                    { "id": "show-more", "component": "Button", "props": { "variant": "muted", "size": "xl", "hasIcon": false }, "states": ["default", "hover", "active", "focus"], "children": ["Show more"] }
                  ]
                }
              ]
            },
            {
              "id": "booking-wrap",
              "component": "Card",
              "props": { "variant": "plain" },
              "states": ["default"],
              "children": [
                {
                  "id": "booking-card",
                  "component": "Card",
                  "props": { "variant": "surface" },
                  "states": ["default"],
                  "children": [
                {
                  "id": "price-row",
                  "component": "Card",
                  "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
                  "states": ["default"],
                  "children": [
                    { "id": "price-was", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["$200"] },
                    { "id": "price-now", "component": "Text", "props": { "as": "span", "variant": "title", "tone": "default" }, "states": ["default", "static"], "children": ["$140"] },
                    { "id": "price-night", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["night"] }
                  ]
                },
                { "id": "booking-rating", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["★ 4.98 · 487 reviews"] },
                {
                  "id": "dates-box",
                  "component": "Card",
                  "props": { "variant": "surface" },
                  "states": ["default"],
                  "children": [
                    {
                      "id": "dates-grid",
                      "component": "Card",
                      "props": { "variant": "plain", "headRow": true },
                      "states": ["default"],
                      "children": [
                        {
                          "id": "checkin-cell",
                          "component": "Card",
                          "props": { "variant": "plain" },
                          "states": ["default"],
                          "children": [
                            { "id": "checkin-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["CHECK-IN"] },
                            { "id": "checkin-value", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["20/1/2027"] }
                          ]
                        },
                        {
                          "id": "checkout-cell",
                          "component": "Card",
                          "props": { "variant": "plain" },
                          "states": ["default"],
                          "children": [
                            { "id": "checkout-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["CHECKOUT"] },
                            { "id": "checkout-value", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["25/1/2027"] }
                          ]
                        },
                        {
                          "id": "guests-cell",
                          "component": "Card",
                          "props": { "variant": "plain" },
                          "states": ["default"],
                          "children": [
                            { "id": "guests-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["GUESTS"] },
                            { "id": "guests-value", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["1 guest"] }
                          ]
                        }
                      ]
                    }
                  ]
                },
                { "id": "reserve-button", "component": "Link", "props": { "variant": "default", "size": "md", "href": "/booking" }, "states": ["default", "hover", "active", "focus"], "children": ["Reserve"] },
                { "id": "not-charged", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["You won't be charged yet"] },
                {
                  "id": "price-1",
                  "component": "Card",
                  "props": { "variant": "plain", "headRow": true },
                  "states": ["default"],
                  "children": [
                    { "id": "price-1-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["200 x 5 nights"] },
                    { "id": "price-1-value", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["$1,000"] }
                  ]
                },
                {
                  "id": "price-2",
                  "component": "Card",
                  "props": { "variant": "plain", "headRow": true },
                  "states": ["default"],
                  "children": [
                    { "id": "price-2-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Long stay discount"] },
                    { "id": "price-2-value", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["-$300"] }
                  ]
                },
                {
                  "id": "price-3",
                  "component": "Card",
                  "props": { "variant": "plain", "headRow": true },
                  "states": ["default"],
                  "children": [
                    { "id": "price-3-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Cleaning fee"] },
                    { "id": "price-3-value", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["$200"] }
                  ]
                },
                {
                  "id": "price-4",
                  "component": "Card",
                  "props": { "variant": "plain", "headRow": true },
                  "states": ["default"],
                  "children": [
                    { "id": "price-4-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Service fee"] },
                    { "id": "price-4-value", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["$0"] }
                  ]
                },
                {
                  "id": "total-row",
                  "component": "Card",
                  "props": { "variant": "plain", "headRow": true },
                  "states": ["default"],
                  "children": [
                    { "id": "total-label", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Total before taxes"] },
                    { "id": "total-value", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["$900"] }
                  ]
                }
                  ]
                },
                { "id": "report-button", "component": "Button", "props": { "variant": "tertiary", "size": "m", "hasIcon": false }, "states": ["default", "hover", "active", "focus"], "children": ["허위 신고하기"] }
              ]
            }
          ]
        },
        {
          "id": "sleep-head",
          "items": [
            { "id": "sleep-title", "component": "Text", "props": { "as": "h2", "variant": "title", "tone": "default" }, "states": ["default", "static"], "children": ["Where you'll sleep"] }
          ]
        },
        {
          "id": "sleep-grid",
          "items": [
            {
              "id": "sleep-1",
              "component": "Card",
              "props": { "variant": "plain" },
              "states": ["default"],
              "children": [
                { "id": "sleep-1-photo", "image": "bedroom-1", "alt": "Bedroom 1 with a queen bed and a clothes rail" },
                { "id": "sleep-1-name", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Bedroom 1"] },
                { "id": "sleep-1-bed", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["1 queen bed"] }
              ]
            },
            {
              "id": "sleep-2",
              "component": "Card",
              "props": { "variant": "plain" },
              "states": ["default"],
              "children": [
                { "id": "sleep-2-photo", "image": "bedroom-2", "alt": "Bedroom 2 with a queen bed and an open wardrobe" },
                { "id": "sleep-2-name", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Bedroom 2"] },
                { "id": "sleep-2-bed", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["1 queen bed"] }
              ]
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            { "id": "inspiration-title", "component": "Text", "props": { "as": "h2", "variant": "title", "tone": "default" }, "states": ["default", "static"], "children": ["Inspiration for future getaways"] },
            {
              "id": "inspiration-tabs",
              "component": "Tabs",
              "props": {
                "variant": "line",
                "size": "md",
                "orientation": "horizontal",
                "defaultTab": "popular",
                "label": "Inspiration categories",
                "items": [
                  { "id": "popular", "label": "Popular", "content": "" },
                  { "id": "arts-culture", "label": "Arts & culture", "content": "" },
                  { "id": "beach", "label": "Beach", "content": "" },
                  { "id": "mountains", "label": "Mountains", "content": "" },
                  { "id": "outdoors", "label": "Outdoors", "content": "" },
                  { "id": "things-to-do", "label": "Things to do", "content": "" },
                  { "id": "travel-tips", "label": "Travel tips & inspiration", "content": "" },
                  { "id": "airbnb-friendly", "label": "Airbnb-friendly apartments", "content": "" }
                ]
              },
              "states": ["default", "hover", "focus"]
            }
          ]
        },
        {
          "id": "inspiration-grid",
          "items": [
            { "id": "place-1", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Washington"] },
            { "id": "place-1-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Apartment rentals"] },
            { "id": "place-2", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["West Palm Beach"] },
            { "id": "place-2-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Cottage rentals"] },
            { "id": "place-3", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Savannah"] },
            { "id": "place-3-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Villa rentals"] },
            { "id": "place-4", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Manhattan"] },
            { "id": "place-4-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Vacation rentals"] },
            { "id": "place-5", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Kansas City"] },
            { "id": "place-5-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Apartment rentals"] },
            { "id": "place-6", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Destin"] },
            { "id": "place-6-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["House rentals"] },
            { "id": "place-7", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Amsterdam"] },
            { "id": "place-7-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Cabin rentals"] },
            { "id": "place-8", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["St. Petersburg"] },
            { "id": "place-8-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Vacation rentals"] },
            { "id": "place-9", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Las Vegas"] },
            { "id": "place-9-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["House rentals"] },
            { "id": "place-10", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Cartagena"] },
            { "id": "place-10-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Villa rentals"] },
            { "id": "place-11", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Milan"] },
            { "id": "place-11-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Condo rentals"] },
            { "id": "place-12", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Pocono Mountains"] },
            { "id": "place-12-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Monthly Rentals"] },
            { "id": "place-13", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Sacramento"] },
            { "id": "place-13-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Apartment rentals"] },
            { "id": "place-14", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Jersey City"] },
            { "id": "place-14-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["House rentals"] },
            { "id": "place-15", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Broken Bow"] },
            { "id": "place-15-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Cottage rentals"] },
            { "id": "place-16", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Osaka"] },
            { "id": "place-16-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["House rentals"] },
            { "id": "place-17", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Sarasota"] },
            { "id": "place-17-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["House rentals"] },
            { "id": "place-18-spacer", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "show-more-grid", "component": "Button", "props": { "variant": "tertiary", "size": "m", "hasIcon": false }, "states": ["default", "hover", "active", "focus"], "children": ["Show more"] }
          ]
        },
        {
          "id": "footer",
          "items": [
            { "id": "footer-support-head", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Support"] },
            { "id": "support-1", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Help Center"] },
            { "id": "support-2", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Get help with a safety issue"] },
            { "id": "support-3", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["AirCover"] },
            { "id": "support-4", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Travel insurance"] },
            { "id": "support-5", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Anti-discrimination"] },
            { "id": "support-6", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Disability support"] },
            { "id": "support-7", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Cancellation options"] },
            { "id": "support-8", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Report neighborhood concern"] },
            { "id": "footer-gap-1", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-2", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-3", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-4", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-5", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-hosting-head", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Hosting"] },
            { "id": "hosting-1", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb your home"] },
            { "id": "hosting-2", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb your hotel"] },
            { "id": "hosting-3", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb your experience"] },
            { "id": "hosting-4", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb your service"] },
            { "id": "hosting-5", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["AirCover for Hosts"] },
            { "id": "hosting-6", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Earnings Protection"] },
            { "id": "hosting-7", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Hosting resources"] },
            { "id": "hosting-8", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Community Center"] },
            { "id": "hosting-9", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Hosting responsibly"] },
            { "id": "hosting-10", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb-friendly apartments"] },
            { "id": "hosting-11", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Join a free hosting class"] },
            { "id": "hosting-12", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Find a co-host"] },
            { "id": "hosting-13", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Refer a host"] },
            { "id": "footer-airbnb-head", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb"] },
            { "id": "airbnb-1", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["2026 Summer Release"] },
            { "id": "airbnb-2", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Newsroom"] },
            { "id": "airbnb-3", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Careers"] },
            { "id": "airbnb-4", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Investors"] },
            { "id": "airbnb-5", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Gift cards"] },
            { "id": "airbnb-6", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb.org emergency stays"] },
            { "id": "footer-gap-6", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-7", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-8", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-9", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-10", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-11", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-12", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] }
          ]
        },
        {
          "id": "footer-bottom",
          "items": [
            {
              "id": "privacy-unit",
              "component": "Card",
              "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
              "states": ["default"],
              "children": [
                { "id": "copyright", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices"] },
                { "id": "privacy-choices-icon", "component": "Icon", "props": { "name": "choose", "size": "sm", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
              ]
            },
            {
              "id": "lang-unit",
              "component": "Card",
              "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
              "states": ["default"],
              "children": [
                {
                  "id": "footer-globe",
                  "component": "IconButton",
                  "props": { "variant": "ghost", "size": "sm", "label": "Language and region" },
                  "states": ["default", "hover", "active", "focus"],
                  "children": [
                    { "id": "footer-globe-icon", "component": "Icon", "props": { "name": "globe", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
                  ]
                },
                { "id": "footer-language", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["English (US)"] }
              ]
            },
            { "id": "footer-currency", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["₩ KRW"] },
            { "id": "social-facebook", "component": "Icon", "props": { "name": "facebook", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] },
            { "id": "social-x", "component": "Icon", "props": { "name": "x", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] },
            { "id": "social-instagram", "component": "Icon", "props": { "name": "instagram", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
          ]
        }
      ],
      "layout": {
        "root": { "display": "flex", "flex-direction": "column" },
        "header": { "display": "flex", "align-items": "center", "justify-content": "space-between", "padding": "0 calc(var(--spacing) * 20)" },
        "title-row": { "display": "flex", "align-items": "center", "justify-content": "space-between", "padding": "0 calc(var(--spacing) * 20)", "margin": "calc(var(--spacing) * 6) 0 0" },
        "photos": { "display": "grid", "grid-template-columns": "repeat(4, 1fr)", "grid-template-rows": "repeat(2, calc(var(--spacing) * 71))", "column-gap": "calc(var(--spacing) * 2)", "row-gap": "calc(var(--spacing) * 2)", "padding": "0 calc(var(--spacing) * 20)", "margin": "calc(var(--spacing) * 6) 0 0" },
        "photo-hero": { "grid-column": "1 / 3", "grid-row": "1 / 3", "width": "100%", "height": "100%" },
        "photo-2": { "grid-column": "3 / 4", "grid-row": "1 / 2", "width": "100%", "height": "100%" },
        "photo-3": { "grid-column": "4 / 5", "grid-row": "1 / 2", "width": "100%", "height": "100%" },
        "photo-4": { "grid-column": "3 / 4", "grid-row": "2 / 3", "width": "100%", "height": "100%" },
        "photo-5": { "grid-column": "4 / 5", "grid-row": "2 / 3", "width": "100%", "height": "100%" },
        "photos-action": { "display": "flex", "justify-content": "flex-end", "padding": "0 calc(var(--spacing) * 20)", "margin": "calc(var(--spacing) * -16) 0 0" },
        "detail-columns": { "display": "grid", "grid-template-columns": "calc(var(--spacing) * 163.25) calc(var(--spacing) * 93.25)", "justify-content": "space-between", "padding": "0 calc(var(--spacing) * 40)", "margin": "calc(var(--spacing) * 10) 0 0" },
        "sleep-head": { "max-width": "calc(var(--spacing) * 163.25)", "margin-inline": "calc(var(--spacing) * 40)", "margin-block": "calc(var(--spacing) * 10) 0", "padding-block": "calc(var(--spacing) * 12) 0" },
        "sleep-grid": { "display": "grid", "grid-template-columns": "repeat(2, calc(var(--spacing) * 79.66))", "column-gap": "calc(var(--spacing) * 4)", "max-width": "calc(var(--spacing) * 163.25)", "margin-inline": "calc(var(--spacing) * 40)", "margin-block": "calc(var(--spacing) * 6) 0" },
        "sleep-1-photo": { "width": "100%", "height": "calc(var(--spacing) * 53)" },
        "sleep-2-photo": { "width": "100%", "height": "calc(var(--spacing) * 53)" },
        "inspiration": { "display": "flex", "flex-direction": "column", "gap": "calc(var(--spacing) * 6)", "padding": "0 calc(var(--spacing) * 12)", "margin": "calc(var(--spacing) * 20) 0 0" },
        "inspiration-grid": { "display": "grid", "grid-template-columns": "repeat(6, 1fr)", "grid-template-rows": "repeat(6, auto)", "grid-auto-flow": "column", "column-gap": "calc(var(--spacing) * 6)", "row-gap": "calc(var(--spacing) * 3)", "padding": "0 calc(var(--spacing) * 12)" },
        "footer": { "display": "grid", "grid-template-columns": "repeat(3, 1fr)", "grid-template-rows": "repeat(14, auto)", "grid-auto-flow": "column", "column-gap": "calc(var(--spacing) * 4)", "row-gap": "calc(var(--spacing) * 3)", "padding": "0 calc(var(--spacing) * 12)", "margin": "calc(var(--spacing) * 20) 0 0" },
        "footer-bottom": { "display": "grid", "grid-template-columns": "1fr auto auto auto auto auto", "column-gap": "calc(var(--spacing) * 6)", "align-items": "center", "padding": "0 calc(var(--spacing) * 12)", "margin": "calc(var(--spacing) * 6) 0 0" }
      },
      "media": []
    },
    {
      "name": "Booking",
      "path": "/booking",
      "title": "Booking",
      "evidence": "my-docs/inbox/Booking2.png (student target, added 2026-12-07); my-website/figma/Booking.png + Booking.layers.xml (Figma screen, structure only); Figma nodes 812:1056 and 812:12363 (pnpm ds:figma 2026-12-08); my-docs/specs/plan.md + spec.md (tidied 2026-12-07); student chat decisions 2026-12-07/12-08 (Q-36..Q-49, Q-58)",
      "responsive": "Computer only at 1440px (my documents). No other breakpoint is planned; media list is empty.",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "logo-link",
              "component": "Link",
              "props": { "href": "/" },
              "states": ["default"],
              "children": [
                { "id": "logo", "image": "airbnb-logo", "alt": "Airbnb" }
              ]
            },
            {
              "id": "header-cluster",
              "component": "Card",
              "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
              "states": ["default"],
              "children": [
                { "id": "become-a-host", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Become a Host"] },
                {
                  "id": "globe-button",
                  "component": "IconButton",
                  "props": { "variant": "ghost", "size": "md", "label": "Language and region" },
                  "states": ["default", "hover", "active", "focus"],
                  "children": [
                    { "id": "globe-icon", "component": "Icon", "props": { "name": "globe", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
                  ]
                },
                {
                  "id": "menu-button",
                  "component": "IconButton",
                  "props": { "variant": "ghost", "size": "md", "label": "Main menu" },
                  "states": ["default", "hover", "active", "focus"],
                  "children": [
                    { "id": "menu-icon", "component": "Icon", "props": { "name": "typemenu", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] },
                    { "id": "profile-icon", "component": "Icon", "props": { "name": "typeprofile", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "title-row",
          "items": [
            {
              "id": "back-link",
              "component": "Link",
              "props": { "variant": "circle", "size": "md", "href": "/detail" },
              "states": ["default", "hover", "active", "focus"],
              "children": [
                { "id": "back-link-icon", "component": "Icon", "props": { "name": "back-arrow", "size": "lg", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
              ]
            },
            { "id": "page-title", "component": "Text", "props": { "as": "h1", "variant": "title", "tone": "default" }, "states": ["default", "static"], "children": ["Confirm and pay"] }
          ]
        },
        {
          "id": "checkout",
          "items": [
            {
              "id": "summary-wrap",
              "component": "Card",
              "props": { "variant": "plain" },
              "states": ["default"],
              "children": [
                {
                  "id": "summary-card",
                  "component": "Card",
                  "props": { "variant": "surface", "divided": true },
                  "states": ["default"],
                  "children": [
                    {
                      "id": "info-wrap",
                      "component": "Card",
                      "props": { "variant": "plain" },
                      "states": ["default"],
                      "children": [
                        {
                          "id": "summary-head",
                          "component": "Card",
                          "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
                          "states": ["default"],
                          "children": [
                            { "id": "summary-photo", "image": "stay-2572", "alt": "The white bedroom of STAY 2572 with a bed and a window" },
                            {
                              "id": "summary-id",
                              "component": "Card",
                              "props": { "variant": "plain" },
                              "states": ["default"],
                              "children": [
                                { "id": "summary-name", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["STAY 2572"] },
                                {
                                  "id": "summary-rating",
                                  "component": "Card",
                                  "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
                                  "states": ["default"],
                                  "children": [
                                    { "id": "summary-star", "component": "Icon", "props": { "name": "star", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] },
                                    { "id": "summary-rating-text", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["4.98 (487)"] }
                                  ]
                                },
                                {
                                  "id": "summary-badge",
                                  "component": "Card",
                                  "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
                                  "states": ["default"],
                                  "children": [
                                    { "id": "summary-medal", "component": "Icon", "props": { "name": "guest-favourite", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] },
                                    { "id": "summary-badge-text", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Guest favourite"] }
                                  ]
                                }
                              ]
                            }
                          ]
                        },
                        { "id": "cancel-title", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Free cancellation"] },
                        { "id": "cancel-text", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Cancel before 21 January for a full refund."] },
                        { "id": "cancel-policy", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary", "underline": true }, "states": ["default", "static"], "children": ["Full policy"] }
                      ]
                    },
                    {
                      "id": "dates-row",
                      "component": "Card",
                      "props": { "variant": "plain", "headRow": true },
                      "states": ["default"],
                      "children": [
                        { "id": "dates-label", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Dates"] },
                        { "id": "dates-change", "component": "Button", "props": { "variant": "secondary", "size": "s", "hasIcon": false }, "states": ["default", "hover", "active", "focus"], "children": ["Change"] },
                        { "id": "dates-value", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["22–24 Jan 2027"] }
                      ]
                    },
                    {
                      "id": "guests-row",
                      "component": "Card",
                      "props": { "variant": "plain", "headRow": true },
                      "states": ["default"],
                      "children": [
                        { "id": "guests-label", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Guests"] },
                        { "id": "guests-change", "component": "Button", "props": { "variant": "secondary", "size": "s", "hasIcon": false }, "states": ["default", "hover", "active", "focus"], "children": ["Change"] },
                        { "id": "guests-value", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["1 adult"] }
                      ]
                    },
                    {
                      "id": "price-wrap",
                      "component": "Card",
                      "props": { "variant": "plain" },
                      "states": ["default"],
                      "children": [
                        { "id": "price-head", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Price details"] },
                        {
                          "id": "price-row",
                          "component": "Card",
                          "props": { "variant": "plain", "headRow": true },
                          "states": ["default"],
                          "children": [
                            { "id": "price-nights", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["2 nights x £170.46"] },
                            { "id": "price-value", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["£340.91"] }
                          ]
                        }
                      ]
                    },
                    {
                      "id": "total-wrap",
                      "component": "Card",
                      "props": { "variant": "plain" },
                      "states": ["default"],
                      "children": [
                        {
                          "id": "total-row",
                          "component": "Card",
                          "props": { "variant": "plain", "headRow": true },
                          "states": ["default"],
                          "children": [
                            {
                              "id": "total-labels",
                              "component": "Card",
                              "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
                              "states": ["default"],
                              "children": [
                                { "id": "total-label", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["Total"] },
                                { "id": "total-currency", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary", "underline": true }, "states": ["default", "static"], "children": ["GBP"] }
                              ]
                            },
                            { "id": "total-value", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["£340.91"] }
                          ]
                        },
                        { "id": "breakdown-text", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary", "underline": true }, "states": ["default", "static"], "children": ["Price breakdown"] }
                      ]
                    }
                  ]
                },
                {
                  "id": "rare-banner",
                  "component": "Card",
                  "props": { "variant": "highlight", "layout": "row", "bodyDirection": "row" },
                  "states": ["default"],
                  "children": [
                    { "id": "rare-text", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Rare find! This place is usually booked"] },
                    { "id": "rare-heart", "component": "Icon", "props": { "name": "heart-filled", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
                  ]
                }
              ]
            },
            {
              "id": "steps-wrap",
              "component": "Card",
              "props": { "variant": "plain" },
              "states": ["default"],
              "children": [
                {
                  "id": "step-1",
                  "component": "Card",
                  "props": { "variant": "surface", "divided": true },
                  "states": ["default"],
                  "children": [
                    {
                      "id": "step-head",
                      "component": "Card",
                      "props": { "variant": "plain" },
                      "states": ["default"],
                      "children": [
                        { "id": "step-1-title", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["1. Choose when to pay"] },
                        {
                          "id": "pay-1",
                          "component": "Card",
                          "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
                          "states": ["default"],
                          "children": [
                            { "id": "pay-1-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Pay £340.91 now"] },
                            { "id": "pay-1-icon", "component": "Icon", "props": { "name": "radio-on", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
                          ]
                        }
                      ]
                    },
                    {
                      "id": "pay-2",
                      "component": "Card",
                      "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
                      "states": ["default"],
                      "children": [
                        {
                          "id": "pay-2-body",
                          "component": "Card",
                          "props": { "variant": "plain" },
                          "states": ["default"],
                          "children": [
                            { "id": "pay-2-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Pay £0 now"] },
                            { "id": "pay-2-note", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["£340.91 charged on 13 Jan 2027. No extra fees."] },
                            { "id": "pay-2-more", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary", "underline": true }, "states": ["default", "static"], "children": ["More info"] }
                          ]
                        },
                        { "id": "pay-2-icon", "component": "Icon", "props": { "name": "radio-off", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
                      ]
                    },
                    {
                      "id": "pay-3",
                      "component": "Card",
                      "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
                      "states": ["default"],
                      "children": [
                        {
                          "id": "pay-3-body",
                          "component": "Card",
                          "props": { "variant": "plain" },
                          "states": ["default"],
                          "children": [
                            { "id": "pay-3-label", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Pay in 3 payments with Klarna"] },
                            { "id": "pay-3-note", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["3 payments of £113.63 each (0% APR). 18+, T&C apply. Credit subject to status."] },
                            { "id": "pay-3-more", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary", "underline": true }, "states": ["default", "static"], "children": ["More info"] }
                          ]
                        },
                        { "id": "pay-3-icon", "component": "Icon", "props": { "name": "radio-off", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
                      ]
                    },
                    {
                      "id": "next-row",
                      "component": "Card",
                      "props": { "variant": "plain", "headRow": true },
                      "states": ["default"],
                      "children": [
                        { "id": "next-spacer", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
                        { "id": "next-button", "component": "Button", "props": { "variant": "inverse", "size": "xl", "hasIcon": false }, "states": ["default", "hover", "active", "focus"], "children": ["Next"] }
                      ]
                    }
                  ]
                },
                {
                  "id": "step-2",
                  "component": "Card",
                  "props": { "variant": "surface" },
                  "states": ["default"],
                  "children": [
                    { "id": "step-2-title", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["2. Add a payment method"] }
                  ]
                },
                {
                  "id": "step-3",
                  "component": "Card",
                  "props": { "variant": "surface" },
                  "states": ["default"],
                  "children": [
                    { "id": "step-3-title", "component": "Text", "props": { "as": "span", "variant": "body", "tone": "default" }, "states": ["default", "static"], "children": ["3. Review your reservation"] }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            { "id": "inspiration-title", "component": "Text", "props": { "as": "h2", "variant": "title", "tone": "default" }, "states": ["default", "static"], "children": ["Inspiration for future getaways"] },
            {
              "id": "inspiration-tabs",
              "component": "Tabs",
              "props": {
                "variant": "line",
                "size": "md",
                "orientation": "horizontal",
                "defaultTab": "popular",
                "label": "Inspiration categories",
                "items": [
                  { "id": "popular", "label": "Popular", "content": "" },
                  { "id": "arts-culture", "label": "Arts & culture", "content": "" },
                  { "id": "beach", "label": "Beach", "content": "" },
                  { "id": "mountains", "label": "Mountains", "content": "" },
                  { "id": "outdoors", "label": "Outdoors", "content": "" },
                  { "id": "things-to-do", "label": "Things to do", "content": "" },
                  { "id": "travel-tips", "label": "Travel tips & inspiration", "content": "" },
                  { "id": "airbnb-friendly", "label": "Airbnb-friendly apartments", "content": "" }
                ]
              },
              "states": ["default", "hover", "focus"]
            }
          ]
        },
        {
          "id": "inspiration-grid",
          "items": [
            { "id": "place-1", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Washington"] },
            { "id": "place-1-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Apartment rentals"] },
            { "id": "place-2", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["West Palm Beach"] },
            { "id": "place-2-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Cottage rentals"] },
            { "id": "place-3", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Savannah"] },
            { "id": "place-3-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Villa rentals"] },
            { "id": "place-4", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Manhattan"] },
            { "id": "place-4-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Vacation rentals"] },
            { "id": "place-5", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Kansas City"] },
            { "id": "place-5-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Apartment rentals"] },
            { "id": "place-6", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Destin"] },
            { "id": "place-6-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["House rentals"] },
            { "id": "place-7", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Amsterdam"] },
            { "id": "place-7-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Cabin rentals"] },
            { "id": "place-8", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["St. Petersburg"] },
            { "id": "place-8-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Vacation rentals"] },
            { "id": "place-9", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Las Vegas"] },
            { "id": "place-9-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["House rentals"] },
            { "id": "place-10", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Cartagena"] },
            { "id": "place-10-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Villa rentals"] },
            { "id": "place-11", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Milan"] },
            { "id": "place-11-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Condo rentals"] },
            { "id": "place-12", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Pocono Mountains"] },
            { "id": "place-12-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Monthly Rentals"] },
            { "id": "place-13", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Sacramento"] },
            { "id": "place-13-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Apartment rentals"] },
            { "id": "place-14", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Jersey City"] },
            { "id": "place-14-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["House rentals"] },
            { "id": "place-15", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Broken Bow"] },
            { "id": "place-15-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["Cottage rentals"] },
            { "id": "place-16", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Osaka"] },
            { "id": "place-16-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["House rentals"] },
            { "id": "place-17", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Sarasota"] },
            { "id": "place-17-rentals", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["House rentals"] },
            { "id": "place-18-spacer", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "show-more-grid", "component": "Button", "props": { "variant": "tertiary", "size": "m", "hasIcon": false }, "states": ["default", "hover", "active", "focus"], "children": ["Show more"] }
          ]
        },
        {
          "id": "footer",
          "items": [
            { "id": "footer-support-head", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Support"] },
            { "id": "support-1", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Help Center"] },
            { "id": "support-2", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Get help with a safety issue"] },
            { "id": "support-3", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["AirCover"] },
            { "id": "support-4", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Travel insurance"] },
            { "id": "support-5", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Anti-discrimination"] },
            { "id": "support-6", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Disability support"] },
            { "id": "support-7", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Cancellation options"] },
            { "id": "support-8", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Report neighborhood concern"] },
            { "id": "footer-gap-1", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-2", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-3", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-4", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-5", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-hosting-head", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Hosting"] },
            { "id": "hosting-1", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb your home"] },
            { "id": "hosting-2", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb your hotel"] },
            { "id": "hosting-3", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb your experience"] },
            { "id": "hosting-4", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb your service"] },
            { "id": "hosting-5", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["AirCover for Hosts"] },
            { "id": "hosting-6", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Earnings Protection"] },
            { "id": "hosting-7", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Hosting resources"] },
            { "id": "hosting-8", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Community Center"] },
            { "id": "hosting-9", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Hosting responsibly"] },
            { "id": "hosting-10", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb-friendly apartments"] },
            { "id": "hosting-11", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Join a free hosting class"] },
            { "id": "hosting-12", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Find a co-host"] },
            { "id": "hosting-13", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Refer a host"] },
            { "id": "footer-airbnb-head", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb"] },
            { "id": "airbnb-1", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["2026 Summer Release"] },
            { "id": "airbnb-2", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Newsroom"] },
            { "id": "airbnb-3", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Careers"] },
            { "id": "airbnb-4", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Investors"] },
            { "id": "airbnb-5", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Gift cards"] },
            { "id": "airbnb-6", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["Airbnb.org emergency stays"] },
            { "id": "footer-gap-6", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-7", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-8", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-9", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-10", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-11", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] },
            { "id": "footer-gap-12", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": [""] }
          ]
        },
        {
          "id": "footer-bottom",
          "items": [
            {
              "id": "privacy-unit",
              "component": "Card",
              "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
              "states": ["default"],
              "children": [
                { "id": "copyright", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "secondary" }, "states": ["default", "static"], "children": ["© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices"] },
                { "id": "privacy-choices-icon", "component": "Icon", "props": { "name": "choose", "size": "sm", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
              ]
            },
            {
              "id": "lang-unit",
              "component": "Card",
              "props": { "variant": "plain", "layout": "row", "bodyDirection": "row" },
              "states": ["default"],
              "children": [
                {
                  "id": "footer-globe",
                  "component": "IconButton",
                  "props": { "variant": "ghost", "size": "sm", "label": "Language and region" },
                  "states": ["default", "hover", "active", "focus"],
                  "children": [
                    { "id": "footer-globe-icon", "component": "Icon", "props": { "name": "globe", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
                  ]
                },
                { "id": "footer-language", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["English (US)"] }
              ]
            },
            { "id": "footer-currency", "component": "Text", "props": { "as": "span", "variant": "body-sm", "tone": "default" }, "states": ["default", "static"], "children": ["₩ KRW"] },
            { "id": "social-facebook", "component": "Icon", "props": { "name": "facebook", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] },
            { "id": "social-x", "component": "Icon", "props": { "name": "x", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] },
            { "id": "social-instagram", "component": "Icon", "props": { "name": "instagram", "size": "md", "tone": "inherit", "decorative": true }, "states": ["default", "static"] }
          ]
        }
      ],
      "layout": {
        "root": { "display": "flex", "flex-direction": "column" },
        "header": { "display": "flex", "align-items": "center", "justify-content": "space-between", "padding": "0 calc(var(--spacing) * 20)" },
        "title-row": { "display": "flex", "align-items": "center", "gap": "calc(var(--spacing) * 4)", "width": "calc(var(--spacing) * 250)", "margin": "calc(var(--spacing) * 10) auto 0" },
        "checkout": { "display": "grid", "grid-template-columns": "calc(var(--spacing) * 97) calc(var(--spacing) * 134)", "column-gap": "calc(var(--spacing) * 19)", "width": "calc(var(--spacing) * 250)", "margin": "calc(var(--spacing) * 6) auto 0" },
        "summary-photo": { "width": "calc(var(--spacing) * 26)", "height": "calc(var(--spacing) * 20)" },
        "inspiration": { "display": "flex", "flex-direction": "column", "gap": "calc(var(--spacing) * 6)", "padding": "0 calc(var(--spacing) * 12)", "margin": "calc(var(--spacing) * 20) 0 0" },
        "inspiration-grid": { "display": "grid", "grid-template-columns": "repeat(6, 1fr)", "grid-template-rows": "repeat(6, auto)", "grid-auto-flow": "column", "column-gap": "calc(var(--spacing) * 6)", "row-gap": "calc(var(--spacing) * 3)", "padding": "0 calc(var(--spacing) * 12)" },
        "footer": { "display": "grid", "grid-template-columns": "repeat(3, 1fr)", "grid-template-rows": "repeat(14, auto)", "grid-auto-flow": "column", "column-gap": "calc(var(--spacing) * 4)", "row-gap": "calc(var(--spacing) * 3)", "padding": "0 calc(var(--spacing) * 12)", "margin": "calc(var(--spacing) * 20) 0 0" },
        "footer-bottom": { "display": "grid", "grid-template-columns": "1fr auto auto auto auto auto", "column-gap": "calc(var(--spacing) * 6)", "align-items": "center", "padding": "0 calc(var(--spacing) * 12)", "margin": "calc(var(--spacing) * 6) 0 0" }
      },
      "media": []
    }
  ]
}
```

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy, data and optional matching images | Home2.png (my-docs/inbox/Home2.png, added 2026-12-07): 12 varied Korean listing cards read by zoom (place/area/dates/price/rating), reservation cards with left thumbnail + small red CANCELED, selected "Hotels" chip, borderless Inspiration grid with Show more in the last cell, borderless footer columns, bottom bar "© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices" + globe "English (US)" + "₩ KRW". Figma frame 389:2752 for structure | Rating star drawn as the "★" glyph inside Text because no star icon exists in my-assets/icons; an empty Text spacer keeps Show more in the grid's last cell; footer columns flow column-wise in a 14-row grid | Q-13 supersedes Q-05 (bottom bar in, no social icons), Q-12 (search pill via Card surface) and the spec's identical cards; Q-14 star glyph; Q-15 ₩ KRW follows the image, not the message's "$ USD" |
| Parts, public props, eligible scope and versions | Catalog 2026-12-07 after the student's reviews: Card (plain/row/media/mediaAction/mediaDots/headRow combos), Tag (selected true/false), Badge (danger/quiet), Icon (11 student names), ServiceTab (per-label artwork), Text (h1/title/inverse) all approved_scope | Every use stays inside a recorded reviewed combination; bindings are the search button onClick and, from revision 30, the stay-1 Card onClick (Q-68) | Q-02 superseded by ServiceTab revision 3 (distinct icons); Q-10 static selection stays |
| Routes, events, and real/demo outcomes | One page "/" with tab title "Home". Demo data now the 12 varied listings from Home2.png; 4 identical reservation cards stay (Home2.png repeats them) | runSearch shows all 12 cards while "Where" is display-only | Q-01 unchanged |
| Layout tokens, viewports and responsive behavior | Home2.png: header and bottom bar right-clustered (1fr auto auto auto grids), tab pitch 44px, 4 cards per row, borderless column-flow grids for Inspiration (6×6 rows) and footer (3×14 rows) | All lengths as calc(var(--spacing) * N); section-level layout only; no media queries | Q-08 gaps stay 24/24/28; responsive: 1440px only |

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-13 | Home2.png supersedes three earlier decisions: footer bottom bar (Q-05 out → in without social icons), search pill (Q-12 plain → Card surface), 12 identical cards (spec → varied Home2.png data) | Apply Home2.png as the target for this revision (student message 2026-12-07 + chat choices) | resolved |
| Q-14 | Figma/Home2 show a star glyph before each rating; my-assets/icons has no star file, so no Icon name can be reviewed for it | Render the rating as Text "★ 4.98" (glyph in copy); a real star icon would need a student SVG in my-assets/icons first | resolved (AI interpretation accepted in chat 2026-12-07) |
| Q-15 | The message said "$ USD" but Home2.png shows "₩ KRW" in the bottom bar | Follow the image: "₩ KRW" | resolved |
| Q-16 | The footer's column-flow grid split the Hosting list across columns (compare 2026-12-07) | Pad each column to 14 rows with empty spacer Texts (5 after Support, 7 after Airbnb) so the three lists stay in their own columns | resolved |
| Q-17 | Detail page route and tab title (specs list only Home) | Path `/detail`, tab title "Detail" (chosen in chat 2026-12-07) | resolved |
| Q-18 | Detail2.png's header has a centered Anywhere/Any week/Add guests pill | Include it as a white Card row, like Home's search bar (chosen in chat 2026-12-07) | resolved |
| Q-19 | Detail2.png puts the listing content and the booking card side by side; page layout can only arrange sections | One grid section with two nested Cards: left transparent Card holds the content column, right surface Card holds the booking box (chosen in chat 2026-12-07) | resolved |
| Q-20 | Detail2.png contains Korean UI words (공유하기, 저장, 사진 모두 보기, 허위 신고하기) | Keep them exactly as the image shows (chosen in chat 2026-12-07) | resolved |
| Q-21 | Alt texts for Detail's images | Descriptive alts for the five listing photos and two bedroom photos; empty alts for laurels, feature icons and the host photo (decorative) (chosen in chat 2026-12-07) | resolved |
| Q-22 | The green "-$300" discount needs a success-colored text; Badge's quiet scope covers only danger/neutral and Text has no success tone | Show "-$300" as secondary text for now; the green look waits for a Badge scope addition (recorded difference) | resolved |
| Q-23 | The sleep-section bedroom files have spaces/parentheses, which the generator rejects (image names must be kebab-case) | Copied them to my-assets/images/bedroom-1.png and bedroom-2.png (originals untouched, student chose this in chat 2026-12-07); the plan uses the kebab names | resolved |
| Q-24 | The laurel files Image-4.png / Image-6.png are uppercase, which also fails the kebab-case rule | Copied them to my-assets/images/laurel-left.png and laurel-right.png (originals untouched); the plan uses the kebab names | resolved |
| Q-25 | details-.png / details--1.png / details--2.png fail the kebab-case rule (trailing/double hyphens) | Copied them to feature-beach.png (map pin), feature-top.png (trophy) and feature-host.png (host photo), originals untouched; the plan uses the kebab names | resolved |
| Q-26 | Button's reviewed scope covers hasIcon:false only, so the 저장 button's hasIcon:true was blocked | Keep the heart Icon as a child but set hasIcon:false (the reviewed combination); the icon still renders, only the button's icon gap styling follows the no-icon variant | resolved |
| Q-27 | The Detail photo row and bedroom images rendered at intrinsic size (page 4720px wide, compare 2026-12-07) | Layout widths on the image ids: hero 40%, the four small photos 15% each, bedroom photos 100% of their card | resolved |
| Q-28 | Detail2.png's gallery is a 1-large + 2×2 mosaic with 사진 모두 보기 overlaid bottom-right; a flat 5-image row stretched the small photos | photos section becomes a 4-column × 2-row grid (rows 284px): hero spans columns 1-2 and rows 1-2, the four photos fill the right 2×2; all five images get width/height 100% of their cell. The button stays its own section pulled up with a -64px margin so it overlays the mosaic's bottom-right | resolved |
| Q-29 | object-fit and border-radius are not in the page layout whitelist, but the student asked for cover-cropped, 8px-rounded photos | One global rule in a new src/pages-extra.css (imported by src/main.tsx) sets object-fit: cover and border-radius: var(--radius-md) on the seven Detail photo image classes only; recorded here because page CSS must stay layout-only | resolved |
| Q-30 | The sleep bedroom cards stretched as full-width panoramic strips (~628×212); Detail2.jpg shows ~318×212 cards inside the left column | sleep-grid gets fixed columns repeat(2, calc(var(--spacing) * 79.5)) (318px each, left-aligned, 3:2 with the 212px height) instead of repeat(2, 1fr) | resolved (student message 2026-12-07 + chat) |
| Q-31 | The Guest favourite banner stacked title/subtitle/score vertically; Detail2.jpg shows one horizontal row left/middle/right | award Card becomes surface+row+row with three groups (laurels+title, subtitle, score block); the reviewed Card API has no space-between for three groups, so the row is left-packed (chosen in chat) | resolved |
| Q-32 | Show more stretched full-width and centered as plain text; Detail2.jpg shows a left-aligned gray rounded box | Wrap the button in a plain row Card so it left-aligns; no gray fill exists in Button's public API, so the reviewed secondary box is used for now (chosen in chat); the gray fill waits for a Button revision (Q-35) | resolved |
| Q-33 | The dates box put four texts in one row so CHECK-IN wrapped; Detail2.jpg shows CHECK-IN top-left, CHECKOUT top-right and GUESTS full-width below inside the bordered box | dates-box surface wraps one plain column headRow Card: the check-in and checkout cells (label over value) share the space-between head row, the guests cell sits below | resolved (student message 2026-12-07) |
| Q-34 | 허위 신고하기 inside the booking card left extra whitespace at its bottom; Detail2.jpg places it outside, centered under the card | A booking-wrap plain column Card holds booking-card and the report button; the stretched tertiary button centers its label like Figma and the white card ends at Total before taxes | resolved (student message 2026-12-07) |
| Q-35 | Strikethrough $200, green -$300 and the gray Show-more fill are not in Text/Button public APIs, and page CSS cannot style individual Texts | Recorded differences; component revisions sourced from the student's Figma Text/Button links add them later (chosen in chat: page fixes now, looks later) | resolved (deferred by student choice) |
| Q-36 | Detail's "Reserve" must go to /booking (student choice 2026-12-07) but the kit rule says navigation uses a part with href, never a Button | reserve-button becomes Link variant default size md href "/booking"; the pink button fill is a recorded difference until a Link/Button revision | resolved (kit rule + student choice) |
| Q-37 | Booking2.png looks that no public API provides: card dividers, underlined "Full policy"/"Price breakdown"/"More info"/"GBP", the pink banner tint, the black Next fill and the gray Change fill | Recorded differences; the page uses Card surfaces, secondary Text and secondary/primary Buttons; component revisions add the looks later | resolved (recorded differences) |
| Q-38 | The Booking icons render at 44/24/20/10px but Icon's size prop only offers 12/16/20 | Tried page layout width/height on the icon item ids (precedent Q-27) | superseded by Q-42: the generator rejects non-image item ids in layout |
| Q-39 | Alt text for the Booking thumbnail ImageP3.png | Descriptive: "The white bedroom of STAY 2572 with a bed and a window" (chosen in chat 2026-12-08) | resolved |
| Q-40 | Booking's rating star: glyph "★" (Home/Detail) or the reviewed Icon star | Booking uses Icon name "star" (student export Container-1.svg, reviewed 2026-12-07); Home and Detail keep the glyph because the student said to leave them untouched | resolved (student choices) |
| Q-41 | `pnpm ds:page` rejects the uppercase picture name `ImageP3`; the generator only takes kebab-case names from my-assets/images | Copy ImageP3.png to my-assets/images/stay-2572.png (original untouched) and use "stay-2572" in the page spec, same pattern as Q-23..Q-25 | resolved (chosen in chat 2026-12-08) |
| Q-42 | `pnpm ds:page` rejects layout keys that are not root, a section id or an image id, so the icon sizes (44/24/20/10px) and the right-aligned Next from Q-38 cannot be expressed | Drop those layout keys: the five Booking icons render at the reviewed md size (16px) and Next sits in the card flow; recorded differences until an Icon size or Card layout revision adds them | resolved (generator rule) |
| Q-43 | The Icon revision 5 change made ServiceTab stale (its artwork renders Icon names), so `pnpm ds:page` reported BLOCKED_CATALOG for ServiceTab | The student ran `pnpm ds:review ServiceTab` (2026-12-08); revision 22 refreshes only the ServiceTab dependencyHash in the catalog block | resolved (student review) |
| Q-44 | Five of the seven 2026-12-08 Booking2.png fixes (black 48px Next, banner tint, dividers, underlines, 40px gray back circle) are shared-part looks that page CSS (layout-only) cannot express | Part revisions first (tokens 5, Icon 6, Button 1, Card 7, Text 4, Link 1), then page revision 23 wires them; the student runs `pnpm ds:review` per changed part | resolved (chosen in chat 2026-12-08: "Part revisions + page 23") |
| Q-45 | The banner fill #FBEFF8 is not a Figma variable, so no primitive can carry it (apply-token-plan maps roles onto existing primitives only; tokens.md revision 2 precedent) | Send the Figma node links: `pnpm ds:figma` 812:12363 reported Added none (Figma binds the banner to pink-surface #FCEDED), 812:1056 added fills-tertiary #F2F2F2; token revision 5 maps surface-highlight→pink-surface and fill-tertiary; #FBEFF8 stays a recorded raster difference | resolved (chosen in chat 2026-12-08: link route with the #FCEDED fallback) |
| Q-46 | The back-arrow circle fill measures ≈#F2F2F2, which tokens.md revision 2 recorded as a gap | Node 812:1056 imported #F2F2F2 as a Figma variable, so token revision 5's fill-tertiary binds it honestly; Link variant circle uses it | resolved (Figma import 2026-12-08) |
| Q-47 | Booking2.png's bottom bar shows facebook/X/instagram icons but my-assets/icons had no sources (Q-13) | The student exported facebook.svg/x.svg/instagram.svg (2026-12-08, `pnpm assets` validated); Icon revision 6 adds the names and revision 23 renders them as static decorative Icons after ₩ KRW (no hrefs exist, so they are not links) | resolved (student export + message 2026-12-08) |
| Q-48 | The summary/step dividers must not appear above the first block (photo+cancel group, title+pay-1 group) | Page wraps those groups in plain Cards (info-wrap, step-head) so Card's divided hairline (every child from the second) lands exactly on the four summary lines and three step lines; Dates/Guests rows become headRow Cards (label+Change top, value below) and Next sits in a headRow row with an empty spacer so it right-aligns compact | resolved (AI interpretation, student scope choice Q-44) |
| Q-49 | Home and Detail share the same spread header/footer-bottom layout | Revision 23 changes Booking only; the student's standing instruction keeps pages 1-2 untouched, so their headers/bottom bars stay as-is (recorded difference). Superseded for Detail's footer-bottom by revision 27 (Q-59); the spread header stays on all three pages | resolved (standing instruction; footer-bottom superseded by Q-59) |
| Q-50 | Inspiration dividers: Home2.png shows only the hairline under the tab row, but the student's 2026-12-08 message asks for dividers "between items/rows where needed" | Student chose in chat 2026-12-08: "Under the tab row only (Recommended)" — the Tabs line variant's hairline stays the only divider; items become 18 two-line cells in a row-major 6×3 grid (column-gap spacing*2, row-gap spacing*6 per Figma List 229.33/237.33/60 steps) | resolved (chosen in chat 2026-12-08) |
| Q-51 | Reservation strip width: Figma frame 767:348 is 1513×165 so the 4th card clips at the window edge, exactly as Home2.png shows | Student chose in chat 2026-12-08: "361px cards, 4th clips (Recommended)" — section grid repeat(4, spacing*90)=360px tracks + spacing*6 gap + overflow-x auto (1px track rounding is a recorded difference) | resolved (chosen in chat 2026-12-08) |
| Q-52 | Search bar divider placement inside the pill | Student chose in chat 2026-12-08: "Dividers between the 4 slots only (Recommended)" — Card revision 8's row divided draws 3 vertical hairlines between the slot Cards; the round Search button is the outer Card's second child so no hairline lands before it | resolved (chosen in chat 2026-12-08) |
| Q-53 | Reservation label style: Home2.png shows "Your reservation" as 16px dark copy on its own top row, today's page renders it small and gray | Student chose in chat 2026-12-08: "16px dark, as in Home2.png (Recommended)" — label becomes Text body/default above a plain row Card (thumb + CANCELED/title/code column, all left-aligned) | resolved (chosen in chat 2026-12-08) |
| Q-54 | The listing media surface (Neutral 06) and idle dots (Neutral 03) have no fill role; border-strong/border hold those values but are border roles | tokens revision 6 adds fill-media and fill-dot (student chose "Use these roles" in chat 2026-12-08); Card revision 8 consumes them, first dot keeps the white surface role | resolved (token roles approved 2026-12-08) |
| Q-55 | The choose.svg badge is 26×12, wider than every square Icon size | Icon revision 7 adds the glyph with the wide rule (size sm = 12px high, width follows the 26:12 ratio); the page renders it as the second child of the footer-bottom privacy-unit Card, right after "Your Privacy Choices" | resolved (Icon revision 7 approved 2026-12-08) |
| Q-56 | Home's footer-bottom lacks the three social icons that Booking revision 23 already renders | Revision 25 adds facebook/x/instagram as static decorative Icons (Icon revision 6 names) in the footer-bottom grid's last three columns, matching Home2.png's right cluster; footer-bottom becomes 1fr + 5 auto columns | resolved (student message 2026-12-08 item 5.2) |
| Q-57 | `pnpm ds:page` rejects the reservations layout key `overflow-x` ("Only layout properties/values are allowed") | Revision 26 swaps it for the allow-listed `overflow: "auto"` (revision 24's value); the 4th reservation card still clips at the window edge and the row scrolls | resolved (generator rule) |
| Q-58 | Booking's footer-bottom keeps the copyright as a loose Text with no choose badge, while Home revision 25 groups it in a privacy-unit Card | Revision 27 wraps Booking's `copyright` in the same `privacy-unit` plain row Card with the reviewed `choose` badge (Icon sm, inherit, decorative) as its second child; the existing `lang-unit` Card, ₩ KRW and facebook/x/instagram stay exactly as revision 23 built them and footer-bottom keeps its 1fr + 5 auto columns | resolved (student message 2026-12-08) |
| Q-59 | Detail's footer-bottom is four loose items (copyright, globe button, English (US), ₩ KRW) with no choose badge and no social icons, so it cannot share Home's six-column cluster | Revision 27 groups it exactly like Home and Booking: `privacy-unit` Card (copyright + choose badge), `lang-unit` Card (globe button + English (US)), ₩ KRW, then facebook/x/instagram as static decorative Icons; footer-bottom's layout becomes 1fr + 5 auto columns so all six items stay on one row. The student's message asks for the three icons "alongside lang-unit and ₩ KRW" plus six single-row columns, which requires the lang-unit wrapper as well | resolved (student message 2026-12-08) |
| Q-60 | The banner's laurels curve the wrong way: the page renders laurel-left.png (24px native) on the left and laurel-right.png (21px) on the right, but Figma 812:11147 shows a 20.25px image left of "Guest favourite" and a 23.64px image right of it, and the student's 2026-12-08 message asks them swapped so they curve outward | Swap the two image items inside award-left: laurel-right.png renders first (left of the title) and laurel-left.png last; the ids keep their file names so the kebab-case copies of Q-24 stay the only sources | resolved (student message 2026-12-08 + Figma widths) |
| Q-61 | The 4.98/stars and 487/Reviews blocks sit side by side with no divider; Figma 812:11167 is a 0.69x40 hairline with 24px of space on each side | award-right becomes Card variant="plain" layout="row" bodyDirection="row" divided (Card revision 11's AwardScoreRow combination): the reviewed CSS draws the 1px vertical hairline and 24px padding-inline-start on each block, no bodyEqual so the blocks keep their natural widths | resolved (student message 2026-12-08) |
| Q-62 | Figma's main section 812:7263 insets its columns 160px: left column 812:11134 is 653px, right column 812:7431 is 466.66px and holds the 373px booking card 812:7432 at x=93.33 (flush right at 1280); today's grid is 1fr + 380px with a 20px gap inside an 80px inset | detail-columns becomes padding 0 spacing*40 with tracks spacing*163.25 (653px) and spacing*93.25 (373px) plus justify-content space-between: the 93.33px leftover of the 466.66px column lands between the tracks, so the booking card's right edge sits at 1280 exactly as Figma while the left column stays 653px | resolved (student message 2026-12-08 + Figma geometry) |
| Q-63 | "Where you'll sleep" must sit inside the 653px column, but `pnpm ds:page` only lays out root, section and image ids, so a sleep grid nested in detail-left could not get its two-column tracks | sleep-head and sleep-grid keep their own sections but take margin-inline spacing*40 and max-width spacing*163.25 (653px of content at x=160); Figma's booking column ends at y=622 while the sleep block starts at y=1028, so the capped sections land exactly where a nested column would. Tracks become repeat(2, spacing*79.66) with a spacing*4 gap per Figma 812:11248/812:11255 (318.66px cards, 16px gap) | resolved (student message 2026-12-08 + generator rule) |
| Q-64 | Two 653x1 hairlines are needed: below the host summary (812:11224) and above "Where you'll sleep" (812:11239); the student asked for both in src/pages-extra.css | Hairline 1 is the muted Card's own reviewed border-top (Card revision 10; 812:11224 sits directly on the 812:11225 band), and pages-extra.css cannot reach a nested Card without a forbidden .ds-* override, so only hairline 2 goes there: border-top var(--border-width-thin) solid var(--color-border) on .page-Detail__sleep-head with the plan's padding-block spacing*12 giving Figma's 48px hairline-to-title gap | resolved (kit rule + Figma adjacency) |
| Q-65 | Show more renders as a bordered secondary button and the translation notice as a plain row; Figma 812:11236 is a 132x48 gray box with 26px side padding and 812:11225 a 653x82 gray band with a top hairline | Show more becomes Button variant="muted" size="xl" (Button revision 2: fill-tertiary background, 26px padding-inline, 48px min-height) inside its existing plain row wrapper; the translation Card becomes variant="muted" (Card revision 10: fill-tertiary band, 32/16px padding, 1px top hairline) | resolved (student message 2026-12-08) |
| Q-66 | Card's stored review scope (record 2026-12-08T10:50:06Z, examples end at TranslationBanner) has divided:true only with bodyEqual:true (search bar) and surface column (summary), so award-right's plain + row + row body + divided with bodyEqual false is outside it and `pnpm ds:page` reports BLOCKED_CATALOG | The plan wires the combination exactly as Card plan revision 11 defines it; after this revision is approved the student runs `pnpm ds:review Card` once more and selects the AwardScoreRow story, which adds that combo with no code change, and `pnpm ds:page` runs after that review. Button's muted/xl is already inside its 2026-12-08T10:49:39Z review scope | resolved (student runs the review; no code change needed) |
| Q-67 | Detail's photo grid renders the kitchen in the top-right slot and the rooftop terrace in the middle-right slot, but my-docs/inbox/Detail2.png and my-website/figma/Detail.png both show the terrace top-right and the kitchen middle-right; the asset files my-assets/images/listing-photo-3.jpg (kitchen) and listing-photo-4.jpg (terrace) are the reverse of the plan's name-to-alt pairing | Swap only the two image names: photo-3 (top-right slot, alt "Rooftop terrace with tables and a sea view") takes image listing-photo-4 and photo-4 (middle-right slot, alt "Kitchen with wooden cabinets and a stove") takes image listing-photo-3; ids, slots, alts and layout keys stay exactly as they are | resolved (student chat choice 2026-12-08: plan revision 29) |
| Q-68 | The student's 2026-12-08 message asks that clicking Home's first "Stay in Seoul" listing card (stay-1, "Yongsan-gu, Seoul" / "Itaewon H Hostel"), including its gray media box/container, navigates to /detail like Detail's Reserve navigates to /booking, with visual appearance, layout and card dimensions completely unchanged. The kit rule prefers an href part for navigation, but Card has no href and wrapping stay-1 in a Link would restyle the card and change the grid item | Revision 30 adds bindings onClick=openStay1 on the stay-1 Card only (Card spreads native attributes onto its root div; the reviewed scope check ignores bound props; /detail is an approved route). The reconciled handler is window.location.assign("/detail") — a real navigation, no router. stay-2..stay-12 keep no binding; no props, copy, layout or CSS change. Keyboard/Enter on the card itself is not added (the heart IconButton inside stays the focusable element); a card-level focus affordance would be a visual change and stays out unless the student asks | resolved (student message 2026-12-08; pending "Approve revision 30") |

Known visual differences that remain after this revision (each becomes a question or a later plan revision, never an off-plan edit): the search pill uses Card's radius-lg, has no field dividers and its round button sits after the last field instead of at the far right; reservation cards keep Card's row gap between thumbnail and text column; the Inspiration and footer grids use empty spacer Texts to keep their column flow aligned; service-tab selection and heart swap stay static (Q-10); typed search stays deferred (Q-01); the struck $200, green -$300 and gray Show-more fill wait for Text/Button component revisions (Q-35); Detail's Reserve is a plain Link, not the pink button (Q-36); the Change buttons keep Button secondary's white+border look instead of Booking2.png's gray fill (fill-tertiary now exists but a secondary restyle was not requested); the Rare-find banner renders #FCEDED (Figma variable) instead of Booking2.png's raster #FBEFF8 and ≈45px tall instead of 48px (Q-45); inverse Button and circle Link have no hover/active step because no darker token exists (recorded); the header's menu pill border and the avatar's pink notification dot are not modeled (no source); the three social icons are static decorative Icons, not links (Q-47); all three pages keep their spread header clusters (Q-49); the Booking radios/medal/star still render at the reviewed md size (Q-42). Resolved by revision 23: summary/step dividers, the four underlined fragments, the pink banner surface, the black compact right-aligned Next, the 40px circle back link, the grouped header cluster and the grouped footer-bottom cluster with social icons. Resolved by revision 27: Booking's and Detail's footer-bottom clusters — the privacy-unit Card with the choose badge, Detail's grouped lang-unit Card and Detail's three social icons — so all three bottom bars now match Home's six-item row. Resolved by revision 29: the Detail photo grid's kitchen/terrace slot swap (Q-67).
