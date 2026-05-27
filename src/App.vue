<script setup>
import { Sparkles } from "lucide-vue-next";
import { onMounted, ref } from "vue";
import TheHeader from "./components/layout/TheHeader.vue";
import TheFooter from "./components/layout/TheFooter.vue";
import HeroSection from "./components/sections/HeroSection.vue";
import AboutSection from "./components/sections/AboutSection.vue";
import SkillsSection from "./components/sections/SkillsSection.vue";
import ExperienceSection from "./components/sections/ExperienceSection.vue";
import ProjectsSection from "./components/sections/ProjectsSection.vue";
import ShowcaseSection from "./components/sections/ShowcaseSection.vue";
import AchievementsSection from "./components/sections/AchievementsSection.vue";
import ContactSection from "./components/sections/ContactSection.vue";
import { useTheme } from "./composables/useTheme";
import { useScrollObserver } from "./composables/useScrollObserver";
import { profile } from "./data/portfolio";

const { dark, setTheme, initTheme } = useTheme();
const { activeSection } = useScrollObserver();

const loading = ref(true);
const menuOpen = ref(false);

onMounted(() => {
  initTheme();
  window.setTimeout(() => (loading.value = false), 650);
});
</script>

<template>
  <!-- Loading screen -->
  <Transition name="fade">
    <div
      v-if="loading"
      class="fixed inset-0 z-[100] grid place-items-center bg-white text-slate-950 dark:bg-slate-950 dark:text-white"
    >
      <div
        class="flex items-center gap-3 rounded-full border border-slate-200/80 bg-white/80 px-5 py-3 shadow-2xl shadow-slate-200/60 backdrop-blur-xl dark:border-white/10 dark:bg-white/10 dark:shadow-black/30"
      >
        <span
          class="grid size-7 animate-spin place-items-center rounded-full bg-slate-950 text-white dark:bg-white dark:text-slate-950"
        >
          <Sparkles :size="15" />
        </span>
        <span class="text-sm font-medium tracking-tight">Loading portfolio</span>
      </div>
    </div>
  </Transition>

  <div
    class="min-h-screen overflow-hidden bg-white text-slate-950 antialiased selection:bg-sky-200 selection:text-slate-950 dark:bg-slate-950 dark:text-white"
  >
    <TheHeader
      :active-section="activeSection"
      :dark="dark"
      :menu-open="menuOpen"
      :profile-name="profile.name"
      @toggle-theme="setTheme(!dark)"
      @toggle-menu="menuOpen = !menuOpen"
      @close-menu="menuOpen = false"
    />

    <main>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <ShowcaseSection />
      <AchievementsSection />
      <ContactSection />
    </main>

    <TheFooter :profile-name="profile.name" />
  </div>
</template>