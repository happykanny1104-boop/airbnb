---
kind: component
component: Card
revision: 11
status: approved
source_kind: figma
source_url: https://www.figma.com/design/BTfuUQDlhvqCg4wyDWH36l/testing-Airbnb-UI-Kit--Community---Copy-?node-id=421-8479
facts_complete: true
open_questions: 0
---

# Card 컴포넌트 구현 계획

> 결과 상태: 검토 대기(revision 1). 학생의 명시 요청(2026-12-07, Home2.png 대조)으로 작성. 이 계획의 구현 승인은 별도로 기다린다.

## 1. 요청과 적용 규칙

- 요청: 2026-12-07 학생 메시지 "Home2.jpg와 더 가깝게" — (a) 목록 카드의 회색 사진 placeholder 박스 + 우상단 하트 + 하단 중앙 페이지네이션 점, (b) 예약 카드의 좌측 회색 썸네일 + 우측 텍스트 행, (c) 검색 바를 감싸는 흰색 표면 컨테이너. 증거: `my-docs/inbox/Home2.png`(학생이 2026-12-07 추가).
- 공통 규칙: `docs/ai-component-workflow.md` v1.0 R01~R09. 필수 스펙: `docs/ai-design-system-spec.md` v1.1. 템플릿: `docs/templates/component-plan.md`.
- 현재 사실(읽기 근거 `src/components/Card/Card.tsx`, `Card.css`): Card는 `children`만 받는 표면 컨테이너. `display:flex; flex-direction:column; gap: spacing*2; padding: spacing*4; border thin solid color-border; radius-lg; background surface-raised; shadow-sm`. 검토 범위: `[{"props":{},"states":["default","focus"]}]`(카탈로그 2026-12-07).
- 카탈로그 제약: 페이지 스펙의 props는 JSON 값만 전달하므로 ReactNode 슬롯 prop은 페이지에서 쓸 수 없다. 따라서 슬롯은 **자식 순서 규약**으로만 표현한다.

## 2. 추가 API와 자식 규약(AI 제안, 학생 승인 대기)

| prop | 허용값·기본값 | 동작 |
|---|---|---|
| variant | "surface"(기본) \| "plain" | plain은 border·shadow·padding·background 없음(목록 카드처럼 사진+텍스트만 쌓는 투명 카드) |
| layout | "column"(기본) \| "row" | row는 media 박스를 좌측 고정 썸네일(96×72, radius-md)로 두고 나머지 자식을 우측 열로 쌓음(예약 카드) |
| media | undefined(기본) \| "placeholder" | 회색 미디어 박스 렌더. 배경 `var(--color-fill-secondary)`, radius-md, 목록(layout column)에서는 비율 4:3 |
| mediaAction | boolean(기본 false) | true 이고 media 설정 시 **첫 자식**을 미디어 박스 우상단 액션 슬롯(하트 IconButton)으로 소비. false 이면 미디어 박스는 순수 placeholder(예약 썸네일) |
| mediaDots | number(기본 0) | >0 이면 미디어 박스 하단 중앙에 그 개수의 점(span) 렌더. 점 색 `var(--color-surface-raised)`, 첫 점만 진하게(`var(--color-surface)`) |
| headRow | boolean(기본 false) | true 이면 미디어 슬롯 다음 첫 두 자식을 한 행(space-between)으로 배치(제목 좌측, 평점 우측) |
| bodyDirection | "column"(기본) \| "row" | body 컨테이너의 방향. row는 align-items center + gap spacing*3(검색 바처럼 필드를 한 행으로) |

- 자식 규약: `mediaAction:true` + `media` 설정 시 첫 자식이 미디어 박스 우상단 액션 슬롯이다. 나머지 자식은 본문 영역에 순서대로 쌓인다. `layout:"row"` + `media` 에서 미디어 박스는 좌측 썸네일(96×72)이 되며, 예약 카드는 `mediaAction:false`로 액션 없이 쓴다.
- 색·반지름·간격은 semantic/layout 토큰만 사용(G1). 새 토큰 없음. 점·회색 박스는 기존 `fill-secondary`·`surface-raised`·`surface` 역할만 쓴다.
- 클릭·선택·disabled·키보드 계약 추가 없음. 하트 클릭은 부모 페이지가 소유(기존 IconButton). Card 자체 이벤트 없음.

