<script setup lang="ts">
withDefaults(defineProps<{
  modelValue?: string
  label?: string
  placeholder?: string
  helperText?: string
  errorMessage?: string
  disabled?: boolean
  type?: string
}>(), {
  disabled: false,
  type: 'text',
})

defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <div class="input-wrap">
    <label v-if="label" class="input-label">{{ label }}</label>
    <input
      :class="['input', { 'input--error': errorMessage, 'input--disabled': disabled }]"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <span
      v-if="errorMessage || helperText"
      :class="['input-helper', { 'input-helper--error': errorMessage }]"
    >
      {{ errorMessage || helperText }}
    </span>
  </div>
</template>

<style scoped>
.input-wrap {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.input-label {
  font-family: var(--font-sans);
  font-size: var(--fs-body-sm);
  font-weight: 500;
  line-height: var(--lh-body-sm);
  color: var(--fg-2);
}

.input {
  height: 36px;
  padding: 0 var(--space-4);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-sm);
  font-family: var(--font-sans);
  font-size: var(--fs-body);
  line-height: var(--lh-body);
  color: var(--fg-1);
  background-color: var(--bg-surface);
  outline: none;
  transition:
    border-color var(--dur-base) var(--ease-standard),
    box-shadow var(--dur-base) var(--ease-standard);
}

.input::placeholder {
  color: var(--fg-muted);
}

.input:focus {
  border-color: var(--border-brand);
  box-shadow: var(--shadow-ring-brand);
}

.input--error {
  border-color: var(--error-700);
}

.input--error:focus {
  box-shadow: none;
}

.input--disabled {
  background-color: var(--bg-subtle);
  color: var(--fg-disabled);
  cursor: not-allowed;
}

.input-helper {
  font-family: var(--font-sans);
  font-size: var(--fs-caption);
  line-height: var(--lh-caption);
  color: var(--fg-3);
}

.input-helper--error {
  color: var(--error-700);
}
</style>
