<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Icon } from "@/components/Icon";

const variants = ["primary", "secondary", "ghost", "danger"] as const;
const sizes = ["sm", "md", "lg"] as const;

const showcaseRef = ref<HTMLElement | null>(null);
let observer: IntersectionObserver | null = null;

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer!.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  showcaseRef.value?.querySelectorAll(".card").forEach((el) => observer!.observe(el));
});

onUnmounted(() => {
  observer?.disconnect();
});

const loginEmail = ref("");
const loginPassword = ref("");
const loginEmailError = ref("");
const loginLoading = ref(false);

function handleLogin() {
  loginEmailError.value = "";
  if (!loginEmail.value.includes("@")) {
    loginEmailError.value = "올바른 이메일 주소를 입력해주세요.";
    return;
  }
  loginLoading.value = true;
  setTimeout(() => {
    loginLoading.value = false;
  }, 2000);
}

const paletteGroups = [
  {
    name: "Neutral",
    swatches: [
      { label: "900", token: "--neutral-900" },
      { label: "800", token: "--neutral-800" },
      { label: "700", token: "--neutral-700" },
      { label: "600", token: "--neutral-600" },
      { label: "500", token: "--neutral-500" },
      { label: "400", token: "--neutral-400" },
      { label: "300", token: "--neutral-300" },
      { label: "200", token: "--neutral-200" },
      { label: "100", token: "--neutral-100" },

      { label: "0", token: "--neutral-0" },
    ],
  },
  {
    name: "Primary",
    swatches: [
      { label: "900", token: "--primary-900" },
      { label: "700", token: "--primary-700" },
      { label: "500", token: "--primary-500" },
      { label: "300", token: "--primary-300" },
      { label: "100", token: "--primary-100" },
    ],
  },
  {
    name: "Error",
    swatches: [
      { label: "900", token: "--error-900" },
      { label: "700", token: "--error-700" },
      { label: "500", token: "--error-500" },
      { label: "300", token: "--error-300" },
      { label: "100", token: "--error-100" },
    ],
  },
  {
    name: "Warning",
    swatches: [
      { label: "900", token: "--warning-900" },
      { label: "700", token: "--warning-700" },
      { label: "500", token: "--warning-500" },
      { label: "300", token: "--warning-300" },
      { label: "100", token: "--warning-100" },
    ],
  },
  {
    name: "Success",
    swatches: [
      { label: "900", token: "--success-900" },
      { label: "700", token: "--success-700" },
      { label: "500", token: "--success-500" },
      { label: "300", token: "--success-300" },
      { label: "100", token: "--success-100" },
    ],
  },
  {
    name: "Info",
    swatches: [
      { label: "900", token: "--info-900" },
      { label: "700", token: "--info-700" },
      { label: "500", token: "--info-500" },
      { label: "300", token: "--info-300" },
      { label: "100", token: "--info-100" },
    ],
  },
];

const typeScale = [
  {
    label: "Display",
    meta: "48px / 700",
    fsVar: "--fs-display",
    fwVar: "--fw-display",
    lhVar: "--lh-display",
    text: "The quick brown fox",
  },
  {
    label: "H1",
    meta: "40px / 700",
    fsVar: "--fs-h1",
    fwVar: "--fw-h1",
    lhVar: "--lh-h1",
    text: "The quick brown fox",
  },
  {
    label: "H2",
    meta: "32px / 700",
    fsVar: "--fs-h2",
    fwVar: "--fw-h2",
    lhVar: "--lh-h2",
    text: "The quick brown fox",
  },
  {
    label: "H3",
    meta: "28px / 700",
    fsVar: "--fs-h3",
    fwVar: "--fw-h3",
    lhVar: "--lh-h3",
    text: "The quick brown fox",
  },
  {
    label: "H4",
    meta: "24px / 700",
    fsVar: "--fs-h4",
    fwVar: "--fw-h4",
    lhVar: "--lh-h4",
    text: "The quick brown fox jumps",
  },
  {
    label: "H5",
    meta: "20px / 700",
    fsVar: "--fs-h5",
    fwVar: "--fw-h5",
    lhVar: "--lh-h5",
    text: "The quick brown fox jumps over",
  },
  {
    label: "H6",
    meta: "18px / 500",
    fsVar: "--fs-h6",
    fwVar: "--fw-h6",
    lhVar: "--lh-h6",
    text: "The quick brown fox jumps over the lazy dog",
  },
  {
    label: "Subtitle",
    meta: "16px / 500",
    fsVar: "--fs-subtitle",
    fwVar: "--fw-subtitle",
    lhVar: "--lh-subtitle",
    text: "The quick brown fox jumps over the lazy dog",
  },
  {
    label: "Body",
    meta: "14px / 400",
    fsVar: "--fs-body",
    fwVar: "--fw-body",
    lhVar: "--lh-body",
    text: "The quick brown fox jumps over the lazy dog",
  },
  {
    label: "Body SM",
    meta: "13px / 400",
    fsVar: "--fs-body-sm",
    fwVar: "--fw-body-sm",
    lhVar: "--lh-body-sm",
    text: "The quick brown fox jumps over the lazy dog",
  },
  {
    label: "Caption",
    meta: "12px / 400",
    fsVar: "--fs-caption",
    fwVar: "--fw-caption",
    lhVar: "--lh-caption",
    text: "The quick brown fox jumps over the lazy dog",
  },
  {
    label: "Overline",
    meta: "11px / 600",
    fsVar: "--fs-overline",
    fwVar: "--fw-overline",
    lhVar: "--lh-overline",
    text: "COMPONENT · DESIGN SYSTEM",
  },
];

