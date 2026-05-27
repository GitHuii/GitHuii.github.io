<script setup>
defineProps({
  label: { type: String, required: true },
  heading: { type: String, required: true },
  description: { type: String, default: "" },
});
</script>

<template>
  <div class="mb-10 max-w-3xl lg:mb-14">
    <p class="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-sky-600 dark:text-sky-300">
      {{ label }}
    </p>
    <h2
      class="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl"
    >
      {{ heading }}
    </h2>
    <p
      v-if="description"
      class="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg"
    >
      {{ description }}
    </p>
  </div>
</template>