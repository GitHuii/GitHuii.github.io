<script setup>
import { Menu, Moon, Sparkles, Sun, X } from "lucide-vue-next";
import { watch } from "vue";
import { navItems } from "../../data/portfolio";

const props = defineProps({
  activeSection: { type: String, required: true },
  dark: { type: Boolean, required: true },
  menuOpen: { type: Boolean, required: true },
  profileName: { type: String, required: true },
});

const emit = defineEmits(["toggle-theme", "toggle-menu", "close-menu"]);

watch(
  () => props.menuOpen,
  (open) => {
    document.body.style.overflow = open ? "hidden" : "";
  }
);
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
    <nav
      class="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/70 bg-white/75 px-4 py-3 shadow-sm shadow-slate-200/70 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/70 dark:shadow-black/20"
    >
      <!-- Logo -->
      <a href="#hero" class="flex items-center gap-3" :aria-label="`${profileName} home`">
        <span
          class="grid size-9 place-items-center rounded-full bg-slate-950 text-sm font-semibold text-white dark:bg-white dark:text-slate-950"
        >
          H
        </span>
        <span
          class="hidden text-sm font-semibold tracking-tight text-slate-950 dark:text-white sm:block"
        >
          {{ profileName }}
        </span>
      </a>

      <!-- Desktop Nav -->
      <div
        class="hidden items-center gap-1 rounded-full bg-slate-100/80 p-1 dark:bg-white/10 lg:flex"
      >
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          class="rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-300 ease-out"
          :class="
            activeSection === item.href.replace('#', '')
              ? 'bg-white text-slate-950 shadow-sm dark:bg-white dark:text-slate-950'
              : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
          "
        >
          {{ item.label }}
        </a>
      </div>

      <!-- Controls -->
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="grid size-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-950 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:text-white"
          aria-label="Toggle dark mode"
          @click="emit('toggle-theme')"
        >
          <Sun v-if="dark" :size="18" />
          <Moon v-else :size="18" />
        </button>
        <button
          type="button"
          class="grid size-10 place-items-center rounded-full bg-slate-950 text-white transition-all duration-300 ease-out hover:-translate-y-0.5 dark:bg-white dark:text-slate-950 lg:hidden"
          aria-label="Toggle navigation menu"
          :aria-expanded="menuOpen"
          @click="emit('toggle-menu')"
        >
          <X v-if="menuOpen" :size="18" />
          <Menu v-else :size="18" />
        </button>
      </div>
    </nav>

    <!-- Mobile Menu -->
    <Transition name="slide-fade">
      <div
        v-if="menuOpen"
        class="mx-auto mt-3 max-w-7xl rounded-lg border border-white/70 bg-white/90 p-3 shadow-xl shadow-slate-200/60 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/90 dark:shadow-black/30 lg:hidden"
      >
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          class="block rounded-lg px-4 py-3 text-sm font-medium text-slate-700 transition-all duration-300 ease-out hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white"
          @click="emit('close-menu')"
        >
          {{ item.label }}
        </a>
      </div>
    </Transition>
  </header>
</template>