## 3. 검토 범위(승인 후 학생 ds:review 대상)

| 조합 | states |
|---|---|
| {"variant":"surface","layout":"column"} | default, focus |
| {"variant":"plain","layout":"column","media":"placeholder","mediaDots":5,"headRow":true} | default, focus |
| {"variant":"surface","layout":"row","media":"placeholder"} | default, focus |
| {"variant":"surface","layout":"row","bodyDirection":"row"} | default, focus |
| {"variant":"plain","layout":"row","bodyDirection":"row"} | default, focus |
| {"variant":"plain","layout":"column","headRow":true} | default, focus |
| {"variant":"plain","layout":"column","mediaAction":false,"headRow":false,"bodyDirection":"column"} | default, focus |
| {"variant":"plain","layout":"column"} | default, focus |

## 4. 스토리·검증 계획(승인 후 구현)

- `Card.stories.tsx`에 Surface(기존), Listing(plain+media+dots+headRow, 하트 IconButton 첫 자식), Reservation(surface+row+media), SearchSurface(surface+row, Text 자식들) 스토리 추가. play: 미디어 박스 computed background = fill-secondary, 점 개수, 액션 자식의 위치(미디어 박스 내부 우상단), row에서 썸네일 크기 96×72, plain은 border/shadow 없음.
- 명령: `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard`. 이후 학생이 `pnpm ds:review Card`(학생 전용).
- 페이지 사용은 새 검토 범위가 카탈로그에 반영된 뒤 Home 계획 revision에서 연결한다.

## 5. Q&A

| 질문 ID | 결정 항목 | 학생 답 | 상태 |
|---|---|---|---|
| Q-C01 | Home2.png의 목록/예약/검색 바 구조를 기존 Card 하나로 표현할 수 없음 | 위 prop 5개와 자식 규약으로 Card를 확장(학생의 명시 요청 2026-12-07) | 해결(제안 승인 대기) |
| Q-C02 | 예약 썸네일은 액션 자식 없이 회색 박스만 필요(revision 1 규약과 충돌) | `mediaAction` boolean 추가: true 일 때만 첫 자식을 액션 슬롯으로 소비 | 해결(제안 승인 대기) |
| Q-C03 | revision 2의 row 레이아웃에서 미디어 외 자식들이 가로로 흩어짐(2026-12-07 compare에서 확인) | `layout:"row"` 일 때 미디어 외 자식을 `.ds-card__body` 열 컨테이너로 감싼다(column gap spacing*2). prop·검토 범위 조합 변경 없음(시각만 변경 → 학생 재검토) | 해결(제안 승인 대기) |
| Q-C04 | revision 3의 body 열 컨테이너 때문에 검색 바(surface+row)의 필드들이 세로로 쌓임(2026-12-07 compare에서 확인) | `bodyDirection?: "column"(기본) \| "row"` 추가. row일 때 body는 align-items center + gap spacing*3의 행 컨테이너. 검색 바는 bodyDirection:"row", 예약 카드는 기본 column | 해결(제안 승인 대기) |
| Q-C05 | Detail 페이지가 plain+row(bodyDirection row)와 plain+headRow 조합을 필요로 함(2026-12-07, Detail2.png) | 검토 범위에 두 조합 추가(코드 변경 없음, 범위 확장만). 스토리 PlainRow·PriceRow로 검증 | 해결(제안 승인 대기) |
| Q-C06 | revision 5 검토가 plain+column(headRow false, media 없음) 조합을 기록하지 않아 Detail의 좌측 컬럼/feature body/sleep 카드가 BLOCKED_CATALOG | 해당 조합을 검토 범위에 추가(코드 변경 없음). 스토리 PlainColumn으로 검증 | 해결(제안 승인 대기) |

## 6. revision 7 — divided hairlines와 highlight 변형 (2026-12-08)

