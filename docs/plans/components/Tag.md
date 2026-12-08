---
kind: component
component: Tag
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/BTfuUQDlhvqCg4wyDWH36l/testing-Airbnb-UI-Kit--Community---Copy-?node-id=422-10536
facts_complete: true
open_questions: 0
---

# Tag 컴포넌트 구현 계획

> 결과 상태: 검토 대기(revision 1). 학생의 명시 요청(2026-12-07, Home2.png 대조)으로 작성. 구현 승인은 별도로 기다린다.

## 1. 요청과 적용 규칙

- 요청: 2026-12-07 학생 메시지 — "Stay in Seoul"의 첫 칩("Hotels")을 Home2.png처럼 어두운 활성 필로 표시. 증거: `my-docs/inbox/Home2.png`(학생 추가 2026-12-07), Figma Chips 인스턴스 `422:10536`(선택됨)·`422:10540/43/45`(비선택).
- 공통 규칙: `docs/ai-component-workflow.md` v1.0 R01~R09. 스펙: `docs/ai-design-system-spec.md` v1.1. 템플릿: `docs/templates/component-plan.md`.
- 현재 사실(`src/components/Tag/Tag.tsx`, `Tag.css`, 카탈로그 2026-12-07): Tag는 라벨 부품. props tone(neutral/info/success/warning/danger)·size(sm/md)·dismissible·icon·onDismiss·dismissLabel. 전체 칩은 button이 아니며 dismissible일 때만 × 버튼 존재. 검토 범위는 tone/size/dismissible 조합, states default/static.
- 토큰 사실: tokens.md revision 4(2026-12-07 적용)로 `surface-inverse`(shade-02 #222222) 존재. 흰 글자는 기존 `text-inverse`.

## 2. 추가 API(AI 제안, 학생 승인 대기)

| prop | 허용값·기본값 | 동작 |
|---|---|---|
| selected | boolean(기본 false) | 시각 전용 선택 look: 배경 `var(--color-surface-inverse)`, 글자 `var(--color-text-inverse)`, 테두리 색도 surface-inverse. 클릭·키보드·aria-pressed 추가 없음 |

- Tag는 계속 라벨 부품이다. 선택 클릭 동작(FR-012)은 이 revision에서도 추가하지 않으며, 페이지의 선택 상태 표현은 정적 props로만 한다(기존 Q-03·Q-10 결정 유지). 나중에 클릭 선택이 필요하면 버튼 의미를 가진 별도 개정에서 다룬다.
- dismissible과 selected 동시 사용은 검토 범위에서 제외(Home2.png에 그런 조합 없음).

## 3. 검토 범위(승인 후 학생 ds:review 대상)

| 조합 | states |
|---|---|
| {"tone":"neutral","size":"md","dismissible":false,"selected":false} | default, static |
| {"tone":"neutral","size":"md","dismissible":false,"selected":true} | default, static |

## 4. 스토리·검증 계획(승인 후 구현)

- `Tag.stories.tsx`에 Selected 스토리 추가: neutral/md selected true/false 두 칩 나란히. play: selected 칩의 computed background = `var(--color-surface-inverse)`, color = `var(--color-text-inverse)`; 비선택 칩은 기존 neutral 표면 유지; 둘 다 button 역할 없음.
- 명령: `pnpm ai:check Tag`, `pnpm ai:verify Tag`, `pnpm typecheck`, `pnpm ds:guard`. 이후 학생이 `pnpm ds:review Tag`(학생 전용).
- 페이지 사용은 새 검토 범위가 카탈로그에 반영된 뒤 Home 계획 revision에서 `selected` 정적 props로 연결한다.

## 5. Q&A

| 질문 ID | 결정 항목 | 학생 답 | 상태 |
|---|---|---|---|
| Q-G01 | 선택 칩의 어두운 look 표현 방법 | 시각 전용 `selected` prop + surface-inverse/text-inverse(학생 명시 요청 2026-12-07). 클릭 선택은 기존 결정대로 보류 | 해결(제안 승인 대기) |
