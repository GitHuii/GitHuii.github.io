<script setup>
import SectionHeader from "../ui/SectionHeader.vue";
import { skills } from "../../data/portfolio";
</script>

<template>
  <section id="skills" class="scroll-mt-28 px-4 py-20 sm:px-6 lg:py-28">
    <div class="reveal mx-auto max-w-7xl">
      <SectionHeader
        label="Skills"
        heading="A focused stack for intelligent backend products."
      />

      <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <div
          v-for="skill in skills"
          :key="skill.title"
          class="rounded-lg border border-slate-200/80 bg-white/75 p-6 shadow-sm backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-md dark:border-white/10 dark:bg-white/[0.06] dark:hover:shadow-black/20"
        >
          <div
            class="grid size-11 place-items-center rounded-lg bg-slate-950 text-white dark:bg-white dark:text-slate-950"
          >
            <component :is="skill.icon" :size="20" />
          </div>
          <h3 class="mt-5 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
            {{ skill.title }}
          </h3>
          <div class="mt-5 flex flex-wrap gap-2">
            <span
              v-for="item in skill.items"
              :key="item"
              class="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors duration-200 dark:border-white/10 dark:bg-white/10 dark:text-slate-200"
            >
              {{ item }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>