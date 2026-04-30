<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  name: string
  size?: number
}>(), {
  size: 20,
})

const allIcons = import.meta.glob('/src/assets/images/icons/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

const svg = computed(() => {
  const raw = allIcons[`/src/assets/images/icons/${props.name}.svg`] ?? ''
  return raw
    .replace(/ width="\d+"/, '')
    .replace(/ height="\d+"/, '')
})
</script>

<template>
  <span
    class="icon"
    :style="{ width: `${size}px`, height: `${size}px` }"
    v-html="svg"
    aria-hidden="true"
  />
</template>

<style scoped>
.icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.icon :deep(svg) {
  width: 100%;
  height: 100%;
  fill: currentColor;
}
</style>
