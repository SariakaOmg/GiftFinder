<template>
  <div class="grid">
    <button v-for="o in options" :key="o[1]" class="opt" :class="{ on: modelValue === o[1] }" @click="emit('update:modelValue', o[1])">
      <b>{{ o[0] }}</b>{{ o[1] }}
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{ options: string[][]; modelValue: string }>();
const emit = defineEmits<{ (e: 'update:modelValue', v: string): void }>();
</script>

<style scoped>
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.opt { padding: 18px 10px; border-radius: 16px; background: var(--ion-card-background, #fff); border: 1.5px solid transparent; font: inherit; font-weight: 600; color: var(--ion-text-color); }
.opt b { display: block; font-size: 30px; margin-bottom: 6px; }
.opt.on { border-color: var(--ion-color-primary); background: var(--soft); }
</style>
