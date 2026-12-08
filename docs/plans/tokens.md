---
kind: tokens
revision: 6
status: approved
source_url: https://www.figma.com/design/BTfuUQDlhvqCg4wyDWH36l/testing-Airbnb-UI-Kit--Community---Copy-?node-id=393-9507&m=dev
palette_hash: 0254a5affe963bab7846d16582d2d6f1d02f8567c13be9e1a2750bd745c99b14
content_hash: 78a072dda81d3853d591868fed1f455f9a8472a610199329828bd32b74f5c51e
open_questions: 0
---
# Student color role proposal

Figma file / node / time read: Airbnb UI Kit (Community), file `OQQEgMng0W3geoXwwZlXf4`, node `245:3518`. Imported on 2026-11-19 by the AI with `pnpm ds:figma "<node link>"` — 20 colors, first import, so the starter sample colors were removed.

## Revision 2 — four fill/ring roles for the Icon button set

Second import: file `BTfuUQDlhvqCg4wyDWH36l` (testing Airbnb UI Kit (Community) - Copy-), node `393:9507` (the whole `Icon button` component set), read by the AI with `pnpm ds:figma "<node link>"` on 2026-12-04 — Added: none, Changed: none, Kept: 19. Both imports are kept in `.ds/figma-variables.json`; the 16 approved revision-1 roles below are unchanged.

Revision 2 adds the four roles the `Icon button` design needs and that no existing role can express. The student was shown this table in the chat and chose "Use these roles" on 2026-12-05, so `open_questions` is 0. The separate approval choice for revision 2 is still required before `pnpm ds:apply-token-plan` runs.

Three further colors in the same design are **not** Figma variables and have no primitive in the student palette, so no token can be made for them and no close color may be substituted (R01, C10). They are recorded here as a gap, not as a mapping:

| Value | Where the design uses it | Consequence |
|---|---|---|
| #F2F2F2 | Size=L Disabled disc, both types (393:9503, 414:1917); Size=S Default/Focus/Disabled circle (402:69, 402:81, 402:87) | No token. Those variants stay out of scope. |
| #C1C1C1 | Disabled icon stroke, Size=L (asset 998f9b46) and Size=S chevron (asset caba93a5) | No token. The palette's nearest neutral is #C2C2C2, which is a different value and may not be substituted. |
| #000000 | Size=S focus outer ring (asset 61dd62da) | No token. Note the design is inconsistent here: Size=L uses a #222222 ring. |

The student chose on 2026-12-05 to build Size=L Primary and Secondary in Default/Hover/Pressed/Focus now and leave every Disabled variant and all of Size=S until those three colors exist as Figma variables.

A fourth item is recorded as a resolved conflict, not a gap: the kit attributed `--gradient-icon-button-1` (the red radial used by Size=L Type=Primary) to all five Size=S Type=Secondary variants, but Figma's own exported SVG for those nodes (assets 0ceafff6, 20793e64, c282d8cd, 61dd62da, caba93a5) shows solid circle fills of #F2F2F2 / #EBEBEB with a #222222 chevron and no gradient at all. The exported artwork is what renders, so no gradient token is used for Size=S.

Basis for the role choices, and the question the student decides:

- This Figma file declares **no** semantic color roles. Every row below is therefore an AI proposal built from the primitive names and their use in the Airbnb kit. The student was shown the recommended table in the chat and chose it, so `open_questions` is now 0. The proposal itself still needs the separate approval choice before it is applied.
- Question for the student: "Use these roles (Recommended)" / "Change some roles". If some roles change, only those roles are asked again.
- Typography is untouched: the Figma text styles became `--text-type-*` tokens and the starter text roles stay as they are, so no typography plan is needed.
- The two alpha primitives `shade-02---5%` and `shade-02---30%` came through as plain `#222222` in `src/tokens/tokens.css`, with the alpha lost. They are deliberately **not** used for `border` or `text-disabled` here, because an opaque `#222222` hairline would be wrong. Solid neutrals are used instead.
- The kit has no amber/orange, so `warning` has no honest source color. It is mapped to the nearest attention color and flagged as a gap to raise with the designer.

Roles already declared in Figma are not repeated in the table below. Primitive names and raw values are copied from `src/tokens/tokens.css`. The node column holds the imported Figma node number, not a variable id.

