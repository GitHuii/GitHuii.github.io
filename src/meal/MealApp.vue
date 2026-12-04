<script setup>
import { Moon, Sun } from "lucide-vue-next";
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import MealCarousel3D from "./components/MealCarousel3D.vue";
import MealDetails from "./components/MealDetails.vue";
import MonthCalendarModal from "./components/MonthCalendarModal.vue";
import {
  addDaysISO,
  diffDaysISO,
  formatFullDateVi,
  getTodayISO,
} from "./utils/date";

const THEME_STORAGE_KEY = "huii-meal-theme";

const loading = ref(true);
const loadError = ref("");
const mealData = ref({
  title: "Thực đơn bữa tối",
  updatedAt: "",
  meals: [],
});

const todayIso = ref(getTodayISO());
const tomorrowIso = computed(() => addDaysISO(todayIso.value, 1));
const selectedDate = ref(todayIso.value);
const calendarOpen = ref(false);
const dark = ref(false);

const sortedMeals = computed(() => {
  const list = Array.isArray(mealData.value.meals) ? mealData.value.meals : [];
  return [...list].sort((a, b) => a.date.localeCompare(b.date));
});

const mealMap = computed(() => {
  const map = new Map();
  for (const item of sortedMeals.value) {
    if (item?.date) map.set(item.date, item);
  }
  return map;
});

const scheduledDates = computed(() => new Set(mealMap.value.keys()));

const hasTodayMeal = computed(() => mealMap.value.has(todayIso.value));
const activeMeal = computed(() => mealMap.value.get(selectedDate.value) ?? null);

const nearestMealDate = computed(() => {
  if (!sortedMeals.value.length) return "";
  const upcoming = sortedMeals.value.find(
    (item) => item.date >= todayIso.value,
  );
  return (upcoming || sortedMeals.value[0]).date;
});

const carouselActiveIndex = computed(() => {
  if (!sortedMeals.value.length) return 0;
  const exact = sortedMeals.value.findIndex(
    (item) => item.date === selectedDate.value,
  );
  if (exact !== -1) return exact;

  let bestIdx = 0;
  let bestDist = Infinity;
  sortedMeals.value.forEach((item, idx) => {
    const dist = Math.abs(diffDaysISO(item.date, selectedDate.value));
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = idx;
    }
  });
  return bestIdx;
});

const formattedSelectedDate = computed(() =>
  formatFullDateVi(selectedDate.value),
);

const isTodaySelected = computed(() => selectedDate.value === todayIso.value);
const isTomorrowSelected = computed(
  () => selectedDate.value === tomorrowIso.value,
);

const glassBubbleStyle = computed(() => {
  if (isTodaySelected.value) {
    return { transform: "translate3d(0%, 0, 0) scale(1)", opacity: 1 };
  }
  if (isTomorrowSelected.value) {
    return { transform: "translate3d(100%, 0, 0) scale(1)", opacity: 1 };
  }
  return { transform: "translate3d(50%, 0, 0) scale(0.88)", opacity: 0 };
});

function applyTheme(isDark) {
  dark.value = isDark;
  document.documentElement.classList.toggle("dark", isDark);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", isDark ? "#2b241e" : "#f6f1e7");
  }
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
  } catch {
    // ignore storage errors
  }
}

function toggleTheme() {
  applyTheme(!dark.value);
}

function handleSelectCarouselIndex(index) {
  const target = sortedMeals.value[index];
  if (target) {
    selectedDate.value = target.date;
  }
}

function handleSelectDate(iso) {
  selectedDate.value = iso;
}

function goToday() {
  selectedDate.value = todayIso.value;
}

function goTomorrow() {
  selectedDate.value = tomorrowIso.value;
}

async function fetchMeals() {
  loading.value = true;
  loadError.value = "";
  try {
    const res = await fetch("/meal/data.json", { cache: "no-store" });
    if (!res.ok) {
      throw new Error(`Không tải được dữ liệu (${res.status})`);
    }
    const json = await res.json();
    mealData.value = {
      title: json.title || "Thực đơn bữa tối",
      updatedAt: json.updatedAt || "",
      meals: Array.isArray(json.meals) ? json.meals : [],
    };
    selectedDate.value = todayIso.value;
  } catch (err) {
    loadError.value =
      err instanceof Error ? err.message : "Đã có lỗi khi tải thực đơn.";
  } finally {
    loading.value = false;
  }
}

function handleKeydown(event) {
  if (calendarOpen.value || !sortedMeals.value.length) return;
  if (event.key === "ArrowLeft") {
    const n = sortedMeals.value.length;
    const prev = (carouselActiveIndex.value - 1 + n) % n;
    handleSelectCarouselIndex(prev);
  } else if (event.key === "ArrowRight") {
    const n = sortedMeals.value.length;
    const next = (carouselActiveIndex.value + 1) % n;
    handleSelectCarouselIndex(next);
  }
}

onMounted(() => {
  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    savedTheme = null;
  }
  applyTheme(savedTheme === "dark");

  fetchMeals();
  window.addEventListener("keydown", handleKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", handleKeydown);
});
</script>

