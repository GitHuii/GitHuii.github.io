<script setup>
import { ArrowUpRight } from "lucide-vue-next";
import { computed } from "vue";
import { formatShortDateVi } from "../utils/date";
import {
  getMobilePlatform,
  getTikTokAnchorHref,
  handleTikTokLinkClick,
} from "../utils/tiktok";

const props = defineProps({
  meal: {
    type: Object,
    default: null,
  },
  selectedDate: {
    type: String,
    required: true,
  },
  todayIso: {
    type: String,
    required: true,
  },
  hasTodayMeal: {
    type: Boolean,
    default: true,
  },
  nearestMealDate: {
    type: String,
    default: "",
  },
});

const emit = defineEmits(["go-today", "select-date"]);

const isToday = computed(() => props.selectedDate === props.todayIso);
const shortDate = computed(() => formatShortDateVi(props.selectedDate));
const nearestShortDate = computed(() =>
  props.nearestMealDate ? formatShortDateVi(props.nearestMealDate) : "",
);

const sideDishes = computed(() => {
  if (!props.meal || !Array.isArray(props.meal.sides)) return [];
  return props.meal.sides.filter((item) => item && item.name);
});

const isDesktop = computed(() => getMobilePlatform() === "desktop");

const hasExplicitVideo = (item) =>
  Boolean(item?.videoUrl && typeof item.videoUrl === "string" && item.videoUrl.trim());

const mainRecipeLink = computed(() => {
  const main = props.meal?.main;
  if (!main?.name) return "";
  if (main.videoUrl === false) return "";
  return getTikTokAnchorHref({
    dishName: main.name,
    explicitUrl: hasExplicitVideo(main) ? main.videoUrl : "",
  });
});

function getExplicitHref(item) {
  return getTikTokAnchorHref({
    dishName: item?.name || "",
    explicitUrl: hasExplicitVideo(item) ? item.videoUrl : "",
  });
}

const mainRecipeLabel = computed(() =>
  hasExplicitVideo(props.meal?.main)
    ? "Xem video cách nấu"
    : "Tìm cách nấu trên TikTok",
);

function handleRecipeClick(event, item) {
  handleTikTokLinkClick(event, {
    dishName: item?.name || "",
    explicitUrl: hasExplicitVideo(item) ? item.videoUrl : "",
  });
}
</script>

