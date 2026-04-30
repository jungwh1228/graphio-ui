<script setup lang="ts">
withDefaults(
  defineProps<{
    variant: "primary" | "secondary" | "ghost" | "danger";
    size?: "sm" | "md" | "lg";
    disabled?: boolean;
    loading?: boolean;
  }>(),
  {
    size: "md",
    disabled: false,
    loading: false,
  }
);
</script>

<template>
  <button
    class="btn"
    :class="[`btn--${variant}`, `btn--${size}`, { 'is-loading': loading }]"
    :disabled="disabled || loading"
  >
    <span v-if="loading" class="btn__spinner" aria-hidden="true" />
    <slot />
  </button>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  font-family: var(--font-sans);
  font-weight: 500;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
  white-space: nowrap;
  line-height: 1;
  outline: none;
  transition: background-color var(--dur-base) var(--ease-standard),
    color var(--dur-base) var(--ease-standard),
    border-color var(--dur-base) var(--ease-standard),
    box-shadow var(--dur-base) var(--ease-standard);
}

.btn:focus-visible {
  box-shadow: var(--shadow-ring-brand);
}

.btn:disabled {
  cursor: not-allowed;
  opacity: 0.45;
}

/* sizes */
.btn--sm {
  padding: 6px 12px;
  font-size: var(--fs-caption);
}

.btn--md {
  padding: 10px 16px;
  font-size: var(--fs-body);
}

.btn--lg {
  padding: 12px 20px;
  font-size: var(--fs-subtitle);
}

/* primary */
.btn--primary {
  background-color: var(--bg-brand);
  color: var(--fg-on-brand);
}

.btn--primary:hover:not(:disabled) {
  background-color: var(--bg-brand-hover);
}

/* secondary */
.btn--secondary {
  background-color: var(--bg-surface);
  color: var(--fg-2);
  border-color: var(--border-default);
}

.btn--secondary:hover:not(:disabled) {
  background-color: var(--bg-subtle);
}

/* ghost */
.btn--ghost {
  background-color: transparent;
  color: var(--fg-2);
}

.btn--ghost:hover:not(:disabled) {
  background-color: var(--bg-subtle);
}

/* danger */
.btn--danger {
  background-color: var(--error-700);
  color: var(--neutral-0);
}

.btn--danger:hover:not(:disabled) {
  background-color: var(--error-900);
}

/* spinner */
.btn__spinner {
  display: inline-block;
  width: 1em;
  height: 1em;
  flex-shrink: 0;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: var(--radius-round);
  animation: btn-spin var(--dur-slow) linear infinite;
}

@keyframes btn-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
