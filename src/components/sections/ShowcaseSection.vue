<script setup>
import SectionHeader from "../ui/SectionHeader.vue";
import { showcase } from "../../data/portfolio";
</script>

<template>
  <section
    id="ai-showcase"
    class="scroll-mt-28 bg-slate-50/80 px-4 py-20 dark:bg-slate-900/30 sm:px-6 lg:py-28"
  >
    <div class="reveal mx-auto max-w-7xl">
      <SectionHeader
        label="AI/NLP Showcase"
        heading="Transformer-based Vietnamese NLP, presented with backend discipline."
        description="The showcase emphasizes the engineering layers behind a semantic similarity system: model selection, inference workflows, acceleration, and integration thinking."
      />

      <div class="grid gap-5 md:grid-cols-2">
        <div
          v-for="item in showcase"
          :key="item.title"
          class="rounded-lg border border-slate-200/80 bg-white/75 p-7 backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-white/[0.06]"
        >
          <span
            class="grid size-12 place-items-center rounded-lg bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200"
          >
            <component :is="item.icon" :size="22" />
          </span>
          <h3
            class="mt-5 text-xl font-semibold tracking-tight text-slate-950 dark:text-white"
          >
            {{ item.title }}
          </h3>
          <p class="mt-3 leading-7 text-slate-600 dark:text-slate-300">{{ item.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>