const iconGroups = [
  {
    name: '차트',
    icons: ['area-chart', 'box-plot', 'bubble', 'chart-multitype', 'dual-axis', 'forecast', 'gauge', 'heatmap', 'histogram', 'lineplot', 'mirror-bar', 'pie', 'sankey', 'scatter', 'single-value', 'treemap', 'word-cloud', 'anomaly', 'outlier'],
  },
  {
    name: '맵',
    icons: ['map', 'map-cluster', 'map-combi', 'map-heatmap', 'map-label', 'map-marker', 'map-marker-path', 'map-mesh', 'map-region', 'map-shape', 'map-tile'],
  },
  {
    name: '오브젝트',
    icons: ['object-button', 'object-chart', 'object-checkbox-selected', 'object-combobox', 'object-data', 'object-date-time', 'object-edit-box', 'object-image', 'object-label', 'object-list', 'object-map', 'object-portlet', 'object-rectangle', 'object-slider', 'object-tab', 'object-tag'],
  },
  {
    name: '내비게이션',
    icons: ['home', 'menu', 'menu-open', 'mega-menu', 'kebab-menu', 'panel-open', 'panel-close', 'setting', 'user', 'user-setting', 'sign-out', 'app-switcher', 'dashboard'],
  },
  {
    name: '액션',
    icons: ['search', 'plus', 'minus', 'trash', 'copy', 'save', 'write', 'download', 'upload', 'share', 'link', 'unlink', 'filter', 'filter-reset', 'sort', 'sort-up', 'sort-down', 'refresh', 'refresh-data', 'reset', 'zoom'],
  },
  {
    name: '상태',
    icons: ['checkmark', 'checkmark-fill', 'close', 'eye', 'eye-hide', 'help-fill', 'help-outline', 'info-fill', 'issue-fill', 'issue-outline', 'lock-locked', 'lock-unlocked', 'warning-fill'],
  },
];
</script>

