---
kind: component
component: Link
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/BTfuUQDlhvqCg4wyDWH36l/testing-Airbnb-UI-Kit--Community---Copy-?node-id=812-1056&m=dev
facts_complete: true
open_questions: 0
---

# Link 컴포넌트 구현 계획

> 결과 상태: 검토 대기(revision 1). 학생의 명시 요청(2026-12-08, Booking2.png의 44px 회색 원형 back 버튼)으로 작성. 이 계획의 구현 승인은 별도로 기다린다.

## 1. 요청과 적용 규칙

- 요청: 2026-12-08 학생 메시지 수정 2번 — "Confirm and pay" 옆 back-arrow 원을 현재보다 약 2배(32~40px, Figma의 44px 원형 버튼 look)로 키워 분명히 보이게. 증거: `my-docs/inbox/Booking2.png` zoom(≈40px 회색 디스크 + 어두운 화살표) + Figma 노드 812:1056(`pnpm ds:figma` 2026-12-08, Added: fills-tertiary #F2F2F2) + 학생 채팅 선택(fill-tertiary 역할 사용).
- 공통 규칙: `docs/ai-component-workflow.md` v1.0 R01~R09. 필수 스펙: `docs/ai-design-system-spec.md` v1.1. 템플릿: `docs/templates/component-plan.md`.
- 현재 사실(읽기 근거 `src/components/Link/Link.tsx`, `Link.css`): variant default/inline, size sm/md, disabled/external. `<a>` + href 소유(키트 규칙: 이동은 Link).
- 대상 코드·토큰 기준: `src/tokens/tokens.css` 2026-12-08 재빌드 후.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | starter baseline "Link" | 기존 역할 유지(이동). 새 variant만 추가 | 학생 요청 2026-12-08 |
| 누를 수 있는 영역 | `<a>` 전체 | circle은 40×40 전체 | 학생 요청(32~40px) |
| 클릭/선택/열림 동작 | href로 이동 | 변경 없음(Booking back → /detail) | starter 그대로 |
| 키보드·포커스 범위 | 전역 focus-visible ring | circle도 전역 ring 유지 | starter 그대로 |
| disabled 동작 | href 제거 + aria-disabled | 변경 없음 | starter 그대로 |

## 3. 기존 부품과 변경 범위

- 기존 사용처: Home logo-link, Detail reserve, Booking back-link(default). 새 variant는 opt-in이라 기존 computed 값 불변.
- 변경할 파일: `src/components/Link/Link.tsx`(union +1), `Link.css`(`.ds-link--circle`), `Link.stories.tsx`(Circle story).
- 영향: 없음.

## 4. Nested parts

- 없음. Link는 children을 label로 렌더(confirmed absence: Link.tsx). 페이지가 Icon 자식을 넣는 방식은 기존 back-link와 동일.

## 5. 상태·크기 목록

| 조합 | 읽기 근거 | 상태 | 적용 영역 | 기본과 다른 값 | 아이콘 | API/CSS | 확정 |
|---|---|---|---|---|---|---|---|
| {"variant":"circle","size":"md"} | Booking2.png zoom ≈40px 디스크 | default/hover/active/focus | 40×40 원 | 배경 fill-tertiary, radius-full, 중앙 정렬 | 자식 Icon(back-arrow, lg) | `.ds-link--circle` | 학생 요청 2026-12-08 |

- hover/active: #F2F2F2의 hover 단계 변수가 없음(fill-secondary-hover는 #EBEBEB의 단계가 아니라 다른 역할의 값) → rest fill 유지, 기록된 차이.
- 원본 치수: Booking2.png 디스크 ≈40px(학생 메시지 32~40px, "44px look"). spacing*10=40 선택.

## 6. 색·토큰 대응

| 요소/상태 | 원본 값 | primitive | semantic | CSS 해석 | 일치 | 비고 |
|---|---|---|---|---|---|---|
| circle rest 배경 | #F2F2F2 | fills-vibrant-…-tertiary | fill-tertiary | var(--color-fill-tertiary) | 예 | tokens rev 5 역할, 노드 812:1056 |
| 화살표 색 | #222222 | shade-02 | text | Icon tone inherit(부모 text) | 예 | 기존 Icon |

- 새 token 없음(fill-tertiary는 tokens rev 5에서 승인 대기).

## 7. 원본 아이콘·asset

- back-arrow는 기존 Icon name(Icon revision 5). 새 asset 없음.

## 8. 공개 API

| prop | 근거 | 기본값·허용값 | 동작 | 키보드/disabled | 확정 |
|---|---|---|---|---|---|
| variant | 학생 요청 2026-12-08 | +"circle" | 40×40 회색 원형 링크 | 기존 | 학생 요청 |

## 9. Q&A

| 질문 ID | 미확정 항목 | 선택지/영향 | 학생 답 | 상태 |
|---|---|---|---|---|
| Q-L01 | 원형 look의 소유 부품(Link vs IconButton) | 이동은 href 부품만(키트 규칙) → Link variant circle vs IconButton(이동 불가) | Link circle — 학생 2026-12-08 "Part revisions + page 23" 범위 선택 포함 | 해결 |

## 10. 검증 계획

| 확인 대상 | 기대 | 방법 | 증거 |
|---|---|---|---|
| circle rest | computed 40×40, background #F2F2F2, radius 9999px | story computed style | ai:verify |
| href 유지 | /detail로 이동 | play click | ai:verify |
| 기존 default/inline 불변 | computed 값 동일 | 회귀 story | ai:check/ai:verify |
| focus | 전격 ring | Tab | play |

- 필수 명령: `pnpm ai:check Link`, `pnpm ai:verify Link`, `pnpm typecheck`, `pnpm ds:guard` → 학생 `pnpm ds:review Link`.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: 학생 메시지 2026-12-08 + 채팅 선택(fill-tertiary 역할, "Part revisions + page 23").
- 승인한 revision: (대기)
- 구현 전에 남은 조건: 학생의 revision 1 승인 선택, tokens.md revision 5 승인(fill-tertiary 역할).
