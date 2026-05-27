<script setup>
import { ArrowUpRight } from "lucide-vue-next";
import SectionHeader from "../ui/SectionHeader.vue";
import { projects } from "../../data/portfolio";
</script>

<template>
  <section id="projects" class="scroll-mt-28 px-4 py-20 sm:px-6 lg:py-28">
    <div class="reveal mx-auto max-w-7xl">
      <SectionHeader
        label="Projects"
        heading="Selected engineering work with practical AI and backend depth."
      />

      <div class="grid gap-5 lg:grid-cols-3">
        <a
          v-for="project in projects"
          :key="project.title"
          :href="project.href"
          target="_blank"
          rel="noreferrer"
          class="group rounded-lg border p-6 shadow-sm backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-2 focus:outline-none focus:ring-4 focus:ring-sky-500/20"
          :class="
            project.featured
              ? 'border-slate-300 bg-slate-950 text-white shadow-xl shadow-slate-200/70 dark:border-white/10 dark:shadow-black/20'
              : 'border-slate-200/80 bg-white/75 text-slate-950 dark:border-white/10 dark:bg-white/[0.06] dark:text-white'
          "
        >
          <div class="flex items-start justify-between gap-4">
            <span
              class="grid size-12 place-items-center rounded-lg"
              :class="
                project.featured
                  ? 'bg-white/10 text-sky-200'
                  : 'bg-slate-100 text-slate-800 dark:bg-white/10 dark:text-slate-100'
              "
            >
              <component :is="project.icon" :size="22" />
            </span>
            <ArrowUpRight
              class="mt-1 opacity-50 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
              :size="20"
            />
          </div>
          <p
            class="mt-6 text-sm font-semibold uppercase tracking-[0.18em]"
            :class="project.featured ? 'text-sky-200' : 'text-sky-600 dark:text-sky-300'"
          >
            {{ project.type }}
          </p>
          <h3 class="mt-3 text-2xl font-semibold tracking-tight">{{ project.title }}</h3>
          <p
            class="mt-4 leading-7"
            :class="project.featured ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'"
          >
            {{ project.description }}
          </p>
          <div class="mt-6 flex flex-wrap gap-2">
            <span
              v-for="tag in project.tags"
              :key="tag"
              class="rounded-full px-3 py-1.5 text-xs font-semibold"
              :class="
                project.featured
                  ? 'bg-white/10 text-slate-100'
                  : 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200'
              "
            >
              {{ tag }}
            </span>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>