<template>
  <main ref="showcaseRef" class="showcase">
    <header class="showcase-header">
      <span class="showcase-eyebrow">Component · Showcase</span>
      <h1 class="showcase-title">graphio-ui</h1>
      <p class="showcase-lede">Graphio Design System 컴포넌트 라이브러리</p>
    </header>

    <!-- 1. Color Palette -->
    <section class="section">
      <div class="card">
        <h2 class="card-title">Color Palette</h2>
        <div class="palette-groups">
          <div
            v-for="group in paletteGroups"
            :key="group.name"
            class="palette-group"
          >
            <h3 class="palette-name">{{ group.name }}</h3>
            <div class="swatch-row">
              <div v-for="s in group.swatches" :key="s.token" class="swatch">
                <div
                  class="swatch-box"
                  :style="{ backgroundColor: `var(${s.token})` }"
                />
                <span class="swatch-label">{{ s.label }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Typography -->
    <section class="section">
      <div class="card">
        <h2 class="card-title">Typography</h2>
        <div class="type-table">
          <div v-for="t in typeScale" :key="t.label" class="type-row">
            <div class="type-meta-col">
              <span class="type-label">{{ t.label }}</span>
              <span class="type-info">{{ t.meta }}</span>
            </div>
            <div
              class="type-sample"
              :style="{
                fontSize: `var(${t.fsVar})`,
                fontWeight: `var(${t.fwVar})`,
                lineHeight: `var(${t.lhVar})`,
                letterSpacing:
                  t.label.startsWith('H') || t.label === 'Display'
                    ? '-0.01em'
                    : t.label === 'Overline'
                    ? '0.04em'
                    : 'normal',
                textTransform: t.label === 'Overline' ? 'uppercase' : 'none',
              }"
            >
              {{ t.text }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Button -->
    <section class="section">
      <div class="card">
        <h2 class="card-title">Button</h2>
        <div class="btn-grid">
          <div />
          <div v-for="s in sizes" :key="s" class="btn-grid-head">
            {{ s.toUpperCase() }}
          </div>

          <template v-for="v in variants" :key="v">
            <div class="btn-grid-label">{{ v }}</div>
            <div v-for="s in sizes" :key="`${v}-${s}`" class="btn-grid-cell">
              <Button :variant="v" :size="s">{{ v }}</Button>
            </div>
          </template>

          <div class="btn-grid-label">loading</div>
          <div v-for="s in sizes" :key="`loading-${s}`" class="btn-grid-cell">
            <Button variant="primary" :size="s" loading>Loading</Button>
          </div>

          <div class="btn-grid-label">disabled</div>
          <div v-for="s in sizes" :key="`disabled-${s}`" class="btn-grid-cell">
            <Button variant="primary" :size="s" disabled>Disabled</Button>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Input -->
    <section class="section">
      <div class="card">
        <h2 class="card-title">Input</h2>
        <div class="input-states">
          <Input
            label="Default"
            placeholder="텍스트를 입력하세요"
            helper-text="도움말 텍스트입니다."
          />
          <Input
            label="Error"
            placeholder="잘못된 값"
            error-message="이 필드는 필수입니다."
          />
          <Input
            label="Disabled"
            model-value="입력 불가"
            placeholder="비활성 상태"
            disabled
          />
        </div>
      </div>
    </section>

    <!-- 5. Login Form -->
    <section class="section">
      <div class="card">
        <h2 class="card-title">Login Form</h2>
        <div class="form-shell">
          <div class="form-card">
            <p class="form-eyebrow">Graphio</p>
            <h3 class="form-heading">로그인</h3>
            <p class="form-sub">계정에 로그인하세요.</p>
            <form class="form-body" @submit.prevent="handleLogin">
              <Input
                v-model="loginEmail"
                label="이메일"
                placeholder="name@company.com"
                :error-message="loginEmailError"
              />
              <Input
                v-model="loginPassword"
                type="password"
                label="비밀번호"
                placeholder="••••••••"
              />
              <Button
                type="submit"
                variant="primary"
                size="md"
                :loading="loginLoading"
                class="form-submit"
              >
                로그인
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. Iconography -->
    <section class="section">
      <div class="card">
        <h2 class="card-title">Iconography</h2>
        <p class="icon-desc">
          20/24px 그리드, 1.5 stroke, 둥근 끝단, 단색.
          차트 · 맵 · 오브젝트 카테고리가 시그니처 세트입니다.
          총 201개의 사내 제작 SVG 아이콘으로 구성되며,
          <code>fill: currentColor</code>를 통해 텍스트 색상을 자동으로 상속합니다.
        </p>
        <div class="icon-groups">
          <div v-for="group in iconGroups" :key="group.name" class="icon-group">
            <h3 class="icon-group-name">{{ group.name }}</h3>
            <div class="icon-grid">
              <div v-for="name in group.icons" :key="name" class="icon-tile">
                <Icon :name="name" :size="24" />
                <span class="icon-name">{{ name }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.showcase {
  max-width: 960px;
  margin: 0 auto;
  padding: var(--space-10) var(--space-8) var(--space-12);
}

/* Header */
.showcase-header {
  margin-bottom: var(--space-10);
}

.showcase-eyebrow {
  display: block;
  font-size: var(--fs-overline);
  line-height: var(--lh-overline);
  font-weight: var(--fw-overline);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--fg-3);
  margin-bottom: var(--space-3);
}

.showcase-title {
  font-size: var(--fs-h2);
  font-weight: var(--fw-h2);
  line-height: var(--lh-h2);
  letter-spacing: -0.01em;
  color: var(--fg-1);
  margin: 0 0 var(--space-3);
}

.showcase-lede {
  font-size: var(--fs-subtitle);
  font-weight: var(--fw-subtitle);
  color: var(--fg-3);
  margin: 0;
}

/* Section / Card */
.section {
  margin-bottom: var(--space-7);
}

.card {
  background: var(--bg-surface);
  box-shadow: var(--shadow-sm);
  border-radius: var(--radius-lg);
  padding: var(--space-7);
  opacity: 0;
  transform: translateY(20px);
  transition:
    opacity 400ms var(--ease-entry),
    transform 400ms var(--ease-entry);
}

.card.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.card-title {
  font-size: var(--fs-h6);
  font-weight: var(--fw-h6);
  line-height: var(--lh-h6);
  color: var(--fg-1);
  margin: 0 0 var(--space-6);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--border-subtle);
}

