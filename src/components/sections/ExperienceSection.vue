<script setup>
import SectionHeader from "../ui/SectionHeader.vue";
import { experience } from "../../data/portfolio";
</script>

<template>
  <section id="experience" class="scroll-mt-28 px-4 py-20 sm:px-6 lg:py-28">
    <div class="reveal mx-auto max-w-7xl">
      <SectionHeader
        label="Experience"
        heading="Early professional experience with backend delivery."
      />

      <div class="space-y-5">
        <article
          v-for="item in experience"
          :key="item.company"
          class="rounded-lg border border-slate-200/80 bg-white/75 p-7 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06] sm:p-8"
        >
          <div class="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div class="flex gap-4">
              <span
                class="grid size-12 shrink-0 place-items-center rounded-lg bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200"
              >
                <component :is="item.icon" :size="22" />
              </span>
              <div>
                <h3
                  class="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white"
                >
                  {{ item.company }}
                </h3>
                <p class="mt-1 text-slate-600 dark:text-slate-300">{{ item.role }}</p>
              </div>
            </div>
            <span
              class="w-fit rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-200"
            >
              {{ item.year }}
            </span>
          </div>
          <div class="mt-7 grid gap-3 md:grid-cols-2">
            <p
              v-for="point in item.points"
              :key="point"
              class="rounded-lg bg-slate-50 p-5 leading-7 text-slate-600 dark:bg-white/10 dark:text-slate-300"
            >
              {{ point }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>