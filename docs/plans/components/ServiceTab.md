---
kind: component
component: ServiceTab
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/BTfuUQDlhvqCg4wyDWH36l/testing-Airbnb-UI-Kit--Community---Copy-?node-id=418-3150
facts_complete: true
open_questions: 0
---

# ServiceTab implementation plan

Facts, AI interpretations and the student's decisions are kept apart. No implementation file is
touched before the student approves this revision. `approved` is set by the AI only after the
student chooses "Approve revision 2".

Revision 2 supersedes approved revision 1. Revision 1 built Status=Default only, because the three
pink colours of the Hover and Selected variants were raw Figma fills with no primitive. The student
has now declared and bound all three as Figma variables, the AI re-imported them, and the student
widened the scope to all three variants (Q-09). The `scope_nodes` line is therefore gone: every
variant of node `418:3150` is in scope.

## 1. 요청과 적용 규칙

- Requested work: raise the Figma part "Service tab" (node `418:3150`, file `BTfuUQDlhvqCg4wyDWH36l`) to a faithful implementation of all three `Status` variants, adding the pink Hover tile and the pink Selected icon treatment that revision 1 had to leave out.
- Common rules read: `docs/ai-component-workflow.md` v1.0, R01–R09 (all). Spec: `docs/ai-design-system-spec.md` v1.1. Card: `docs/ai/work-card.md` v1 (§§1–4, 6). Generated rules: `.claude/rules/component-work.md` (ownership, `ds-<name>` classes, State variants are not props, `data-testid`, autodocs + play).
- Figma file / node / read: part node `418:3150`; variants `418:3148` Status=Default, `418:3147` Status=Hover, `418:3149` Status=Selected — all three were read with full details by the kit's prompt hook on 2026-12-05. Evidence used in this chat: `node_modules/.cache/ds-figma/facts-BTfuUQDlhvqCg4wyDWH36l-418-3150.md` plus all three named variant files `…-418-3148.tsx`, `…-418-3147.tsx` and `…-418-3149.tsx`. No `ctx-*.json`, no `.ds/*.json`, no other part's plan was read. The AI called no Figma design tool; the only Figma read the AI ran is the colour import below.
- Scope: all three variants. The `scope_nodes` header line that revision 1 carried (`[418:3148]`) is removed, which is the widening the student chose in Q-09. Removing it raises the revision, as the work card requires.
- Token imports run by the AI on 2026-12-05, in this order:
  1. `pnpm ds:figma "<node link>"` → `418:3150: 4 variables`, **Added: none, Changed: none, Kept: 23**. The three pinks were still raw fills, so revision 1's block stood and the AI reported `BLOCKED_INPUT` instead of writing code.
  2. The student then bound all three colours as Figma variables in the file. The AI re-ran `pnpm ds:figma "<node link>" --fresh` (a fresh read was required, because the cached read from minutes earlier predated the student's edit) → `418:3150: 6 variables`, **Added: `pink-highlight`, `pink-accent`, `pink-surface`; Changed: none; Kept: 24**. Primitive tier 20 → 23; the semantic tier stays at 20 approved roles.
- `docs/plans/tokens.md` is **not** changed and stays at approved revision 2. Evidence for that decision, recorded because it looks like a conflict and must be checkable:
  - The import itself printed: "New colors were added as primitives. Your approved roles stay — nothing to approve. Do not change docs/plans/tokens.md."
  - `scripts/lib/figma-jobs.mjs` (the kit's own instruction text) says that when the import reports "Your approved roles stay", there is nothing to approve: do not change `docs/plans/tokens.md` and go on with this part's plan.
  - `scripts/lib/token-plan.mjs` refuses a mapping row whose role is already declared, with the reason "Colors without a role are not rows in this table — they are already usable as primitives."
  - Enforcement agrees: `pnpm ds:guard` G10 forbids hard-coded colours in component CSS and G13 requires every used `var(--…)` to be defined in any tier. G1 ("component tokens do not reference primitives directly") inspects the `component` token tier of `src/tokens/tokens.css`, not component CSS files. No guard forbids a defined primitive in component CSS.
  - `.claude/rules/design-tokens.md` says in prose that components must not reference primitives, but that generated file is stale: it still shows the pre-import samples (`--color-primary /* blue-500 */`, `--color-bg /* gray-50 */`), calls all 16 roles "inferred" although `src/tokens/tokens.css` marks them `human 1.00`, and does not list the four roles the student approved in `docs/plans/tokens.md` revision 2. The authoritative token list is `src/tokens/tokens.css`, as the work card states.
  - If `pnpm ds:guard` nevertheless reports an error for these three references, the AI stops and reports it rather than working around it.
- Code/token baseline: `src/tokens/tokens.css` after the second import (primitive 23 · layout 44 · semantic 20), `docs/plans/tokens.md` revision 2 `approved`, `docs/plans/components/Icon.md` revision 2 `approved`. After the first import the AI confirmed the repo was still green: `pnpm ds:guard` → Errors 0, `pnpm typecheck` → pass.
- Files this plan may change (all already exist from revision 1; no new file): `src/components/ServiceTab/ServiceTab.tsx`, `ServiceTab.css`, `ServiceTab.stories.tsx`. `ServiceTabArtwork.tsx` and `index.ts` are unchanged — the artwork is identical in all three variants, only its clip box changes, and that is CSS.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma component "Service tab", node `418:3150`, base 60×93; variant property `Status` = Default / Hover / Selected (facts file). Structure: a 62×62 rounded tile holding a 48×48 artwork, with a 16px centred label under it, 12px apart. | One selectable item of a horizontal service/category row: an icon tile plus its label, read as one control. It is not a tab panel owner — it holds no panel, no tablist and no arrow-key contract of its own. | Confirmed in chat (Q-01, Q-03): a new part `ServiceTab`, a button that toggles selection. Unchanged in revision 2. |
| 누를 수 있는 영역 | The whole 60×93 node is one Figma component; all three variants have a single root container and no second interactive layer. | The whole part is one click target: the root element is the `<button>`. The tile, the icon box and the label are not separate targets. | Confirmed in chat (Q-03). Unchanged in revision 2. |
| 클릭/선택/열림 동작 | No action is readable from the picture. Figma's own props for this node are `className`, `icon`, `label`, `status`. `Status=Selected` (`418:3149`) is a persistent look, not an event. | A click calls `onClick`; the parent owns what selection means. `selected` is a persistent state from the parent, published as `aria-pressed` and, from revision 2, also driving the Selected look through a `ds-service-tab--selected` modifier class. Nothing navigates, nothing opens. | Confirmed in chat (Q-03, Q-07); the look now follows the state per Q-09. |
| 키보드·포커스 범위 | No Focus variant exists in this Figma set (only Default / Hover / Selected). The part is one control. | Native button keyboard: one Tab stop, Enter and Space activate. `:focus-visible` ring around the whole part (tile + label). The student's request mentioned a pink focus highlight; Figma has no such source, so the white ring approved in Q-08 stays. | Confirmed in chat (Q-08, re-confirmed by Q-11): white ring around the whole part, not pink. |
| disabled 동작 | No Disabled variant exists in this Figma set, and no disabled colour exists in the palette. | The native `disabled` attribute only: the callback does not fire and the browser keeps the element out of the Tab order. No disabled colour, opacity or border is invented. `cursor: not-allowed` comes from the kit's own clickable control (`IconButton.css`), not from Figma. Because revision 2 introduces a hover colour, the hover rule is written `.ds-service-tab:hover:not(:disabled)` so a disabled control does not promise interaction — Figma never shows Hover and Disabled together, and this is the AI's reading of that silence, not a copied fact. | Confirmed in chat (Q-03 option text: "disabled is the native attribute"). The `:not(:disabled)` reading is new in revision 2 and is part of what the student approves here. |

## 3. 기존 부품과 변경 범위

- Same-role parts inspected: `IconButton` (a square icon-only button — different role: no label under the icon, no selection), `Tabs` / `ContentSwitcher` / `Tile` (starter parts). None is named "Service tab" and none renders an icon tile with a label below it. Revision 2 changes that finding in no way.
- Adopted starter parts `Text` and `Icon` remain checked and **not** used. `Text` exposes only `variant: body|body-sm|title` and `tone: default|secondary`, so it cannot render a white 16px label, and a composite may not pass `className`/`style` to it or select `.ds-text` (R05). `Icon` has a closed registry of `add|close|search`, and adding a name to it is a separate plan for that shared part. The Selected variant's Semibold label is a font-weight change on this part's own `<span>`, so it needs no shared part either.
- Public import is unchanged: `import { ServiceTab } from "@/components/ServiceTab/ServiceTab"`. Class names stay `ds-service-tab`, `ds-service-tab__tile`, `ds-service-tab__icon`, `ds-service-tab__label`, and revision 2 adds one modifier `ds-service-tab--selected` on the root. Root `data-testid="ds-service-tab"` is unchanged.
- No new file and no new part: the reason a new part was needed was settled in revision 1 (Q-01) and nothing in revision 2 changes it.
- Files changed: the three existing files listed in §1. **Breaking-change check for consumers:** the public API is only extended in behaviour — `selected` now also changes the look. No prop is removed, renamed or retyped, no default changes, and no class name is removed, so every existing consumer keeps compiling and only gains the Selected visuals it was already asking for with `selected`. `pnpm typecheck` and `pnpm ds:guard` re-prove that.
- `src/tokens/tokens.css` was regenerated twice by `pnpm ds:figma` (kit command, generated file) and is not edited by hand. `docs/plans/tokens.md` is not edited (§1).

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances and evidence: the read design code of all three variants (`418:3148`, `418:3147`, `418:3149`) contains only plain layers — root container, `Icon item` (`418:3133` Default / `418:3144` Hover / `418:3132` Selected), `Service Icon` (`418:3134` Default and Hover / `418:3129` Selected) and the label `p` (`418:3136` Default and Hover / `418:3135` Selected). No layer is a Figma instance in any of the three, the facts file reports no nested part and no SVG asset, and the kit's own pre-analysis lists no nested instance. The artwork is `none — copied into this part from the student file my-assets/icons/typeall.svg` (§7), and the label is a `<span>` inside this part's own `<button>`, not the shared `Text` part (reason in §3). The student confirmed both choices in chat (Q-05, Q-06). Revision 2 adds no import.

## 5. Figma 상태·크기 전체 목록

One size only: the Figma part has no `Size` property. Base node 60×93; the tile is 62×62 inside the
60px-wide column, so it stands 1px out on each side — that overflow is in the source and is kept.
All three variants are 60×93, so the Selected border does not change the part's outer box: it is
drawn inside the 48×48 icon box.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| `418:3148` Status=Default, 60×93 | facts file base code + variant file `…-418-3148.tsx`; details read by the hook on 2026-12-05 | The resting look. No event. | Root 60 wide, column, gap 12; tile 62×62, padding 6, radius 12, background #FFFFFF; artwork 48×48 with no border and no clip radius; label 16px / 400 / #FFFFFF / centred / nowrap / line-height normal | This is the base state | Yes — one raster artwork, 48×48 (§7) | `.ds-service-tab`, `__tile`, `__icon`, `__label`; `background: var(--color-surface)`, `color: var(--color-on-primary)` | Confirmed by Q-01…Q-08; revision 2 changes nothing here |
| `418:3147` Status=Hover, 60×93 | variant file `…-418-3147.tsx`, details read | `:hover` on the button. R02: a Figma `Status` value that is an interaction is a pseudo-class, never a prop. | The `Icon item` tile background only (`418:3144`) | Exactly one difference from Default: the tile background becomes #FCEDED. Root, tile box 62×62, padding 6, radius 12, artwork 48×48, label Regular 400 #FFFFFF, gap 12 and line-height are byte-identical to Default in the read code. | Same artwork, unchanged, no clip radius | `.ds-service-tab:hover:not(:disabled) .ds-service-tab__tile { background: var(--color-pink-surface); }` | Confirmed by Q-09 (all three variants) and Q-10 (#FCEDED belongs to Hover, not to Selected) |
| `418:3149` Status=Selected, 60×93 | variant file `…-418-3149.tsx`, details read | The persistent `selected` prop owned by the parent (R02), published as `aria-pressed` | The `Service Icon` box (`418:3129`) and the label (`418:3135`). The tile (`418:3132`) stays #FFFFFF — confirmed by Q-10. | Four differences from Default: (1) the icon box gains `border 1.5px solid #C72D65` and `radius 6px`, where Default has neither; (2) an `absolute inset-0` layer inside that box, i.e. its 45×45 padding box, carries `background rgba(241,164,164,0.2)` and `radius 6px`, painted **behind** the artwork in DOM order; (3) the artwork is clipped by an `overflow-hidden rounded-[6px]` layer, so its box shrinks from 48×48 to the 45×45 padding box while the crop ratios (166.67% × 150%, −31.3% / −23.85%) stay identical; (4) the label switches from Body Copy/16pt Regular 400 to Body Copy/16pt Semibold 590, staying 16px #FFFFFF centred nowrap. | Same artwork, clipped to radius 6 inside the border | Root modifier `.ds-service-tab--selected` + `aria-pressed="true"`; `__icon` gains border, radius, background; `__label` switches to the `--*-body-copy-16pt-semibold` tokens | Confirmed by Q-07, Q-09, Q-10 |

- Focus ring scope and evidence: Figma has no Focus variant for this part, so the ring is not a copied design fact. The student approved one ring around the whole part in revision 1 (Q-08) and re-confirmed it as white, not pink, in revision 2 (Q-11): `outline: var(--border-width-thick) solid var(--color-on-primary)` with `outline-offset: var(--border-width-thick)` on `.ds-service-tab:focus-visible`. An outline is used so the box never resizes on focus, matching `IconButton.css`. None of the three new pink primitives is used for focus.
- States and combinations that really are not in Figma: no `Size` property, no Pressed/Click variant, no Focus variant, no Disabled variant, no left/right split (`split: false` in the facts), no second icon, and no variant that shows Hover and Selected at the same time. None of these is invented.
- Because Figma defines `Status` as one single-valued property, it never shows a hovered *and* selected tab. In code the two are independent (a pseudo-class and a prop) and they touch different elements — Hover paints the 62×62 tile, Selected draws on the 48×48 icon box and the label — so both can apply at once without contradicting any read variant. Revision 2 lets them compose: hovering a selected tab shows the pink tile around the pink-bordered icon. Recorded as an AI interpretation, since the source is silent rather than explicit.
- Revision 2 adds a `:hover` rule and still adds **no `:active` rule**: the source defines no pressed look, so none is invented.
- Missing / failed reads: `Gradient 03` is listed as a style of this part but Figma did not send its value in either import ("Figma did not send the value of Gradient 03. No token was made for it."). No gradient appears in the design code of any of the three variants that were read, and every fill of every in-scope variant is fully described by the rows in §6, so this missing value does not change revision 2. It is recorded here as unread. The parent canvas behind the part is not part of the component node and was not read from Figma; the student supplied it as a decision (Q-04).

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| `Icon item` background, Default (`418:3133`) and Selected (`418:3132`) | #FFFFFF, alpha 1; Figma variable `Shade 01` | `shade-01` | `--color-surface` | #FFFFFF | Value and role match: a white card-like tile on a dark band (Q-06). Q-10 confirms the Selected tile keeps it. | Settled — approved in chat |
| `Icon item` background, Hover (`418:3144`) | #FCEDED, alpha 1; now bound by the student to the Figma variable `Pink Surface` | `pink-surface` | none — usable as a primitive (§1) | `var(--color-pink-surface)` → #FCEDED | Exact value from the student's own declaration. No approximation: the palette's other pale pinks (`accent-01` #F6D7DF, `error-01` #FEF8F6) are different values and are not used. | Settled — Q-09, Q-10 and the tokens decision in §1 |
| `Service Icon` border, Selected (`418:3129`) | #C72D65 = rgb(199,45,101), alpha 1, 1.5px solid; now bound to the Figma variable `Pink Accent` | `pink-accent` | none — usable as a primitive (§1) | `var(--color-pink-accent)` → #C72D65 | Exact value. `accent-02` #D03660 is a different value and is not substituted. The same rgb inside `--gradient-icon-button-*` is image data, not a colour, and is not reused. | Settled — Q-09 and the tokens decision in §1 |
| Inner fill behind the artwork, Selected | rgba(241,164,164,0.2); now bound to the Figma variable `Pink Highlight` | `pink-highlight` | none — usable as a primitive (§1) | `var(--color-pink-highlight)` → #F1A4A433 | Exact value **with the alpha preserved**: hex `33` = 51/255 = 0.2. This is the alpha that the import lost on `shade-02---5%` and `shade-02---30%`, so it was checked explicitly here and it survived. No opaque substitute, no `color-mix`, no `opacity` property. | Settled — Q-09 and the tokens decision in §1 |
| Label colour, all three variants (`418:3136`, `418:3135`) | #FFFFFF, alpha 1; Figma variable `Shade 01` | `shade-01` | `--color-on-primary` | #FFFFFF | Value matches; role is the kit's only light-foreground role, and the label is foreground text (Q-06). The Semibold weight of Selected does not change its colour. | Settled — approved in chat |
| Focus ring (no Figma source) | Not in Figma | `shade-01` | `--color-on-primary` | #FFFFFF | Ring colour chosen by the student; `--color-focus-ring` (#222222) is invisible on the #222222 canvas (Q-08). Q-11 keeps it white rather than pink. | Settled — approved in chat |
| Story canvas behind the part | Not part of the node; student decision (Q-04) | `shade-02` | `--color-shade-02` primitive used directly in story preview chrome only | #222222 | Preview background only. It is never component CSS and never a token role of this part. | Settled — approved in chat |

- Component fill vs. Figma parent background: the part's root has **no** background (`background: transparent`), so the canvas shows through around the tile and behind the label. The tile, the icon box and the label are the component's own fills; the dark band behind them is the parent, supplied by the story preview (§10) and never by `ServiceTab.css`. This is unchanged from revision 1 and matters more now, because the pink tile is only readable against that dark band.
- Choosing between same-value candidates: #FFFFFF has three same-value semantic candidates (`--color-on-primary`, `--color-surface`, `--color-surface-raised`, all `ref=--color-shade-01`). Value equality was not treated as role equality — the tile is a surface and the label is foreground text, and the student approved exactly that split (Q-06). `--color-surface-raised` is not used because nothing in this part is a modal/popover elevation.
- New tokens: none are requested and none are invented. The three pink primitives came from the student's own Figma declarations through `pnpm ds:figma --fresh`; no `.ds` file was edited by hand, no role was created, and `docs/plans/tokens.md` stays at approved revision 2 for the reasons and evidence in §1.
- Alpha placement: the source puts the rgba fill on an `absolute inset-0` layer *inside* the 1.5px border, i.e. on the padding box, and paints it before the artwork. The CSS equivalent is `background: var(--color-pink-highlight)` with `background-clip: padding-box` on the icon box, which keeps it out from under the opaque border and behind the artwork, exactly as the source layers it.
- Two source measurements have no layout token, so both are derived and never written as literals: the 1.5px border (`--border-width-thin` is 1px, `--border-width-thick` is 2px) becomes `calc(var(--border-width-thin) * 1.5)`, and the 6px radius (`--radius-sm` is 4px, `--radius-md` is 8px) becomes `calc(var(--spacing) * 1.5)`.
- Non-colour tokens used, all already generated: `--spacing` (4px) for 60 / 62 / 48 / 12 / 6 as `calc(var(--spacing) * 15 / 15.5 / 12 / 3 / 1.5)`, `--radius-lg` (12px) for the tile, `--border-width-thick` (2px) for the focus ring, and the imported text-style tokens for the label.
- Label typography per state, both from Figma's own text styles: Default and Hover use `--font-type-body-copy-16pt-regular`, `--text-type-body-copy-16pt-regular` (16px), `--font-weight-type-body-copy-16pt-regular` (400), `--tracking-type-body-copy-16pt-regular` (0px); Selected uses the matching `--*-body-copy-16pt-semibold` set, whose weight token is 590 — the exact `font-[590]` of the source, not `--font-weight-bold` (700) or `--font-weight-medium` (500). `line-height: normal` stays the keyword the source itself uses (`leading-[normal]`) in all three variants; `--leading-normal` is 1.5 and would make the part 98px tall instead of the measured 93px.
- Token path / verification: no token input file is edited. `pnpm ds:guard` (G10 no hard-coded colour, G13 every used variable exists) and `pnpm ai:check ServiceTab` verify the CSS against `src/tokens/tokens.css`; computed styles are then compared with the values in this table, including the alpha of the pink highlight.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| `Service Icon` artwork, `418:3134` (Default, Hover) and `418:3129` (Selected); Figma asset `imgServiceIcon`, `http://localhost:3845/assets/f0fb639d82ceba20ce7d44a2a66b17f65f1c347e.png` | Student file `my-assets/icons/typeall.svg` (read; `my-assets/` is read-only for the AI). A 48×48 SVG whose `<rect>` is filled by a pattern holding one 240×216 raster with `transform="translate(-0.313027 -0.238458) scale(0.00694444)"` | 48×48 box in Default and Hover; in Selected the same box carries a 1.5px border, so the artwork renders in the 45×45 padding box. Raster artwork: multicolour, so no `currentColor` and no recoloring in any state. No stroke of its own, no rotation. Crop identical to Figma in all three: 0.00694444 × 240 = 1.6667 = the source's `w-[166.67%]`, × 216 = 1.5 = `h-[150%]`, and −0.313027 / −0.238458 in objectBoundingBox units = `left-[-31.3%]` / `top-[-23.85%]`. Because every value is a ratio of its own box, scaling the SVG from 48 to 45 reproduces the Selected crop exactly. | All three variants that were read use the same `imgServiceIcon` asset. In Selected it is additionally clipped to radius 6 by the source's `overflow-hidden rounded-[6px]` layer. | It never disappears; no variant substitutes another artwork; no state recolors it | Confirmed by the student in chat (Q-05): copy `typeall.svg` into `ServiceTab` |

- How it is copied: unchanged from revision 1. The file's exact geometry is written as SVG JSX in `src/components/ServiceTab/ServiceTabArtwork.tsx` — `<svg width="48" height="48" viewBox="0 0 48 48" fill="none">`, one `<rect width="48" height="48" fill="url(#…)">`, and `<defs>` with the same `<pattern patternContentUnits="objectBoundingBox" width="1" height="1">`, the same `<use … transform="translate(-0.313027 -0.238458) scale(0.00694444)">` and the same `<image width="240" height="216" preserveAspectRatio="none">` with the identical base64 payload. Nothing is simplified, optimised, traced or recoloured. Revision 2 does not touch this file.
- The two deliberate, non-geometric differences recorded in revision 1 stay: the `pattern`/`image` ids are renamed to `ds-service-tab-all-pattern` / `ds-service-tab-all-image` so they cannot collide with another inline SVG, and the `xmlns`/`xmlns:xlink` serialization attributes are dropped because the markup is inline JSX. `xlink:href` becomes the SVG2 `href`.
- The Selected clip is applied in CSS on the icon slot, not by editing the artwork: the SVG's own `overflow: hidden` plus a `border-radius` on it reproduces the source's rounded clip layer without changing one coordinate of the student's geometry.
- Not used: no SVG string in `<img src>`, no `dangerouslySetInnerHTML`, no placeholder, no emoji, no substitute glyph from `Icon`, no downloaded icon, and nothing drawn by the AI. `my-assets/` is not written to.
- The artwork is decorative next to the visible label, so it is `aria-hidden` and `focusable="false"`; the button's accessible name comes from the label text in every state.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `label` | Figma prop `label`, rendered as `418:3136` (Default, Hover) and `418:3135` (Selected) | required, non-empty `string` | Rendered as the visible label and is the button's accessible name. In Selected it renders at weight 590 instead of 400; the text itself never changes. | Read by screen readers as the button name | Confirmed (Q-01, Q-03) |
| `selected` | Figma variant `Status=Selected` is a persistent state, so R02 models it in the API, not as a pseudo-class | `false`; `boolean` | Sets `aria-pressed` **and** adds `ds-service-tab--selected` to the root, which produces the real Selected look: the 1.5px pink border and 6px radius on the icon box, the rgba pink fill behind the artwork, and the Semibold 590 label. Revision 1 carried the accessible state only; revision 2 closes that gap. | Announced by screen readers as a toggle state; the look is not the only signal, so the state is never colour-only | Confirmed (Q-07); the look added per Q-09 |
| `onClick` | Real `<button>`; R04 requires the role to actually work | from `ButtonHTMLAttributes<HTMLButtonElement>` | Fires on a real click, on Enter and on Space. Does not fire when `disabled`. Clicking does **not** toggle `selected` — the parent owns selection (Q-03, Q-07). | Native button activation | Confirmed (Q-03) |
| `disabled` | Kit convention for a clickable control; native attribute required even with no Figma specimen | `false`; `boolean` | Passed to `<button disabled>`; the callback does not fire and the browser leaves it out of the Tab order. No disabled colour is invented, and the new `:hover` rule excludes it so a disabled tab does not light up. | Native | Confirmed (Q-03 option text); the hover exclusion is part of §2 |
| `icon` | Figma prop `icon?: React.ReactNode \| null`; when absent the source renders its own built-in artwork | optional `ReactNode`; falls back to the copied `typeall.svg` artwork | Rendered inside the 48×48 `__icon` slot, which scales a passed `<svg>` to the slot. In Selected the slot's border, radius and pink background still apply, because the source draws them on the slot, not on the artwork. | Decorative: the slot carries no accessible name | Confirmed (Q-05) |
| `type` | Kit convention (`IconButton.tsx` defaults it) | `"button"` | Keeps the part out of any surrounding form's submit path | Native | Confirmed by the kit convention in §3 |
| `className`, `ref`, other native button attributes | `ServiceTabProps extends ButtonHTMLAttributes<HTMLButtonElement>` is the existing same-role convention | `className` optional; `ref` is `HTMLButtonElement` | `className` is appended after `ds-service-tab` and the `--selected` modifier, never replacing them; `ref` reaches the real `<button>` | Native | Confirmed by the kit convention in §3 |
| Not offered | R02: a Figma `State` variant is not a prop | — | No `status`, `state`, `hover`, `focus`, `size` or `variant` prop exists. Hover and focus are CSS pseudo-classes; `selected` is the only state prop, because Selected is the only persistent variant. There is no `size` in the Figma part. | — | Confirmed (Q-02, Q-08, Q-09) |

- No `role="tab"`, no `aria-selected`, no tablist and no arrow-key handling: the student chose a toggle button, not a tab widget, and the group that would own arrow keys is not part of this request. Revision 2 changes none of that.
- Runtime contract: the root element is a real `<button>`, so native focus, activation and `disabled` need no reimplementation. Only `<span>` and `<svg>` elements go inside it; the Selected look is added with a class and CSS, not with new markup layers.

## 9. Q&A와 사용자 결정

Q-01 … Q-08 were asked with `ask_user_question` choices and answered by the student on 2026-12-05
while revision 1 was planned; they are carried forward unchanged because revision 2 does not
reopen them. Q-09 … Q-11 were asked with `ask_user_question` choices and answered by the student
on 2026-12-05 in this chat, after the second import. No answer is invented and none is repeated
here as still unresolved.

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | The Figma name "Service tab" does not match exactly one kit part | New part `ServiceTab` / map onto the shared `Tabs` part, which would need its own plan and `ds:review` scope | Q: new part or mapping? → A: "New part ServiceTab" (chosen in chat) | Answered |
| Q-02 | In revision 1 the three pinks were raw fills with no primitive, so no token could exist and R01 forbade a near colour | Add them as Figma variables, then re-import / build Default only with `scope_nodes: [418:3148]` | Q: how to proceed with the three unmapped colours? → A: "Build the Default state only for now" (chosen in chat). Superseded by Q-09 now that the student has declared all three. | Answered |
| Q-03 | The picture does not say what a click does | Toggle button with `onClick` + `selected`/`aria-pressed` + native `disabled` / a link with `href` / a radio in a group | Q: what does this part do when clicked? → A: "A button that toggles selection" (chosen in chat) | Answered |
| Q-04 | The label and the tile are white, so a coloured band sits behind the part, and it is not inside the component node | Read the parent frame from a link the student sends / `--color-primary` / `--color-shade-02` | Q: what is the real background behind it? → A: "Dark — --color-shade-02 (#222222)" (chosen in chat) | Answered |
| Q-05 | Figma's icon is a raster asset and the kit read no SVG paths; `my-assets/icons/typeall.svg` carries the identical artwork and crop | Copy `typeall.svg` into the part and keep Figma's `icon` slot / copy it with no slot / use another file from `my-assets/icons` | Q: which artwork should the part use? → A: "Copy typeall.svg into ServiceTab" (chosen in chat) | Answered |
| Q-06 | #FFFFFF has three same-value semantic candidates; equal value does not prove equal role | tile `surface` + label `on-primary` / tile `surface-raised` + label `on-primary` / both `surface` | Q: which mapping do you approve? → A: "Tile = surface, label = on-primary" (chosen in chat) | Answered |
| Q-07 | Revision 1's Default-only scope and the toggle-button decision interacted: the Selected looks needed the blocked colours | Keep `selected` + `aria-pressed` with no look yet / leave `selected` out entirely | Q: what should revision 1 do with `selected`? → A: "Keep selected + aria-pressed, no looks yet" (chosen in chat). The looks arrive in revision 2 per Q-09. | Answered |
| Q-08 | Figma has no Focus variant, but a real button needs a visible ring, and `--color-focus-ring` (#222222) is invisible on the #222222 canvas of Q-04 | White ring around the whole part / white ring around the tile only / keep `--color-focus-ring` and accept an invisible ring | Q: which focus ring do you approve? → A: "White ring around the whole part" (chosen in chat) | Answered |
| Q-09 | The student declared and bound all three pinks in Figma and the AI's `--fresh` import added `pink-surface`, `pink-accent` and `pink-highlight`, so revision 1's only blocker is gone and the scope can widen | All three variants, dropping `scope_nodes` so the whole part is faithful / Selected only, leaving the Hover tile colour unused | Q: which Figma variants should revision 2 build? → A: "All three: Default + Hover + Selected" (chosen in chat) | Answered |
| Q-10 | The request called #FCEDED the "Selected surface", but the read facts put it on the Hover tile (`418:3144`) while the Selected tile (`418:3132`) stays #FFFFFF | Follow Figma, so the selected tile stays white and pink-surface is a hover-only colour / also paint the selected tile pink, a deliberate departure recorded as a student decision rather than a Figma fact | Q: which placement do you want? → A: "Follow Figma: white tile when selected" (chosen in chat) | Answered |
| Q-11 | The request mentioned a "pink focus highlight", but Figma has no Focus variant for this part and Q-08 already approved a white ring | Keep the approved white ring, so pink appears only where the design has it / make `:focus-visible` pink with `--color-pink-accent`, which is not from Figma and has lower contrast on the dark band | Q: what should `:focus-visible` use now? → A: "Keep the approved white ring" (chosen in chat) | Answered |

Left out of revision 2 on purpose, so nothing is silently dropped: any disabled look (no Figma
Disabled variant, no disabled colour in the palette), any pressed/`:active` look (no Figma Pressed
variant), a pink focus ring (Q-11 keeps it white), a pink tile in the Selected state (Q-10 follows
Figma), and the unread `Gradient 03` style value, which Figma did not send in either import.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | Root 60 wide with no background of its own; tile 62×62, radius 12, padding 6, background #FFFFFF from `--color-surface`; artwork 48×48 with no border; label 16px / 400 / #FFFFFF from `--color-on-primary`, centred, nowrap, `line-height: normal`; 12px gap; total 60×93 as measured in Figma | Real Storybook iframe with the preview canvas set to `--color-shade-02` (#222222) across the whole canvas, plus `getComputedStyle` on the root, the tile and the label | Filled in after the run |
| 모든 상태·크기 | One size, three real states. Hover: the tile computes to rgb(252, 237, 237) and nothing else changes. Selected: the icon box computes to a 1.5px solid rgb(199, 45, 101) border, a 6px radius, a padding-box background of rgba(241, 164, 164, 0.2), and the label to weight 590 — while the tile stays rgb(255, 255, 255). No `:active` rule exists and no fake static cell stands in for an event. | Read `ServiceTab.css` for the pseudo-class and modifier set; a real Playwright pointer hover followed by computed-style assertions; `selected: true` plus computed-style assertions; compare every number with §5 and §6 | Filled in after the run |
| 아이콘과 노출 조건 | The artwork renders in every state with the source crop; the DOM carries the same `viewBox`, `pattern` transform and `image` size as `my-assets/icons/typeall.svg`; in Selected it is clipped to a 6px radius inside the 1.5px border and renders at 45×45; no `<img src>` SVG string, no placeholder | Compare the rendered DOM and a screenshot against the student file in all three states; confirm the artwork is visible on the dark canvas and inside the tile | Filled in after the run |
| 클릭·입력·선택 등 기능 | A real click calls `onClick` once; Enter and Space activate; `selected` publishes `aria-pressed` and adds the `--selected` modifier; clicking does not toggle `selected` by itself | `play` with `fn()`, `userEvent.click`, `userEvent.keyboard`, `expect(…).toHaveBeenCalledTimes(1)`, an `aria-pressed` assertion and a class assertion; `pnpm ai:verify ServiceTab` in real Chromium | Filled in after the run |
| disabled / Tab / Focus | `disabled` stops the callback, removes the Tab stop and shows no hover colour; one Tab stop lands on the button and shows a 2px #FFFFFF ring around the whole part with a 2px offset in every state, including Selected | `play` with `userEvent.tab`, `toHaveFocus`, `toBeDisabled`, `not.toHaveBeenCalled`; a real Playwright pointer/keyboard pass for the computed `outline-*` values and for the tile background of a disabled tab under the pointer | Filled in after the run |
| Nested parts identity | No kit part is imported, so no child `data-testid` is expected inside the root | `pnpm ai:verify ServiceTab` (the nested-part DOM check runs against the approved table in §4, which has no rows) | Filled in after the run |
| Nested part → composite callback | Not applicable: the approved Nested parts table has no kit part | Read the approved table in §4 | Filled in after the run |
| 공통 규칙 및 기존 사용처 | No hard-coded colour, CSS named colour or `color-mix` in the new CSS — in rules or in comments; every used variable exists in `src/tokens/tokens.css`; only `ds-service-tab*` classes; no existing consumer broken by the added Selected look | `pnpm ai:check ServiceTab`, `pnpm typecheck`, `pnpm ds:guard` (G10, G13 and the rest), `git status` for the change list | Filled in after the run |

- Story list planned: `Default` (play: click calls `onClick`, Tab shows the white ring), `Hover` (play: a real pointer hover, then the tile's computed background is asserted — an event story, not a painted static cell), `Selected` (`selected: true`; play: `aria-pressed`, the modifier class, and the computed border colour/width/radius, icon-box background and label weight), `Disabled` (play: `toBeDisabled`, the callback is not called, and no hover colour appears), `Focus` (play: `userEvent.tab`, `toHaveFocus`, then the computed `outline-*` values). `tags: ["autodocs"]`, `title: "Components/ServiceTab"`.
- Revision 1's `AriaPressed` story is replaced by `Selected`, which asserts the same accessible state and the look that now belongs to it; keeping both would be a duplicate cell for one state.
- No Matrix story: Hover is a pseudo-class, so a matrix cell for it could only be a fake static state. The three states are separate real event/prop stories instead, as the work card requires.
- Preview background: the decorator fills the whole canvas with `var(--color-shade-02)` so the white tile, the pink tile and the white label are all seen against the real parent colour. It is story chrome only; `ServiceTab.css` never paints a canvas.
- Commands the AI runs: `pnpm ai:check ServiceTab`, `pnpm ai:verify ServiceTab`, `pnpm typecheck`, `pnpm ds:guard`. Command results and the visual comparison against the source are reported separately, and no check that was not run is reported as passed.

## 11. 사용자 검토

- Student decisions recorded: Q-01 … Q-11 in §9, all chosen in chat on 2026-12-05. Nothing is left for the student to decide in this revision.
- Revision to approve: 2, covering all three variants of node `418:3150` with no `scope_nodes` line.
- Conditions before implementation: the student chooses "Approve revision 2" (or types it); then the AI changes only the `status:` line and edits the three files in §1.
- Known limits of this revision, stated so approval is informed: no disabled look, no pressed look, the focus ring stays white rather than pink (Q-11), the selected tile stays white rather than pink (Q-10), and `Gradient 03` is still unread because Figma never sent its value. The three pink colours are referenced as primitives with no semantic role, on the kit's own instruction (§1); if `pnpm ds:guard` rejects that, the AI stops and reports instead of working around it.
- Outcome state after the checks pass: `READY_FOR_REVIEW` — the student's own visual and behaviour review in Storybook is still required.

## 12. revision 3 — 라벨별 기본 아트웍(type* 아이콘)

> 작성 근거: 2026-12-07 학생 채팅/메시지(Home2.png 대조): "5개 서비스 탭이 서로 다른 아이콘을 써야 한다(현재 5개 모두 같은 아트웍)". 증거: `my-docs/inbox/Home2.png`의 탭 행(All=지구, Homes=집, Hotels=침대, Experience=풍선, Services=벨 래스터).

### 12.1 사실과 제안

- 현재 사실: `ServiceTab.tsx`는 `icon` prop이 없으면 모든 라벨에 같은 `ServiceTabArtwork`(typeall 래스터)를 그린다. 페이지 스펙은 ReactNode prop을 JSON으로만 전달할 수 있으므로 `icon` 슬롯을 페이지에서 채울 수 없다(Home 계획 Q-02 기록).
- 제안: `icon` prop이 없을 때 라벨→Icon name 매핑으로 기본 아트웍을 선택. 매핑: All→`typeall`, Homes→`typehomes`, Hotels→`typehotels`, Experiences→`typeexperiences`, Services→`typeservices`. 매핑에 없는 라벨은 기존 `ServiceTabArtwork`로 폴백.
- 렌더: 슬롯 안에 `<Icon name={mapped} decorative />`. Icon의 크기 클래스(md=16px)를 슬롯이 덮어쓴다: `.ds-service-tab__icon > svg { width: calc(var(--spacing) * 12); height: calc(var(--spacing) * 12); }`(48×48, layout 토큰만).
- 의존: Icon 계획 revision 4(2026-12-07 작성)가 이 다섯 name을 검토 범위에 추가. Icon revision 4 승인+학생 검토 뒤에 이 revision을 구현한다.
- prop·상태·ARIA 계약 변경 없음(`selected`/`aria-pressed`/포커스 링은 revision 2 그대로). 검토 범위 조합도 동일하며 시각만 바뀌므로 학생 재검토가 필요하다.

### 12.2 검증 계획

- `ServiceTab.stories.tsx`의 Default/Selected 스토리가 다섯 라벨을 나란히 렌더하도록 확장(기존 계약 유지). play: 각 탭 내부 svg의 viewBox가 매핑된 Icon glyph와 일치(typeall/typehomes/… 패턴 id), 슬롯 computed 크기 48×48.
- 명령: `pnpm ai:check ServiceTab`, `pnpm ai:verify ServiceTab`, `pnpm typecheck`, `pnpm ds:guard`. 이후 학생 `pnpm ds:review ServiceTab`.

### 12.3 Q&A

| 질문 ID | 결정 항목 | 학생 답 | 상태 |
|---|---|---|---|
| Q-12 | 5개 탭이 같은 아트웍을 보여주는 문제 | 라벨→type* Icon 매핑으로 기본 아트웍 교체(학생 명시 요청 2026-12-07) | 해결(제안 승인 대기) |
