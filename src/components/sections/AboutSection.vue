<script setup>
import SectionHeader from "../ui/SectionHeader.vue";
import { metrics, profile } from "../../data/portfolio";
</script>

<template>
  <section id="about" class="scroll-mt-28 px-4 py-20 sm:px-6 lg:py-28">
    <div class="reveal mx-auto max-w-7xl">
      <SectionHeader
        label="About"
        heading="Backend rigor with AI/NLP curiosity."
        description="I build practical software systems where model output, API design, and data persistence need to work together cleanly."
      />

      <div class="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
        <!-- Bio + Metrics -->
        <div
          class="rounded-lg border border-slate-200/80 bg-white/75 p-7 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06] sm:p-9"
        >
          <p class="text-lg leading-9 text-slate-700 dark:text-slate-200">{{ profile.bio }}</p>
          <div class="mt-8 grid gap-4 sm:grid-cols-3">
            <div
              v-for="metric in metrics"
              :key="metric.label"
              class="rounded-lg bg-slate-100/80 p-5 dark:bg-white/10"
            >
              <p class="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">
                {{ metric.value }}
              </p>
              <p class="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {{ metric.label }}
              </p>
            </div>
          </div>
        </div>

        <!-- Focus card -->
        <div
          class="rounded-lg border border-slate-200/80 bg-slate-950 p-7 text-white shadow-xl shadow-slate-200/70 dark:border-white/10 dark:shadow-black/20 sm:p-8"
        >
          <p class="text-sm font-semibold uppercase tracking-[0.22em] text-sky-200">
            Current Focus
          </p>
          <h3 class="mt-5 text-2xl font-semibold tracking-tight">
            AI-assisted systems that are useful beyond demos.
          </h3>
          <p class="mt-5 leading-8 text-slate-300">
            My strongest overlap is backend engineering for intelligent applications: APIs,
            authentication, databases, and NLP workflows.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>