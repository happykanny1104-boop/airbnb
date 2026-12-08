---
kind: component
component: Button
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/BTfuUQDlhvqCg4wyDWH36l/testing-Airbnb-UI-Kit--Community---Copy-?node-id=812-1056&m=dev
facts_complete: true
open_questions: 0
---

# Button 컴포넌트 구현 계획

> 결과 상태: 검토 대기(revision 1). 학생의 명시 요청(2026-12-08, Booking2.png의 검은 Next 버튼)으로 작성. 이 계획의 구현 승인은 별도로 기다린다.

## 1. 요청과 적용 규칙

- 요청: 2026-12-08 학생 메시지 수정 3번 — Step 1의 "Next"를 fullWidth pink가 아닌 compact dark/black 버튼(78×48, 배경 #222222, 흰 글자)으로. 증거: `my-docs/inbox/Booking2.png`(zoom: 검은 rounded rect, 흰 bold label, 우측 정렬) + Figma 노드 812:1056(`pnpm ds:figma` 2026-12-08, Added: fills-tertiary #F2F2F2 + text style) + 학생 메시지 값(#222222 / white).
- 공통 규칙: `docs/ai-component-workflow.md` v1.0 R01~R09. 필수 스펙: `docs/ai-design-system-spec.md` v1.1. 템플릿: `docs/templates/component-plan.md`.
- 현재 사실(읽기 근거 `src/components/Button/Button.tsx`, `Button.css`): variant primary/secondary/outline/tertiary, size l/m/s(min-height 40/32/28), hasIcon boolean. 카탈로그 검토 범위는 hasIcon:false 조합만(페이지 계획 Q-26).
- 대상 코드·토큰 기준: `src/tokens/tokens.css` 2026-12-08(`pnpm ds:figma` 812:1056 재빌드 후).

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | starter baseline(components.baseline.json "Button") + 페이지들의 CTA | 기존 역할 유지. 새 variant/size만 추가 | 학생 요청 2026-12-08 |
| 누를 수 있는 영역 | `<button>` 전체 | 변경 없음 | starter 그대로 |
| 클릭/선택/열림 동작 | 페이지가 onClick 소유 | 변경 없음 | starter 그대로 |
| 키보드·포커스 범위 | 전역 `:focus-visible` ring(primary) | inverse도 전역 ring 유지 | starter 그대로 |
| disabled 동작 | native disabled + text-disabled | 변경 없음 | starter 그대로 |

## 3. 기존 부품과 변경 범위

- 기존 사용처: Home(show-more tertiary, search IconButton 아님), Detail(tertiary/secondary), Booking(next primary, change secondary). 새 값은 opt-in이라 기존 computed 값 불변.
- 변경할 파일: `src/components/Button/Button.tsx`(union 2값), `Button.css`(variant inverse, size xl), `Button.stories.tsx`(Inverse story).
- 영향: 없음(기존 variant/size 코드 경로 변경 없음).

## 4. Nested parts

- 없음. Button은 자식을 label로만 렌더한다(confirmed absence: Button.tsx children-only).

## 5. 상태·크기 목록

| 조합 | 읽기 근거 | 상태 | 적용 영역 | 기본과 다른 값 | 아이콘 | API/CSS | 확정 |
|---|---|---|---|---|---|---|---|
| {"variant":"inverse","size":"xl","hasIcon":false} | Booking2.png zoom + 학생 메시지 78×48 | default/hover/active/focus | label 전체 | 배경 surface-inverse, 글자 text-inverse, min-height 48 | 없음 | `.ds-button--inverse`, `.ds-button--xl` | 학생 요청 2026-12-08 |

- hover/active: 팔레트에 #222222보다 어두운 primitive가 없음(shade-02가 가장 어두움, tokens.css). 따라서 hover/active는 rest fill 유지 — 추론이 아닌 팔레트 사실. 기록된 차이.
- Figma에 없는 조합: inverse의 disabled 원본 없음 → native disabled 기존 규칙만 유지.

## 6. 색·토큰 대응

| 요소/상태 | 원본 값 | primitive | semantic | CSS 해석 | 일치 | 비고 |
|---|---|---|---|---|---|---|
| inverse rest 배경 | #222222 | shade-02 | surface-inverse | var(--color-surface-inverse) | 예 | tokens rev 4 역할(Home2 칩과 동일 값) |
| inverse label | #FFFFFF | shade-01 | text-inverse | var(--color-text-inverse) | 예 | tokens rev 3 역할 |
| inverse focus ring | — | shade-02 | focus-ring | 전역 ring 유지 | 예 | 기존 |

- 새 token 없음. #222222/#FFFFFF 모두 기존 역할.

## 7. 원본 아이콘·asset

- 없음(hasIcon:false 조합만).

## 8. 공개 API

| prop | 근거 | 기본값·허용값 | 동작 | 키보드/disabled | 확정 |
|---|---|---|---|---|---|
| variant | 학생 요청 2026-12-08 | +"inverse" | 검은 표면 CTA | 기존 | 학생 요청 |
| size | 학생 요청 78×48 | +"xl"(min-height spacing*12=48) | compact 높이 | 기존 | 학생 요청 |

## 9. Q&A

| 질문 ID | 미확정 항목 | 선택지/영향 | 학생 답 | 상태 |
|---|---|---|---|---|
| Q-B01 | inverse의 hover/active 색 원본 없음 | 팔레트에 더 어두운 값이 없어 rest fill 유지(기록된 차이) vs 임의 어두운 색 발명(규칙 위반) | rest fill 유지 — 학생 2026-12-08 "Part revisions + page 23" 범위 선택 포함 | 해결 |

## 10. 검증 계획

| 확인 대상 | 기대 | 방법 | 증거 |
|---|---|---|---|
| inverse rest | computed background #222222, color #FFFFFF | story computed style | ai:verify |
| xl 높이 | min-height 48px | computed style | ai:verify |
| 기존 4variant×3size 불변 | computed 값 동일 | 회귀 story | ai:check/ai:verify |
| focus/disabled | 전역 ring, native disabled | 키보드 Tab | play |

- 필수 명령: `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard` → 학생 `pnpm ds:review Button`.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: 학생 메시지 2026-12-08(7개 수정 목록) + 채팅 선택 "Part revisions + page 23".
- 승인한 revision: (대기)
- 구현 전에 남은 조건: 학생의 revision 1 승인 선택.

## 12. revision 2 — muted(연회색 fill) variant (2026-12-08)

> 작성 근거: 학생 메시지 2026-12-08(Detail 페이지 시각 수정 — "Give 'Show more' its light-gray background fill") + `my-website/figma/Detail.layers.xml` 노드 812:11236 "Link - Show more about this place" 132.21875×48(내부 text 80×20, x=26 y=12 → padding-inline 26, 높이 48) + `my-website/figma/Detail.png`(연회색 rounded box) + 학생 채팅 선택 2026-12-08: Q-60 "Reuse the gray token, defer the gradient", Q-61 "Revise Button, Card and Link together". Figma 노드 링크: 812-11236.

| 변경 | 값 | 근거 |
|---|---|---|
| variant + `"muted"` | background `var(--color-fill-tertiary)`, color `var(--color-text)`, border-color transparent | fill-tertiary = #F2F2F2(tokens rev 5, 노드 812:1056에서 import). 학생 Q-60 선택으로 회색 값 확정 |
| muted padding-inline | `calc(var(--spacing) * 6.5)` = 26px | Figma 812:11236: text x=26, box 132.22 = 26+80+26. 4px 배수 아님 → 학생 Q-B02 답으로 확정 |
| 높이 | 기존 `size:"xl"`(min-height spacing*12 = 48) 재사용 | Figma box 높이 48 |
| hover/active | rest fill 유지 | Figma에 muted 상태 원본 없음. 팔레트에 #F2F2F2보다 어두운 회색 primitive가 바인딩돼 있지 않음(revision 1 Q-B01 선례). 기록된 차이 |
| radius | 기존 `var(--radius-md)` 유지 | 새 값 없음 |

- 기존 5 variant(primary/secondary/outline/tertiary/inverse) × 4 size 계약은 모두 불변. muted는 opt-in이라 기존 사용처(Home/Detail/Booking) computed 값 불변.
- 추가 검토 범위 combo 1개: `{"variant":"muted","size":"xl","hasIcon":false}` × states `["default","hover","active","focus"]`.
- 스토리: Muted(computed background = fill-tertiary #F2F2F2, color = text, border 없음, min-height 48, padding-inline 26).
- 명령: `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard` → 학생 `pnpm ds:review Button`(학생 전용).
- 페이지 연결: Detail `show-more`가 `variant:"muted" size:"xl"` 사용(페이지 계획 revision 28).

| 질문 ID | 미확정 항목 | 선택지/영향 | 학생 답 | 상태 |
|---|---|---|---|---|
| Q-B02 | Figma padding-inline 26px는 키트의 4px 배수 규칙(my-docs/inbox 규칙)에 맞지 않음 | 26px 정확(calc(var(--spacing) * 6.5), box 132.22 일치) vs 24px(box 128, 4.2px 차이 기록) vs 기존 16px 유지(box 112) | 26px 정확 — 학생 2026-12-08 채팅 선택 "26px exact, as in Figma" | 해결 |