<!-- token-mappings:start -->
| Role | Student primitive | Imported Figma node | Raw value | Reason |
|---|---|---|---|---|
| bg | neutral-01 | 245:3518 | #F7F7F7 | App canvas. The lightest gray fill in the kit; Airbnb screens lay white cards on this gray band. |
| surface | shade-01 | 245:3518 | #FFFFFF | Cards, sheets, inputs and menus. Shade-01 is the only white in the kit. |
| surface-raised | shade-01 | 245:3518 | #FFFFFF | Modals and popovers use the same white as surface; the kit has no third fill, so elevation is carried by shadow, not by color. |
| border | neutral-03 | 245:3518 | #DDDDDD | Airbnb's standard hairline for dividers and card outlines in this kit. |
| border-strong | neutral-06 | 245:3518 | #B0B0B0 | Input outlines and emphasized borders; the next clearly darker neutral step after neutral-03. |
| text | shade-02 | 245:3518 | #222222 | Airbnb's primary text color, the darkest value in the kit. |
| text-secondary | neutral-07 | 245:3518 | #717171 | Muted and supporting copy; the kit's mid gray, 4.56:1 on neutral-01. |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | Disabled copy; the lightest gray that is still visible on white. Exempt from the contrast rule. |
| primary | primary-02 | 245:3518 | #FF385C | Declared as Primary 02, the brand red used for primary buttons and calls to action. |
| primary-hover | primary-01 | 245:3518 | #F6475F | The kit's other primary-named red; a slightly deeper red channel, so it reads as the hover step. |
| primary-active | accent-02 | 245:3518 | #D03660 | The darkest red in the kit. There is no third primary, so the pressed step borrows the deep accent red. |
| on-primary | shade-01 | 245:3518 | #FFFFFF | White label on the brand red; the only light value available, and what the kit uses on primary buttons. |
| danger | error-02 | 245:3518 | #C13515 | Declared as Error 02; destructive and error actions. |
| success | discounts | 245:3518 | #008A05 | The only green in the kit, used for positive and price-drop messages. |
| warning | accent-02 | 245:3518 | #D03660 | No amber exists in this kit, so this is a stopgap: the nearest warm attention color that is not the error red. Gap to raise with the designer. |
| info | link | 245:3518 | #004CC4 | The only blue in the kit, declared as Link; blue is the conventional info color. |
| fill-secondary | neutral-02 | 393:9507 | #EBEBEB | Icon button Size=L Type=Secondary resting disc (393:9506) and Size=S hover/pressed circle (402:73, 402:77). Figma binds the variable Neutral 02 to this fill. No existing role carries this value: surface and surface-raised are white, bg is #F7F7F7. |
| fill-secondary-hover | neutral-04 | 393:9507 | #D3D3D3 | Icon button Size=L Type=Secondary hover (393:9504), where root and disc are both #D3D3D3. No existing role carries this value: border is #DDDDDD and border-strong is #B0B0B0, and neither may be repurposed as a fill. |
| fill-secondary-active | neutral-05 | 393:9507 | #C2C2C2 | Icon button Size=L Type=Secondary pressed (393:9505). Same value as text-disabled but a different role — a pressed fill, not disabled copy — so R01 forbids reusing text-disabled and it gets its own role. |
| focus-ring | shade-02 | 393:9507 | #222222 | The 2px border of both Size=L focus variants (393:9502, 414:1924). Same value as text but a different role — a focus indicator, not body copy — so it gets its own role. Icon strokes of #222222 keep using text, not this role. |
| text-inverse | shade-01 | 389:2752 | #FFFFFF | The Home hero headline (418:3120 inside the imported frame 389:2752) is filled white where it sits on the hero photo; shade-01 is the kit's only white. A new role because on-primary means copy on the brand red, and repurposing it for imagery would break its meaning. |
| surface-inverse | shade-02 | 389:2752 | #222222 | The selected filter chip in Home2.png (my-docs/inbox/Home2.png, "Hotels" pill) is a near-black fill with white copy. shade-02 is the kit's only near-black; text and focus-ring keep their own meanings, so the dark fill gets its own surface role. |
| surface-highlight | pink-surface | 812:12363 | #FCEDED | Figma binds the Rare-find banner fill to pink-surface on node 812:12363 (ds:figma 2026-12-08 reported Added: none — the variable was already imported). Booking2.png's eyedropper value #FBEFF8 is the raster export, not a Figma variable, so it cannot be a primitive; no existing role carries a pink surface (primary/warning are reds). |
| fill-tertiary | fills-vibrant-use-plus-lighter-darker-tertiary | 812:1056 | #F2F2F2 | The Booking screen's quiet gray discs and fills (back-arrow circle, Change buttons) use this variable; node 812:1056 imported it on 2026-12-08 (Added line). Revision 2 had to record #F2F2F2 as a gap because no variable existed then. fill-secondary (#EBEBEB) keeps its darker pressed/hover meaning and is not repurposed. |
| fill-media | neutral-06 | 389:2752 | #B0B0B0 | The Home listing cards' photo placeholder (Card instances 421:8479… inside the imported frame 389:2752, and the my-docs/inbox/Home2.png zoom of 2026-12-08) is a mid gray. Student 2026-12-08: "the large card image surface must use Neutral 06 (not Neutral 03 and not the overly light gray currently rendered)". border-strong carries #B0B0B0 but is a border role, and revision 2 records that border roles may not be repurposed as fills. |
| fill-dot | neutral-03 | 389:2752 | #DDDDDD | The idle pagination dots on the listing media (Home2.png zoom; student 2026-12-08: "the remaining four dots toward the right must all use Neutral 03 (not all white)"). The active first dot keeps the existing white `surface` role. border carries #DDDDDD but is a divider/outline role, not a dot fill. |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 14.85:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.56:1 | pass |
| text-secondary | surface | 4.88:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 1.66:1 | disabled (exempt) |
| text-disabled | surface | 1.78:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.78:1 | disabled (exempt) |
| text-inverse | bg | 1.07:1 | warning |
| text-inverse | surface | 1.00:1 | warning |
| text-inverse | surface-raised | 1.00:1 | warning |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.51:1 | warning |
| on-primary | primary-active | 4.80:1 | pass |
| danger | bg | 5.18:1 | pass |
| danger | surface | 5.54:1 | pass |
| warning | bg | 4.48:1 | warning |
| warning | surface | 4.80:1 | pass |
| success | bg | 4.23:1 | warning |
| success | surface | 4.53:1 | pass |
| info | bg | 6.92:1 | pass |
| info | surface | 7.42:1 | pass |
<!-- token-contrast:end -->