<template>
  <section
    aria-label="Danh sách món bữa tối"
    class="flex shrink-0 flex-col gap-2"
  >
    <!-- Single centered red clickable warning line when viewing another day -->
    <button
      v-if="!isToday"
      type="button"
      class="w-full py-0.5 text-center text-[14px] font-medium text-[var(--danger)] transition active:opacity-65 hover:underline underline-offset-4"
      @click="emit('go-today')"
    >
      Đang xem ngày ({{ shortDate }})
    </button>

    <!-- Editorial hairline menu rows (.rows) — zero box-in-box, clear typographic hierarchy -->
    <Transition name="meal-switch" mode="out-in">
      <div
        v-if="meal"
        :key="meal.date"
        class="no-scrollbar max-h-[42dvh] overflow-y-auto overscroll-contain border-t border-b border-[var(--line)] divide-y divide-[var(--line)]"
      >
        <!-- Row 1: Món chính (hero of the menu — Fraunces serif + high-contrast portion) -->
        <div class="grid grid-cols-[76px_1fr] items-baseline gap-x-3 py-3 sm:grid-cols-[84px_1fr]">
          <span class="text-[13px] font-medium text-[var(--muted)]">
            Món chính
          </span>

          <div class="min-w-0">
            <div class="flex items-baseline justify-between gap-2.5">
              <h2 class="font-display-dish min-w-0 flex-1 text-[19px] leading-snug font-semibold tracking-[-0.015em] text-[var(--ink)] sm:text-[20px]">
                {{ meal.main?.name || "Chưa cập nhật" }}
              </h2>
              <span
                v-if="meal.main?.amount"
                class="shrink-0 text-[15px] font-semibold text-[var(--ink)] tabular-nums"
              >
                {{ meal.main.amount }}
              </span>
            </div>

            <a
              v-if="mainRecipeLink"
              :href="mainRecipeLink"
              :target="isDesktop ? '_blank' : undefined"
              :rel="isDesktop ? 'noopener noreferrer' : undefined"
              class="mt-1 inline-flex items-center gap-0.5 text-[14px] font-medium text-[var(--accent)] underline decoration-[var(--accent)]/45 underline-offset-4 transition hover:decoration-[var(--accent)] active:opacity-70"
              @click="handleRecipeClick($event, meal.main)"
            >
              <span>{{ mainRecipeLabel }}</span>
              <ArrowUpRight :size="15" :stroke-width="2" />
            </a>
          </div>
        </div>

        <!-- Row 2: Món rau (clear second tier) -->
        <div
          v-if="meal.veggie?.name"
          class="grid grid-cols-[76px_1fr] items-baseline gap-x-3 py-2.5 sm:grid-cols-[84px_1fr]"
        >
          <span class="text-[13px] font-medium text-[var(--muted)]">
            Món rau
          </span>

          <div class="min-w-0">
            <div class="flex items-baseline justify-between gap-2.5">
              <p class="min-w-0 flex-1 text-[16px] leading-snug font-medium text-[var(--ink)]">
                {{ meal.veggie.name }}
              </p>
              <span
                v-if="meal.veggie?.amount"
                class="shrink-0 text-[14px] font-medium text-[var(--ink)]/80 tabular-nums"
              >
                {{ meal.veggie.amount }}
              </span>
            </div>

            <a
              v-if="hasExplicitVideo(meal.veggie)"
              :href="getExplicitHref(meal.veggie)"
              :target="isDesktop ? '_blank' : undefined"
              :rel="isDesktop ? 'noopener noreferrer' : undefined"
              class="mt-1 inline-flex items-center gap-0.5 text-[14px] font-medium text-[var(--accent)] underline decoration-[var(--accent)]/45 underline-offset-4 transition hover:decoration-[var(--accent)] active:opacity-70"
              @click="handleRecipeClick($event, meal.veggie)"
            >
              <span>Xem cách nấu</span>
              <ArrowUpRight :size="15" :stroke-width="2" />
            </a>
          </div>
        </div>

        <!-- Row 3: Món phụ (supporting tier) -->
        <div
          v-if="sideDishes.length > 0"
          class="grid grid-cols-[76px_1fr] items-baseline gap-x-3 py-2.5 sm:grid-cols-[84px_1fr]"
        >
          <span class="text-[13px] font-medium text-[var(--muted)]">
            Món phụ
          </span>

          <ul class="m-0 min-w-0 list-none space-y-1.5 p-0">
            <li
              v-for="(side, idx) in sideDishes"
              :key="`${side.name}-${idx}`"
              class="flex items-baseline justify-between gap-2 text-[15px] leading-snug"
            >
              <span class="min-w-0 flex-1 font-normal text-[var(--ink)]/90">
                {{ side.name }}
                <a
                  v-if="hasExplicitVideo(side)"
                  :href="getExplicitHref(side)"
                  :target="isDesktop ? '_blank' : undefined"
                  :rel="isDesktop ? 'noopener noreferrer' : undefined"
                  class="ml-1 inline-flex items-center text-[13px] font-medium text-[var(--accent)] underline underline-offset-3"
                  @click="handleRecipeClick($event, side)"
                >
                  Cách nấu
                  <ArrowUpRight :size="13" />
                </a>
              </span>
              <span
                v-if="side.amount"
                class="shrink-0 text-[14px] text-[var(--muted)] tabular-nums"
              >
                {{ side.amount }}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Empty State -->
      <div
        v-else
        key="empty"
        class="border-t border-b border-[var(--line)] py-6 text-center"
      >
        <p class="text-[16px] font-semibold text-[var(--ink)]">
          Chưa có thực đơn cho ngày {{ shortDate }}
        </p>
        <p class="mt-1 text-[14px] text-[var(--muted)]">
          Mẹ nhắn hỏi Huy bữa tối nay ăn gì hoặc chọn ngày khác trên lịch.
        </p>
        <div class="mt-3 flex items-center justify-center gap-4">
          <button
            v-if="!isToday && hasTodayMeal"
            type="button"
            class="text-[14px] font-medium text-[var(--accent)] underline underline-offset-4"
            @click="emit('go-today')"
          >
            Quay về hôm nay
          </button>
          <button
            v-else-if="nearestMealDate"
            type="button"
            class="text-[14px] font-medium text-[var(--accent)] underline underline-offset-4"
            @click="emit('select-date', nearestMealDate)"
          >
            Xem thực đơn từ {{ nearestShortDate }} →
          </button>
        </div>
      </div>
    </Transition>
  </section>
</template>
