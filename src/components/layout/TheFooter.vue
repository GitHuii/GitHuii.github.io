<script setup>
defineProps({
  profileName: { type: String, required: true },
});
</script>

<template>
  <footer class="px-4 pb-10 sm:px-6">
    <div
      class="mx-auto flex max-w-7xl flex-col gap-4 border-t border-slate-200 pt-8 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between"
    >
      <p>© 2026 {{ profileName }}. Built with Vue, TailwindCSS, and Three.js.</p>
      <a
        href="#hero"
        class="font-medium text-slate-700 transition-all duration-300 ease-out hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
      >
        Back to top
      </a>
    </div>
  </footer>
</template>