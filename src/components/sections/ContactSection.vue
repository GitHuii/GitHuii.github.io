<script setup>
import { ArrowUpRight, Send } from "lucide-vue-next";
import SectionHeader from "../ui/SectionHeader.vue";
import { contactLinks, profile } from "../../data/portfolio";

const isExternal = (href) => href.startsWith("http");
</script>

<template>
  <section id="contact" class="scroll-mt-28 px-4 py-20 sm:px-6 lg:py-28">
    <div class="reveal mx-auto max-w-7xl">
      <SectionHeader
        label="Contact"
        heading="Open to backend, AI/NLP, and applied engineering opportunities."
        description="For recruiter conversations, collaboration, or project discussion, the fastest path is email or GitHub."
      />

      <div class="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <!-- CTA card -->
        <div
          class="rounded-lg bg-slate-950 p-8 text-white shadow-xl shadow-slate-200/70 dark:shadow-black/20"
        >
          <h3 class="text-3xl font-semibold tracking-tight">Let's build useful AI software.</h3>
          <p class="mt-5 leading-8 text-slate-300">
            I bring backend fundamentals, API thinking, and NLP experimentation into systems
            that are understandable and maintainable.
          </p>
          <a
            :href="`mailto:${profile.email}`"
            class="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/15 focus:outline-none focus:ring-4 focus:ring-sky-500/20"
          >
            <Send :size="17" /> Send Email
          </a>
        </div>

        <!-- Contact links -->
        <div class="grid gap-4">
          <a
            v-for="link in contactLinks"
            :key="link.label"
            :href="link.href"
            :target="isExternal(link.href) ? '_blank' : undefined"
            :rel="isExternal(link.href) ? 'noreferrer' : undefined"
            class="group flex items-center justify-between gap-5 rounded-lg border border-slate-200/80 bg-white/75 p-5 shadow-sm backdrop-blur-xl transition-all duration-400 ease-out hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-white/[0.06]"
          >
            <span class="flex min-w-0 items-center gap-4">
              <span
                class="grid size-12 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-800 dark:bg-white/10 dark:text-slate-100"
              >
                <component :is="link.icon" :size="21" />
              </span>
              <span class="min-w-0">
                <span
                  class="block text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400"
                >
                  {{ link.label }}
                </span>
                <span
                  class="mt-1 block truncate text-lg font-semibold tracking-tight text-slate-950 dark:text-white"
                >
                  {{ link.value }}
                </span>
              </span>
            </span>
            <ArrowUpRight
              class="shrink-0 text-slate-400 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-slate-950 dark:group-hover:text-white"
              :size="20"
            />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>