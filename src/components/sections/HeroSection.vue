<script setup>
import { ArrowUpRight, Mail, Sparkles } from "lucide-vue-next";
import AiBackground from "../AiBackground.vue";
import { profile } from "../../data/portfolio";
</script>

<template>
  <section
    id="hero"
    class="relative isolate overflow-hidden px-4 pt-36 sm:px-6 lg:min-h-screen lg:pt-0"
  >
    <!-- Background gradients -->
    <div
      class="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_20%_10%,rgba(125,211,252,0.26),transparent_30%),radial-gradient(circle_at_85%_15%,rgba(196,181,253,0.2),transparent_28%),linear-gradient(180deg,#ffffff_0%,#f8fafc_62%,#eef6ff_100%)] dark:bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.18),transparent_30%),radial-gradient(circle_at_85%_15%,rgba(129,140,248,0.16),transparent_28%),linear-gradient(180deg,#020617_0%,#0f172a_70%,#111827_100%)]"
    />
    <div
      class="absolute inset-0 -z-10 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_82%)]"
    >
      <AiBackground />
    </div>

    <div
      class="mx-auto grid max-w-7xl items-center gap-12 pb-20 lg:min-h-screen lg:grid-cols-[1.08fr_0.92fr] lg:pb-0 lg:pt-24"
    >
      <!-- Left: Text content -->
      <div class="reveal is-visible">
        <div
          class="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-3 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/10 dark:text-slate-200"
        >
          <span
            class="grid size-6 place-items-center rounded-full bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200"
          >
            <Sparkles :size="14" />
          </span>
          {{ profile.role }}
        </div>

        <h1
          class="max-w-5xl text-5xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl"
        >
          {{ profile.name }}
        </h1>

        <p
          class="mt-6 max-w-3xl text-xl leading-8 text-slate-700 dark:text-slate-200 sm:text-2xl sm:leading-10"
        >
          {{ profile.headline }}
        </p>

        <p class="mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
          {{ profile.bio }}
        </p>

        <div class="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href="#projects"
            class="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-slate-300/60 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-sky-500/20 dark:border-white/20 dark:bg-slate-950 dark:text-white dark:shadow-black/30 dark:hover:bg-slate-900"
          >
            View Projects <ArrowUpRight :size="17" />
          </a>
          <a
            :href="profile.github"
            target="_blank"
            rel="noreferrer"
            class="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/70 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white focus:outline-none focus:ring-4 focus:ring-sky-500/20 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
          >
            <ArrowUpRight :size="17" /> GitHub
          </a>
          <a
            :href="`mailto:${profile.email}`"
            class="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/70 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white focus:outline-none focus:ring-4 focus:ring-sky-500/20 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
          >
            <Mail :size="17" /> Contact
          </a>
        </div>
      </div>

      <!-- Right: Profile card -->
      <div
        class="reveal relative mx-auto mt-12 w-full max-w-md rounded-lg border border-slate-200/80 bg-slate-950 p-5 text-white shadow-2xl shadow-slate-200/70 backdrop-blur-2xl dark:border-white/10 dark:shadow-black/30 lg:mt-0"
      >
        <div class="flex items-center justify-between">
          <span
            class="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-sky-100"
          >
            AI Systems Profile
          </span>
          <span class="flex gap-1.5">
            <span class="size-2 rounded-full bg-emerald-400" />
            <span class="size-2 rounded-full bg-sky-400" />
            <span class="size-2 rounded-full bg-violet-400" />
          </span>
        </div>
        <div class="mt-8 space-y-4">
          <div
            v-for="[label, value] in [
              ['Backend', 'ASP.NET Core, REST APIs, JWT'],
              ['NLP', 'PhoBERT, mBERT, XLM-RoBERTa'],
              ['Data', 'SQL Server, MySQL, EF'],
            ]"
            :key="label"
            class="rounded-lg border border-white/10 bg-white/[0.06] p-4"
          >
            <p class="text-xs uppercase tracking-[0.22em] text-slate-400">{{ label }}</p>
            <p class="mt-2 text-sm font-medium text-white">{{ value }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>