## Student review

- Student decision on the question and the reason for it:
  - Q: Use these 16 role mappings for your color palette? → A: "Use these roles" — the student chose option 1 of the recommended table in the chat on 2026-12-04. (AI proposal, chosen in chat)
  - The student accepted the table as a whole, so no single role was re-asked. The three items flagged in the chat were left as proposed: `warning` stays a stopgap on `accent-02` because the Figma palette has no amber; the alpha primitives `shade-02---5%` and `shade-02---30%` stay unused because their alpha was lost on import; and `bg` stays `neutral-01` gray with white surfaces on top rather than an all-white canvas.
  - How the question was asked: the `ask_user_question` tool returned a failure, so the same two choices were given as a short numbered list in the chat, as the work card allows. The student answered "1".
- Q&A record: one question asked, one answer given, no questions left. This answer covers the role proposal only; it is not the plan approval.

### Revision 2 review

- Student decision on the question and the reason for it:
  - Q: Do you accept these 4 new color roles (fill-secondary #EBEBEB, fill-secondary-hover #D3D3D3, fill-secondary-active #C2C2C2, focus-ring #222222)? → A: "Use these roles" — the student chose the recommended option in the chat on 2026-12-05, after the table with its Figma node evidence was shown in the chat. (AI proposal, chosen in chat)
  - The table was accepted as a whole, so no single role was re-asked.
  - Q: Three colors in this design are not Figma variables, so no token can exist for them. What do I build now? → A: "L Primary + L Secondary, Default/Hover/Pressed/Focus" — chosen in chat on 2026-12-05. (chosen in chat) The student therefore accepted that #F2F2F2, #C1C1C1 and #000000 stay unmapped and that every Disabled variant and all of Size=S wait for those colors to become Figma variables.
- Q&A record for revision 2: two questions asked, two answers given, no questions left. These answers cover the role proposal and the scope only; they are not the plan approval.

### Revision 3 review

- Why: the Home page hero headline (Figma 418:3120 in frame 389:2752, see my-website/figma/Home.png) is white on the hero photo. No semantic role carries white-on-image and `Text` has only the default/secondary tones, so the headline rendered dark and unreadable in the first compare (var/compare/Home, 2026-12-07). The student chose in chat on 2026-12-07: "New on-photo text role (Recommended)".
- Proposal (AI): exactly one new role, the `text-inverse` row added to the table above. Every revision-1/2 row is unchanged. Using the role also needs a later `Text` tone addition (separate component plan + the student's own review), which is recorded in the Home page plan's known differences until then.
- Q-T03: "Use these roles (the single new text-inverse row)" / "Change some roles". Status: resolved — the student chose "Use these roles (Recommended)" in the chat on 2026-12-07 after the one-row table was shown. (AI proposal, chosen in chat)
- Q&A record for revision 3: one question asked, one answer given, no questions left. This answer covers the role proposal only; it is not the plan approval.

### Revision 4 review

- Why: Home2.png(my-docs/inbox/Home2.png, 학생이 2026-12-07 추가)의 선택된 필터 칩("Hotels")은_near-black 필 + 흰 글자다. 기존 역할 중 어두운 필(surface) 역할은 없고, `text`/`focus-ring`의 #222222를 배경으로 전용하는 것은 R01 위반이다. 학생은 2026-12-07 채팅에서 칩 선택_look_을 단계별 부품 개정으로 진행하기로 선택했다.
- Proposal (AI): exactly one new role, the `surface-inverse` row added to the table above (shade-02, #222222). Its copy color is the existing `text-inverse`. Every revision-1/2/3 row is unchanged.
- Q-T04: "Use these roles (the single new surface-inverse row)" / "Change some roles". Status: resolved — the student chose "Use these roles (Recommended)" in the chat on 2026-12-07 after the one-row table was shown. (AI proposal, chosen in chat)
- Q&A record for revision 4: one question asked, one answer given, no questions left. This answer covers the role proposal only; it is not the plan approval.

### Revision 5 review

- Why: the Booking page (my-docs/inbox/Booking2.png) needs two fills no role carries: the Rare-find banner's pink surface and the quiet gray disc behind the back arrow. The student sent the Figma node links on 2026-12-08 (screen 812:1056, banner 812:12363); `pnpm ds:figma` imported them the same day: banner Added none / Kept 50, screen Added `Fills - Vibrant (Use Plus Lighter | Darker)/Tertiary` (#F2F2F2) plus one text style. The student's first choice was a new #FBEFF8 primitive; because Figma declares no such variable (Added: none on 812:12363) and `scripts/apply-token-plan.mjs` only maps roles onto primitives already in the palette, the student's chosen fallback applies: bind the banner role to pink-surface #FCEDED.
- Proposal (AI): exactly two new roles, the `surface-highlight` and `fill-tertiary` rows added to the table above. Every revision-1/2/3/4 row is unchanged.
- Q-T05: "Use these roles (the two new rows)" / "Change some roles". Status: resolved — the student chose "Use these roles (Recommended)" in the chat on 2026-12-08 after the two-row table was shown. (AI proposal, chosen in chat)
- Q&A record for revision 5: one question asked, one answer given, no questions left. This answer covers the role proposal only; it is not the plan approval.

### Revision 6 review

- Why: the student's 2026-12-08 Home-page fixes name two fills that no existing role carries: the listing-card media surface must be Neutral 06 (#B0B0B0) and the four idle pagination dots must be Neutral 03 (#DDDDDD), with the first dot white (the existing `surface` role). `border-strong` and `border` hold exactly those values but are border roles; revision 2 records that neither may be repurposed as a fill, so two new fill roles are proposed. Evidence: `my-docs/inbox/Home2.png` zoom (2026-12-08) and the imported Home frame 389:2752 (`my-website/figma/Home.png`).
- Proposal (AI): exactly two new roles, the `fill-media` and `fill-dot` rows added to the table above. Every revision-1/2/3/4/5 row is unchanged. The white active dot reuses the existing `surface` role; no other part changes.
- Q-T06: "Use these roles (the two new fill-media / fill-dot rows)" / "Change some roles". Status: resolved — the student chose "Use these roles (Recommended)" in the chat on 2026-12-08 after the two-row table was shown. (AI proposal, chosen in chat)
- Q&A record for revision 6: one question asked, one answer given, no questions left. This answer covers the role proposal only; it is not the plan approval.

`open_questions` is only reduced to 0 after the student's real answer is recorded here. The AI does not answer for the student and does not delete the question.

`pnpm ds:apply-token-plan docs/plans/tokens.md --prepare` fixes the contrast table and the hashes; it does not approve anything. After the prepare run the AI summarizes role to color in the chat and asks "Approve revision N" / "Change something". The roles answer is not the approval. Only after the student chooses the approval does the AI change the single `status:` line and run `pnpm ds:apply-token-plan docs/plans/tokens.md`.

Any content change after approval needs a new revision and a new review.

`pnpm ds:apply-token-plan docs/plans/tokens.md --prepare` fixes the contrast table and the hashes; it does not approve anything. After the prepare run the AI summarizes role to color in the chat and asks "Approve revision N" / "Change something". The roles answer is not the approval. Only after the student chooses the approval does the AI change the single `status:` line and run `pnpm ds:apply-token-plan docs/plans/tokens.md`.

Any content change after approval needs a new revision and a new review.
