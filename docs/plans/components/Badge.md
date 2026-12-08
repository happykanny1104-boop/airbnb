---
kind: component
component: Badge
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/BTfuUQDlhvqCg4wyDWH36l/testing-Airbnb-UI-Kit--Community---Copy-?node-id=424-10809
facts_complete: true
open_questions: 0
---

# Badge 컴포넌트 구현 계획

> 결과 상태: 검토 대기(revision 1). 학생의 명시 요청(2026-12-07, Home2.png 대조: "CANCELED를 작은 빨간 글자로")으로 작성. 구현 승인은 별도로 기다린다.

## 1. 요청과 적용 규칙

- 요청: 2026-12-07 학생 메시지 — 예약 카드의 "CANCELED"를 Home2.png처럼 넓은 빨간 필이 아닌 **작은 빨간 글자**로 표시. 증거: `my-docs/inbox/Home2.png`, Figma 예약 카드 인스턴스 `424:10809`.
- 공통 규칙: `docs/ai-component-workflow.md` v1.0 R01~R09. 스펙: `docs/ai-design-system-spec.md` v1.1. 템플릿: `docs/templates/component-plan.md`.
- 현재 사실(`src/components/Badge/Badge.tsx`, `Badge.css`, 카탈로그 2026-12-07): Badge는 tone 5종 fill 필. props는 tone·children. 검토 범위는 tone 조합, states default/focus.
- 토큰 사실: quiet look의 글자 색은 기존 tone semantic(`danger` 등) 그대로 쓴다. 새 토큰 없음.

## 2. 추가 API(AI 제안, 학생 승인 대기)

| prop | 허용값·기본값 | 동작 |
|---|---|---|
| variant | "fill"(기본) \| "quiet" | quiet은 배경·테두리·padding 없음, 글자 크기는 `--text-body-2`, 글자 색은 tone의 semantic 색(danger → `var(--color-danger)`). fill은 기존 look 유지 |

- quiet는 상태 표시 글자용이다. 클릭·키보드·aria 추가 없음. tone 의미는 두 variant에서 동일하게 유지(R01).
- quiet + neutral은 `--color-text`를 쓴다(기존 secondary 역할 전용 금지).

## 3. 검토 범위(승인 후 학생 ds:review 대상)

| 조합 | states |
|---|---|
| {"tone":"danger","variant":"fill"} | default, focus |
| {"tone":"danger","variant":"quiet"} | default, static |
| {"tone":"neutral","variant":"quiet"} | default, static |

## 4. 스토리·검증 계획(승인 후 구현)

- `Badge.stories.tsx`에 Quiet 스토리 추가: danger quiet + neutral quiet + danger fill 나란히. play: quiet의 computed background = transparent, color = `var(--color-danger)`(danger), padding 0; fill은 기존 배경 유지.
- 명령: `pnpm ai:check Badge`, `pnpm ai:verify Badge`, `pnpm typecheck`, `pnpm ds:guard`. 이후 학생이 `pnpm ds:review Badge`(학생 전용).
- 페이지 사용은 새 검토 범위가 카탈로그에 반영된 뒤 Home 계획 revision에서 `variant:"quiet"`로 연결한다.

## 5. Q&A

| 질문 ID | 결정 항목 | 학생 답 | 상태 |
|---|---|---|---|
| Q-B01 | "CANCELED"를 작은 빨간 글자로 표시하는 방법 | Badge에 시각 전용 `variant:"quiet"` 추가(학생 명시 요청 2026-12-07). Text에 danger tone을 추가하는 대안은 Text 역할 확장이므로 기각 | 해결(제안 승인 대기) |