> 작성 근거: 학생 메시지 2026-12-08(Booking2.png의 7개 시각 수정 중 4·5번)과 `my-docs/inbox/Booking2.png` zoom 대조. Summary 카드 내부 구분선(Free cancellation/Dates/Guests/Price details/Total 사이)과 Step 1의 세 결제 옵션 사이 구분선, 그리고 Rare-find 배너의 pink 표면+radius는 기존 공개 API로 표현 불가(Q-37 기록 차이). 학생은 2026-12-08 채팅에서 "Part revisions + page 23"을 선택해 부품 개정 경로를 확정. 색 근거: `pnpm ds:figma` 2026-12-08(노드 812:12363, 812:1056) + tokens.md revision 5의 `surface-highlight`(pink-surface #FCEDED).

| prop / 값 | 허용값·기본값 | 동작·색 |
|---|---|---|
| divided | boolean(기본 false) | true 이면 body 자식 사이(head row 포함, 첫 자식 제외)에 1px hairline `var(--color-border)`를 border-top으로 넣는다. 카드 outline과 같은 역할(border = "dividers and card outlines", tokens rev 1 근거). padding·gap 변경 없음 |
| variant | +"highlight" | 배경 `var(--color-surface-highlight)`, border·shadow 없음, radius-lg 유지, padding `calc(var(--spacing) * 3)`. bodyDirection row와 함께 배너처럼 한 행 중앙 정렬 |

- 기존 surface/plain·media·headRow·bodyDirection 계약은 모두 그대로. 새 값은 opt-in이라 기존 사용처(Home/Detail/Booking의 기존 조합) computed 값 불변.
- 배너 높이: 원본 390×48 against padding 12 + body-sm 줄높이 ≈ 45px. 3px 차이는 기록된 차이(페이지 CSS는 layout-only라 패딩 보정 불가).
- 추가 검토 범위 combo 2개: `{"variant":"surface","layout":"column","divided":true}` × states default/focus, `{"variant":"highlight","layout":"row","bodyDirection":"row"}` × states default/focus.
- 스토리: Divided(summary 형태 자식 5개, hairline 개수·색 computed), Highlight(pink 배경 computed = surface-highlight, border 없음).
- 명령: `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard` → 학생 `pnpm ds:review Card`.

| 질문 ID | 결정 항목 | 학생 답 | 상태 |
|---|---|---|---|
| Q-C07 | 구분선·배너 tint는 페이지 CSS(layout-only)로 불가 → 부품 개정 필요(Q-37) | 학생 2026-12-08 "Part revisions + page 23" 선택 → revision 7로 divided·highlight 추가 | 해결(제안 승인 대기) |
| Q-C08 | 배너 패딩(12)으로 원본 48px 대비 ≈45px | padding spacing*3 유지, 3px 차이는 기록된 차이 | 해결(제안 승인 대기) |

## 8. revision 8 — 목록 미디어 비율·색, 점 색, row body 세로 구분선, 동일 폭 슬롯 (2026-12-08)

> 작성 근거: 학생 메시지 2026-12-08(Home compare 대조 수정 항목 1·2·3번) + `my-docs/inbox/Home2.png` zoom(2026-12-08) + `my-website/figma/Home.layers.xml`(Card instance 303.5×387, `Your reservations` frame 767:348 = 1513×165). 색 역할은 tokens.md revision 6(학생이 2026-12-08 채팅에서 승인)의 `fill-media`(neutral-06 #B0B0B0)과 `fill-dot`(neutral-03 #DDDDDD).

| 변경 | 값 | 근거 |
|---|---|---|
| `.ds-card__media`(column) aspect-ratio | `4 / 3` → `303 / 287` | Figma Card 303.5×387에서 미디어 영역 303×287(학생 1.1 "303 × 287 frame proportions") |
| `.ds-card__media` background | `var(--color-fill-secondary)` → `var(--color-fill-media)` | 학생 1.2 "Neutral 06 (not Neutral 03 and not the overly light gray)" |
| `.ds-card__dot` background | `var(--color-surface-raised)` → `var(--color-fill-dot)` | 학생 1.2 "remaining four dots … Neutral 03 (not all white)" |
| `.ds-card__dot--active` background | `var(--color-surface)` 유지 | 학생 1.2 "first dot on the left must be white" |
| row 미디어 썸네일 | 96×72 → 108×72(`spacing*27` × `spacing*18`) | Home2 zoom 측정 ≈107.5×70.5(예약 카드 썸네일) |
| divided + `bodyDirection:"row"` | body 자식 사이 **세로** hairline: `border-inline-start: var(--border-width-thin) solid var(--color-border)` + `padding-inline-start: calc(var(--spacing) * 6)`; 그 자식에는 border-top/padding-top 없음 | 학생 2 검색 바 세로 구분선(Home2 zoom: 슬롯 4개 사이 짧은 세로 선) |
| 새 prop `bodyEqual` (boolean, 기본 false) | true 이면 `.ds-card__body--row`의 Card 자식만 `flex: 1 1 0; min-width: 0`(동일 폭 슬롯). Card 아닌 자식(검색 IconButton)은 자기 크기 유지 | 학생 2 "slots ~303.25 Fill × 63 Hug" 4등분 |

- 기존 계약 불변: variant/layout/media/mediaAction/mediaDots/headRow/bodyDirection/divided(column)은 opt-in 새 값 없이는 computed 그대로. 실제 영향 사용처: Home seoul-grid(비율·색·점), Home reservations(row 썸네일), Home search(새 prop 2개). Detail·Booking은 column media·row 썸네일·bodyEqual·row divided를 쓰지 않으므로 computed 불변.
- 추가 검토 범위 combo 3개: `{"variant":"plain","layout":"column","media":"placeholder","mediaDots":5,"headRow":true}`(색·비율 변경 재검토), `{"variant":"surface","layout":"row","bodyDirection":"row","divided":true,"bodyEqual":true}` × default/focus, `{"variant":"surface","layout":"row","media":"placeholder"}`(썸네일 108×72 재검토).
- 스토리: Listing(media computed background = fill-media, aspect-ratio 303/287, 점 5개 중 첫 점 surface·나머지 fill-dot), SearchBar(슬롯 4개 동일 폭 + 세로 hairline 3개 + 버튼 앞 구분선 없음), Reservation(썸네일 108×72, body 열 좌측 정렬).
- 명령: `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard` → 학생 `pnpm ds:review Card`(학생 전용).

| 질문 ID | 결정 항목 | 학생 답 | 상태 |
|---|---|---|---|
| Q-C09 | 미디어 비율·색·점 색은 페이지 CSS(layout-only)로 불가 → 부품 개정 | 학생 메시지 2026-12-08(항목 1)이 근거 → revision 8 | 해결(제안 승인 대기) |
| Q-C10 | 검색 바 4등분·세로 구분선 표현 수단 | divided의 row 대응 + 새 prop bodyEqual(opt-in) | 해결(제안 승인 대기) |
| Q-C11 | 예약 썸네일 크기(Home2 측정 107.5×70.5) | spacing 배수 108×72로 기록, 0.5px 차이는 기록된 차이 | 해결(제안 승인 대기) |

## 9. revision 9 — 검토 범위 확장만: plain + row + media (2026-12-08)

> 작성 근거: `pnpm ds:page docs/plans/pages/Airbnb.md`(revision 25)가 `BLOCKED_CATALOG: the props/states of Card/reservation-1-row are outside what the human review covered`로 멈춤. 예약 카드의 내부 행은 `{"variant":"plain","layout":"row","media":"placeholder"}` 조합을 쓰는데 revision 8의 검토 범위에는 row+media 조합이 `surface`만으로 기록돼 있음. 코드·CSS·API 변경 **없음**(revision 8 구현 그대로). 범위 확장만.

- 추가 검토 범위 combo 1개: `{"variant":"plain","layout":"row","media":"placeholder","mediaAction":false,"headRow":false,"bodyDirection":"column","divided":false,"bodyEqual":false}` × states `["default","focus"]`.
- 스토리: ReservationRow(plain + row + media: 테두리/그림자 없음 + 좌측 108×72 썸네일 + 우측 body 열 좌측 정렬)를 추가해 검토 화면에 노출.
- 기존 11개 combo와 computed 값은 모두 불변(코드 변경 없음).
- 명령: 학생 승인 → 스토리 1개 추가 → `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck` → 학생 `pnpm ds:review Card`(학생 전용) → 페이지 revision 25 생성 재시도.

| 질문 ID | 결정 항목 | 학생 답 | 상태 |
|---|---|---|---|
| Q-C12 | reservation-1-row의 plain+row+media 조합이 검토 범위 밖 → BLOCKED_CATALOG | 코드 변경 없는 범위 확장(revision 9) + 스토리 ReservationRow | 해결(제안 승인 대기) |

## 10. revision 10 — muted(연회색 배너) variant (2026-12-08)

> 작성 근거: 학생 메시지 2026-12-08(Detail 페이지 시각 수정 — "style the 'Some info has been automatically translated. Show original' banner (653 width, 83 height Hug) with its light-gray background fill") + `my-website/figma/Detail.layers.xml` 노드 812:11223(653×83) = 812:11224(653×1 hairline) + 812:11225(653×82 회색 box), 내부 812:11226(653×50, y=32) → 812:11227(x=16, w=621 = 653−32, h=18) → padding-inline 16 / padding-block 32 + `my-website/figma/Detail.png`(회색 배너) + 학생 채팅 선택 2026-12-08: Q-60, Q-61. Figma 노드 링크: 812-11225.

| 변경 | 값 | 근거 |
|---|---|---|
| variant + `"muted"` | background `var(--color-fill-tertiary)`, border none, box-shadow none, radius-lg 유지 | fill-tertiary = #F2F2F2(tokens rev 5, 노드 812:1056). 학생 Q-60 선택 |
| muted 위 hairline | `border-top: var(--border-width-thin) solid var(--color-border)` | Figma 812:11224 = 653×1 hairline이 회색 box 바로 위. border 역할 = "dividers and card outlines"(tokens rev 1) |
| muted padding | `calc(var(--spacing) * 8) calc(var(--spacing) * 4)` = 32 / 16 | 812:11225 높이 82 = 32+18+32, 812:11227 x=16·w=621 = 653−32 |
| hover/active | 없음(컨테이너) | Card는 이벤트 없음(revision 1 계약) |

- 기존 surface/plain/highlight + media/headRow/bodyDirection/divided/bodyEqual 계약은 모두 불변. muted는 opt-in이라 기존 사용처 computed 값 불변.
- 추가 검토 범위 combo 1개: `{"variant":"muted","layout":"row","bodyDirection":"row"}` × states `["default","focus"]`.
- 스토리: TranslationBanner(muted row: computed background = fill-tertiary #F2F2F2, border-top 1px color-border, border/그림자 없음, padding 32/16).
- 명령: `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard` → 학생 `pnpm ds:review Card`(학생 전용).
- 페이지 연결: Detail `translation` Card가 `variant:"muted"` 사용(페이지 계획 revision 28).

| 질문 ID | 결정 항목 | 학생 답 | 상태 |
|---|---|---|---|
| Q-C13 | 배너 회색 fill·위 hairline은 페이지 CSS(layout-only)로 불가 → 부품 개정 필요 | 학생 2026-12-08 Q-60/Q-61 선택 → revision 10으로 muted 추가 | 해결(제안 승인 대기) |

## 11. revision 11 — 검토 범위 확장만: plain + row + row body + divided (2026-12-08)

> 작성 근거: 페이지 계획 revision 28이 Detail의 award-right(4.98+별 / 세로 hairline / 487+Reviews)에 `{"variant":"plain","layout":"row","bodyDirection":"row","divided":true,"bodyEqual":false}` 조합을 필요로 함. 2026-12-08 학생 ds:review Card(revision 10)의 검토 범위에는 divided:true가 `bodyEqual:true`(검색 바)와 `surface column`(summary) 조합으로만 기록돼 있어 `pnpm ds:page`가 BLOCKED_CATALOG로 멈춘다. 코드·CSS·API 변경 **없음**(revision 10 구현 그대로). 범위 확장만.

- 추가 검토 범위 combo 1개: `{"variant":"plain","layout":"row","mediaAction":false,"headRow":false,"bodyDirection":"row","divided":true,"bodyEqual":false}` × states `["default","focus"]`.
- 스토리: AwardScoreRow(plain + row + row body + divided: 좌우 두 Card 자식 사이 세로 hairline 1개 + 자식 padding-inline-start 24, bodyEqual 없음 → 자식 너비 자연폭)를 추가해 검토 화면에 노출.
- 기존 13개 combo와 computed 값은 모두 불변(코드 변경 없음).
- 명령: 학생 승인 → 스토리 1개 추가 → `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck` → 학생 `pnpm ds:review Card`(학생 전용) → 페이지 revision 28 생성 재시도.

| 질문 ID | 결정 항목 | 학생 답 | 상태 |
|---|---|---|---|
| Q-C14 | award-right의 plain+row+row+divided(bodyEqual false) 조합이 검토 범위 밖 → BLOCKED_CATALOG | 코드 변경 없는 범위 확장(revision 11) + 스토리 AwardScoreRow | 해결(제안 승인 대기) |
