# graphio-ui

Graphio Design System 기반 Vue 3 컴포넌트 라이브러리. CSS 변수 토큰 시스템 위에서 동작하는 UI 컴포넌트와 Showcase 페이지로 구성됩니다.

---

## 기술 스택

| | |
|---|---|
| 프레임워크 | Vue 3.5 — Composition API + `<script setup lang="ts">` |
| 언어 | TypeScript 5.6 |
| 빌드 | Vite 5.4 |
| 라우팅 | Vue Router 4.6 |
| 폰트 | Pretendard (woff2, Thin → Black 9종) |

---

## 시작하기

```bash
npm install
npm run dev      # http://localhost:5173/showcase
npm run build
```

---

## 프로젝트 구조

```
graphio-ui/
├── src/
│   ├── assets/
│   │   └── styles/
│   │       ├── colors_and_type.css   # 디자인 토큰 + 전역 기본 스타일
│   │       └── fonts/                # Pretendard woff2
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.vue
│   │   │   └── index.ts
│   │   └── Input/
│   │       ├── Input.vue
│   │       └── index.ts
│   ├── pages/
│   │   └── Showcase.vue              # /showcase 라우트
│   ├── router/
│   │   └── index.ts
│   ├── App.vue
│   └── main.ts                       # colors_and_type.css 전역 import
├── index.html
├── vite.config.ts
└── tsconfig.json
```

---

## 컴포넌트

### Button

```vue
<Button variant="primary" size="md">저장</Button>
```

| Prop | 타입 | 기본값 | 설명 |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger'` | — (필수) | 시각 스타일 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 크기 |
| `disabled` | `boolean` | `false` | 비활성 |
| `loading` | `boolean` | `false` | 로딩 스피너 표시, 클릭 차단 |

**variant별 토큰 매핑**

| variant | background | hover | color |
|---|---|---|---|
| primary | `--bg-brand` | `--bg-brand-hover` | `--fg-on-brand` |
| secondary | `--bg-surface` | `--bg-subtle` | `--fg-2` |
| ghost | transparent | `--bg-subtle` | `--fg-2` |
| danger | `--error-700` | `--error-900` | `--neutral-0` |

**size별 스펙**

| size | padding | font-size |
|---|---|---|
| sm | 6px 12px | `--fs-caption` (12px) |
| md | 10px 16px | `--fs-body` (14px) |
| lg | 12px 20px | `--fs-subtitle` (16px) |

---

### Input

```vue
<Input
  v-model="value"
  label="이메일"
  placeholder="name@company.com"
  helper-text="도움말"
  :error-message="errorMsg"
/>
```

| Prop | 타입 | 기본값 | 설명 |
|---|---|---|---|
| `modelValue` | `string` | — | v-model 바인딩 |
| `label` | `string` | — | 라벨 텍스트 |
| `placeholder` | `string` | — | 플레이스홀더 |
| `helperText` | `string` | — | 하단 도움말 (회색) |
| `errorMessage` | `string` | — | 오류 메시지 (빨간색), helperText보다 우선 |
| `disabled` | `boolean` | `false` | 비활성 |
| `type` | `string` | `'text'` | input type (예: `'password'`) |

**상태별 스타일**

| 상태 | border | 기타 |
|---|---|---|
| default | `--border-default` | bg: `--bg-surface` |
| focus | `--border-brand` | box-shadow: `--shadow-ring-brand` |
| error | `--error-700` | helper text: `--error-700` |
| disabled | — | bg: `--bg-subtle`, color: `--fg-disabled` |

---

## 디자인 토큰

토큰은 `src/assets/styles/colors_and_type.css`에서 `:root` CSS 변수로 정의됩니다. `main.ts`에서 전역 import 되어 있어 모든 컴포넌트에서 별도 import 없이 사용 가능합니다.

### 컬러 스케일

non-neutral 색상은 **100 / 300 / 500 / 700 / 900** 5단계 체계를 사용합니다.

| 그룹 | 토큰 예시 | 설명 |
|---|---|---|
| Neutral | `--neutral-0` ~ `--neutral-900` | 텍스트, 배경, 테두리 |
| Primary | `--primary-100` ~ `--primary-900` | 마젠타/플럼 브랜드 컬러 |
| Secondary | `--secondary-100` ~ `--secondary-900` | 보조 브랜드 컬러 |
| Error | `--error-100` ~ `--error-900` | 오류 상태 |
| Warning | `--warning-100` ~ `--warning-900` | 경고 상태 |
| Success | `--success-100` ~ `--success-900` ~ | 성공 상태 |
| Info | `--info-100` ~ `--info-900` | 정보 상태 |

### Semantic 별칭 (컴포넌트에서 사용)

```css
/* 텍스트 */
--fg-1        /* 헤드라인, 주요 텍스트 */
--fg-2        /* 본문 */
--fg-3        /* 보조, 캡션 */
--fg-muted    /* 플레이스홀더 */
--fg-disabled /* 비활성 텍스트 */
--fg-on-brand /* 브랜드 배경 위 텍스트 (white) */

/* 배경 */
--bg-app      /* 페이지 배경 */
--bg-surface  /* 카드, 입력 배경 */
--bg-subtle   /* hover, disabled 배경 */
--bg-brand    /* primary 버튼 배경 */
--bg-brand-hover

/* 테두리 */
--border-default
--border-brand
--border-subtle

/* 그림자 */
--shadow-sm
--shadow-ring-brand  /* focus ring */
```

### 타입 스케일

| 토큰 | 크기 | 줄높이 | 굵기 |
|---|---|---|---|
| `--fs-display` | 48px | 56px | 700 |
| `--fs-h1` ~ `--fs-h5` | 40 ~ 20px | — | 700 |
| `--fs-h6` | 18px | 24px | 500 |
| `--fs-subtitle` | 16px | 24px | 500 |
| `--fs-body` | 14px | 20px | 400 |
| `--fs-body-sm` | 13px | 20px | 400 |
| `--fs-caption` | 12px | 18px | 400 |
| `--fs-overline` | 11px | 14px | 600 |

### 모션

```css
--dur-fast: 120ms
--dur-base: 180ms   /* 컴포넌트 상태 전환 기본값 */
--dur-slow: 260ms

--ease-standard: cubic-bezier(0.2, 0, 0, 1)
--ease-entry:    cubic-bezier(0, 0, 0.2, 1)
--ease-exit:     cubic-bezier(0.4, 0, 1, 1)
```

---

## Showcase 페이지

`/showcase` 경로에서 모든 컴포넌트와 토큰을 시각적으로 확인할 수 있습니다.

| 섹션 | 내용 |
|---|---|
| Color Palette | Neutral, Primary, Secondary, Error, Warning, Success, Info 스와치 |
| Typography | Display ~ Overline 전체 타입 스케일 |
| Button | variant 4개 × size 3개 + loading + disabled 조합 |
| Input | default / error / disabled 상태 |
| Login Form | 실제 폼 인터랙션 (유효성 검사 + 로딩 시뮬레이션) |

카드 단위로 스크롤 진입 시 fade-in + slide-up 애니메이션이 적용됩니다 (IntersectionObserver).

---

## 컴포넌트 import

```ts
import { Button } from '@/components/Button'
import { Input }  from '@/components/Input'
```
