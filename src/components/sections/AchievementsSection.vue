<script setup>
import SectionHeader from "../ui/SectionHeader.vue";
import { achievements } from "../../data/portfolio";
</script>

<template>
  <section id="achievements" class="scroll-mt-28 px-4 py-20 sm:px-6 lg:py-28">
    <div class="reveal mx-auto max-w-7xl">
      <SectionHeader
        label="Achievements"
        heading="Signals of consistency and technical drive."
      />

      <div class="grid gap-5 md:grid-cols-2">
        <div
          v-for="item in achievements"
          :key="item.title"
          class="flex items-center gap-5 rounded-lg border border-slate-200/80 bg-white/75 p-6 shadow-sm backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-white/[0.06]"
        >
          <span
            class="grid size-14 shrink-0 place-items-center rounded-lg bg-slate-950 text-white dark:bg-white dark:text-slate-950"
          >
            <component :is="item.icon" :size="24" />
          </span>
          <h3
            class="text-xl font-semibold tracking-tight text-slate-950 dark:text-white"
          >
            {{ item.title }}
          </h3>
        </div>
      </div>
    </div>
  </section>
</template>