/* ── 1. Color Palette ── */
.palette-groups {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.palette-name {
  font-size: var(--fs-body-sm);
  font-weight: 500;
  color: var(--fg-3);
  margin: 0 0 var(--space-3);
}

.swatch-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.swatch {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-1);
}

.swatch-box {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
}

.swatch-label {
  font-size: var(--fs-overline);
  color: var(--fg-3);
}

/* ── 2. Typography ── */
.type-table {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.type-row {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: var(--space-5);
  align-items: baseline;
  padding: var(--space-4) 0;
  border-bottom: 1px solid var(--border-subtle);
}

.type-row:last-child {
  border-bottom: none;
}

.type-meta-col {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  flex-shrink: 0;
}

.type-label {
  font-size: var(--fs-body-sm);
  font-weight: 500;
  color: var(--fg-2);
}

.type-info {
  font-size: var(--fs-overline);
  font-family: var(--font-mono);
  color: var(--fg-muted);
}

.type-sample {
  color: var(--fg-1);
  font-family: var(--font-sans);
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ── 3. Button ── */
.btn-grid {
  display: grid;
  grid-template-columns: 80px repeat(3, 1fr);
  gap: var(--space-3);
  align-items: center;
}

.btn-grid-head {
  font-size: var(--fs-caption);
  font-weight: 500;
  color: var(--fg-muted);
  text-align: center;
}

.btn-grid-label {
  font-size: var(--fs-caption);
  font-family: var(--font-mono);
  color: var(--fg-3);
}

.btn-grid-cell {
  display: flex;
  justify-content: center;
}

/* ── 4. Input ── */
.input-states {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-6);
}

/* ── 5. Login Form ── */
.form-shell {
  display: flex;
  justify-content: center;
}

.form-card {
  width: 100%;
  max-width: 360px;
  padding: var(--space-8) var(--space-7);
  background: var(--bg-app);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
}

.form-eyebrow {
  font-size: var(--fs-overline);
  font-weight: var(--fw-overline);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--bg-brand);
  margin: 0 0 var(--space-3);
}

.form-heading {
  font-size: var(--fs-h5);
  font-weight: var(--fw-h5);
  line-height: var(--lh-h5);
  color: var(--fg-1);
  margin: 0 0 var(--space-2);
}

.form-sub {
  font-size: var(--fs-body);
  color: var(--fg-3);
  margin: 0 0 var(--space-6);
}

.form-body {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.form-submit {
  width: 100%;
}

/* ── 6. Iconography ── */
.icon-desc {
  font-size: var(--fs-body);
  line-height: var(--lh-body);
  color: var(--fg-3);
  margin: 0 0 var(--space-7);
}

.icon-desc code {
  font-family: var(--font-mono);
  font-size: var(--fs-caption);
  background-color: var(--bg-subtle);
  padding: 1px 5px;
  border-radius: var(--radius-xs);
  color: var(--fg-2);
}

.icon-groups {
  display: flex;
  flex-direction: column;
  gap: var(--space-7);
}

.icon-group-name {
  font-size: var(--fs-body-sm);
  font-weight: 500;
  color: var(--fg-3);
  margin: 0 0 var(--space-3);
}

.icon-grid {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.icon-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  width: 72px;
  padding: var(--space-3) var(--space-2);
  border-radius: var(--radius-sm);
  color: var(--fg-2);
  cursor: default;
  transition: background-color var(--dur-base) var(--ease-standard),
              color var(--dur-base) var(--ease-standard);
}

.icon-tile:hover {
  background-color: var(--bg-subtle);
  color: var(--bg-brand);
}

.icon-name {
  font-family: var(--font-mono);
  font-size: 10px;
  line-height: 1.4;
  color: var(--fg-muted);
  text-align: center;
  word-break: break-all;
}
</style>