<template>
  <div
    class="mx-auto flex h-[100dvh] w-full max-w-[460px] flex-col justify-between overflow-hidden px-5 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] sm:py-5"
  >
    <!-- Quiet Top Bar + Artistic Date + Liquid Glass Switcher -->
    <header class="shrink-0">
      <div class="flex items-center justify-between">
        <span class="text-[13px] font-medium text-[var(--muted)]">
          {{ mealData.title }}
        </span>

        <button
          type="button"
          :aria-label="dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'"
          class="grid size-9 place-items-center rounded-full text-[var(--muted)] transition hover:bg-[var(--surface)] hover:text-[var(--ink)] active:scale-95"
          @click="toggleTheme"
        >
          <Sun v-if="dark" :size="17" :stroke-width="1.75" />
          <Moon v-else :size="17" :stroke-width="1.75" />
        </button>
      </div>

      <!-- Floating Artistic Date + Sliding Liquid Glass Bubble -->
      <div class="mt-0.5 flex flex-col items-center gap-3">
        <button
          type="button"
          aria-label="Mở lịch chọn ngày"
          class="font-display-art whitespace-nowrap px-1 text-center text-[clamp(30px,8vw,38px)] leading-[1.1] font-medium italic tracking-[-0.025em] text-[var(--ink)] transition active:scale-[0.98] hover:opacity-75"
          @click="calendarOpen = true"
        >
          {{ formattedSelectedDate }}
        </button>

        <div
          role="tablist"
          aria-label="Chuyển nhanh ngày"
          class="glass-track grid w-full max-w-[256px] grid-cols-2 rounded-full p-[3px]"
        >
          <span
            aria-hidden="true"
            class="glass-bubble"
            :style="glassBubbleStyle"
          />

          <button
            type="button"
            role="tab"
            :aria-selected="isTodaySelected"
            class="relative z-10 flex h-9 items-center justify-center rounded-full text-[14px] transition-colors duration-250"
            :class="
              isTodaySelected
                ? 'font-semibold text-[var(--ink)]'
                : 'font-normal text-[var(--muted)] hover:text-[var(--ink)]'
            "
            @click="goToday"
          >
            Hôm nay
          </button>

          <button
            type="button"
            role="tab"
            :aria-selected="isTomorrowSelected"
            class="relative z-10 flex h-9 items-center justify-center rounded-full text-[14px] transition-colors duration-250"
            :class="
              isTomorrowSelected
                ? 'font-semibold text-[var(--ink)]'
                : 'font-normal text-[var(--muted)] hover:text-[var(--ink)]'
            "
            @click="goTomorrow"
          >
            Ngày mai
          </button>
        </div>
      </div>
    </header>

    <!-- Main Full-Viewport Content -->
    <main class="flex min-h-0 flex-1 flex-col justify-between gap-2 pt-2">
      <!-- Loading Skeleton -->
      <div
        v-if="loading"
        class="flex flex-1 flex-col items-center justify-center gap-6"
      >
        <div class="size-56 animate-pulse rounded-[18px] bg-[var(--surface)]" />
        <div class="w-full space-y-3 border-t border-[var(--line)] pt-4">
          <div class="h-5 w-3/4 animate-pulse rounded bg-[var(--surface)]" />
          <div class="h-5 w-1/2 animate-pulse rounded bg-[var(--surface)]" />
          <div class="h-5 w-2/3 animate-pulse rounded bg-[var(--surface)]" />
        </div>
      </div>

      <!-- Error State -->
      <div
        v-else-if="loadError"
        class="my-auto border-t border-b border-[var(--line)] py-6 text-center"
      >
        <p class="text-[16px] font-semibold text-[var(--ink)]">
          Không tải được dữ liệu thực đơn
        </p>
        <p class="mt-1 text-[14px] text-[var(--muted)]">{{ loadError }}</p>
        <button
          type="button"
          class="mt-3 text-[14px] font-medium text-[var(--accent)] underline underline-offset-4"
          @click="fetchMeals"
        >
          Thử tải lại
        </button>
      </div>

      <!-- Active Content -->
      <template v-else>
        <MealCarousel3D
          v-if="sortedMeals.length > 0"
          :meals="sortedMeals"
          :active-index="carouselActiveIndex"
          :today-iso="todayIso"
          :dim-all="!activeMeal"
          @select-index="handleSelectCarouselIndex"
        />

        <MealDetails
          :meal="activeMeal"
          :selected-date="selectedDate"
          :today-iso="todayIso"
          :has-today-meal="hasTodayMeal"
          :nearest-meal-date="nearestMealDate"
          @go-today="goToday"
          @select-date="handleSelectDate"
        />
      </template>
    </main>

    <!-- Month Calendar Modal -->
    <MonthCalendarModal
      :open="calendarOpen"
      :selected-date="selectedDate"
      :today-iso="todayIso"
      :scheduled-dates="scheduledDates"
      @close="calendarOpen = false"
      @select-date="handleSelectDate"
      @go-today="goToday"
    />
  </div>
</template>
