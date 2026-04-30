# graphio-ui — 컴포넌트 사용 가이드

Vue 3 컴포넌트 작업 시 참고하는 스킬 파일입니다.

---

## 이 프로젝트를 사용하는 시점

- Graphio / Mobigen / IRIS 제품에 새로운 UI 컴포넌트를 추가할 때
- 마젠타-플럼 브랜드 기반의 Vue 3 컴포넌트가 필요할 때
- 디자인 토큰(`colors_and_type.css`) 기반으로 일관된 스타일을 유지해야 할 때

---

## 컴포넌트 import

```ts
import { Button } from '@/components/Button'
import { Input }  from '@/components/Input'
import { Icon }   from '@/components/Icon'
```

각 컴포넌트는 `src/components/<Name>/index.ts`에서 named export 됩니다.

---

## 토큰 사용 규칙

`src/assets/styles/colors_and_type.css`가 `main.ts`에서 전역 import 됩니다.  
모든 컴포넌트에서 별도 import 없이 CSS 변수로 바로 사용하세요.

```css
/* 올바른 예 */
color: var(--fg-1);
background-color: var(--bg-brand);

/* 금지 */
color: #373e46;      /* 하드코딩 금지 */
background: #c46bbb; /* 하드코딩 금지 */
```

### 컬러 단계 체계

- **Neutral**: 0, 100, 200, 300, 400, 500, 600, 700, 800, 900
- **그 외 모든 색상**: 100 / 300 / 500 / 700 / 900 (5단계)

컴포넌트 스타일에서는 raw 토큰(`--primary-700`) 대신 **semantic 별칭**을 우선 사용하세요.

```css
/* 권장 */
background-color: var(--bg-brand);
border-color: var(--border-default);

/* 허용 (semantic 별칭 없는 경우) */
background-color: var(--error-700);
```

---

## Button 컴포넌트

### 필수 prop

`variant`는 필수입니다. 기본값이 없습니다.

```vue
<!-- 최소 사용 -->
<Button variant="primary">저장</Button>

<!-- 전체 옵션 -->
<Button variant="danger" size="sm" :disabled="true" :loading="false">
  삭제
</Button>
```

### variant 선택 기준

| 상황 | variant |
|---|---|
| 주요 액션 (저장, 제출, 확인) | `primary` |
| 보조 액션 (취소, 돌아가기) | `secondary` |
| 툴바/인라인 액션 | `ghost` |
| 되돌릴 수 없는 파괴적 액션 | `danger` |

### 주의 사항

- `loading` 상태에서는 클릭이 자동 차단됩니다 (`disabled` prop 없어도 됨)
- `type="submit"` 등 native button 속성은 fallthrough attribute로 자동 전달됩니다

---

## Input 컴포넌트

### v-model 사용

```vue
<script setup lang="ts">
const email = ref('')
const emailError = ref('')
</script>

<Input
  v-model="email"
  label="이메일"
  placeholder="name@company.com"
  :error-message="emailError"
  helper-text="회사 이메일을 입력하세요."
/>
```

### 상태 표시 규칙

- `errorMessage`와 `helperText`를 동시에 전달하면 `errorMessage`가 우선 표시됩니다
- `disabled` 상태에서도 `modelValue`로 값을 표시할 수 있습니다
- 비밀번호 필드: `type="password"` prop으로 처리합니다

---

## Icon 컴포넌트

`src/assets/images/icons/`의 SVG 파일을 이름으로 불러옵니다.  
`fill: currentColor`를 통해 부모의 텍스트 색상을 그대로 상속합니다.

```vue
<!-- 기본 (20px) -->
<Icon name="search" />

<!-- 크기 지정 -->
<Icon name="area-chart" :size="24" />

<!-- 색상은 CSS color로 제어 -->
<span style="color: var(--error-700)">
  <Icon name="warning-fill" :size="16" />
</span>
```

| Prop | 타입 | 기본값 | 설명 |
|---|---|---|---|
| `name` | `string` | — (필수) | 파일명 (확장자 제외) |
| `size` | `number` | `20` | 가로/세로 px |

**아이콘 카테고리** (201개, `src/assets/images/icons/`)

| 카테고리 | 예시 |
|---|---|
| 차트 | `area-chart`, `pie`, `sankey`, `heatmap`, `gauge`, `treemap` |
| 맵 | `map-marker`, `map-mesh`, `map-cluster`, `map-region` |
| 오브젝트 | `object-chart`, `object-portlet`, `object-tab`, `object-list` |
| 내비게이션 | `home`, `menu`, `setting`, `user`, `sign-out` |
| 액션 | `search`, `plus`, `trash`, `filter`, `sort`, `refresh` |
| 상태 | `checkmark-fill`, `warning-fill`, `info-fill`, `lock-locked` |

---

## 새 컴포넌트 작성 규칙

1. `src/components/<Name>/` 디렉터리를 만들고 `<Name>.vue` + `index.ts`를 생성합니다
2. `index.ts`는 `export { default as <Name> } from './<Name>.vue'` 형식으로 작성합니다
3. Vue 3 Composition API + `<script setup lang="ts">` 사용
4. `withDefaults(defineProps<{...}>(), {...})` 패턴으로 props 정의
5. `<style scoped>` 안에서 CSS 변수만 사용 — 하드코딩 금지

---

## 파일 구조

```
src/
├── assets/styles/
│   ├── colors_and_type.css   ← 디자인 토큰 (전역 import)
│   └── fonts/                ← Pretendard woff2
├── assets/images/
│   └── icons/                ← SVG 아이콘 201개
├── components/
│   ├── Button/
│   │   ├── Button.vue        ← variant: primary|secondary|ghost|danger
│   │   └── index.ts
│   ├── Icon/
│   │   ├── Icon.vue          ← name + size props, currentColor 상속
│   │   └── index.ts
│   └── Input/
│       ├── Input.vue         ← v-model + label + error + helper
│       └── index.ts
├── pages/
│   └── Showcase.vue          ← /showcase 라우트 (컴포넌트 전시 페이지)
├── router/index.ts
└── main.ts                   ← colors_and_type.css 전역 import
```

---

## 현재 구현된 항목

| 항목 | 상태 |
|---|---|
| 디자인 토큰 (색상, 타입, 간격, 그림자, 모션) | 완료 |
| Button (4 variant × 3 size + loading + disabled) | 완료 |
| Input (v-model + label + helper + error + disabled) | 완료 |
| Icon (name + size, currentColor, 201개 SVG) | 완료 |
| Showcase 페이지 (`/showcase`) | 완료 |
| Vue Router 설정 | 완료 |

---

## 알려진 한계

- `src/components/Button.vue`가 루트 components에 중복 존재합니다. 실제로 사용되는 파일은 `src/components/Button/Button.vue`이며 중복 파일은 제거가 필요합니다.
- 아이콘 시스템 미구현 (SVG 아이콘 컴포넌트 없음)
- 다크모드 토큰 미정의
