<script setup>
import { ChevronLeft, ChevronRight, X } from "lucide-vue-next";
import { computed, ref, watch } from "vue";
import {
  formatMonthTitleVi,
  getMonthGrid,
  parseDateISO,
} from "../utils/date";

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  selectedDate: {
    type: String,
    required: true,
  },
  todayIso: {
    type: String,
    required: true,
  },
  scheduledDates: {
    type: Set,
    required: true,
  },
});

const emit = defineEmits(["close", "select-date", "go-today"]);

const viewYear = ref(2026);
const viewMonth = ref(11);

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      const target = parseDateISO(props.selectedDate || props.todayIso);
      viewYear.value = target.getFullYear();
      viewMonth.value = target.getMonth();
    }
  },
  { immediate: true },
);

const monthTitle = computed(() =>
  formatMonthTitleVi(viewYear.value, viewMonth.value),
);

const cells = computed(() => getMonthGrid(viewYear.value, viewMonth.value));

const DAY_HEADERS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

function shiftMonth(delta) {
  const next = new Date(viewYear.value, viewMonth.value + delta, 1);
  viewYear.value = next.getFullYear();
  viewMonth.value = next.getMonth();
}

function chooseDate(iso) {
  emit("select-date", iso);
  emit("close");
}

function jumpToday() {
  emit("go-today");
  emit("close");
}
</script>

<template>
  <Transition name="sheet">
    <div
      v-if="open"
      role="dialog"
      aria-modal="true"
      aria-label="Chọn ngày xem thực đơn"
      class="fixed inset-0 z-[100] flex items-end justify-center bg-black/45 p-3 backdrop-blur-xs sm:items-center"
      @click.self="emit('close')"
    >
      <div
        class="sheet-panel w-full max-w-md rounded-[22px] border border-[var(--line-strong)] bg-[var(--bg)] p-5 shadow-2xl"
      >
        <!-- Header -->
        <div class="flex items-center justify-between gap-2 pb-3 border-b border-[var(--line)]">
          <div>
            <h2 class="font-display-art text-[20px] font-semibold text-[var(--ink)]">
              Chọn ngày thực đơn
            </h2>
            <p class="mt-0.5 text-[13px] text-[var(--muted)]">
              Ngày có chấm là đã có món sẵn
            </p>
          </div>
          <button
            type="button"
            aria-label="Đóng lịch"
            class="grid size-11 place-items-center rounded-full text-[var(--ink)] transition hover:bg-[var(--surface)]"
            @click="emit('close')"
          >
            <X :size="20" :stroke-width="1.75" />
          </button>
        </div>

        <!-- Month Switcher -->
        <div class="mt-3 flex items-center justify-between">
          <button
            type="button"
            aria-label="Tháng trước"
            class="grid size-11 place-items-center rounded-full text-[var(--ink)] transition hover:bg-[var(--surface)]"
            @click="shiftMonth(-1)"
          >
            <ChevronLeft :size="19" :stroke-width="1.75" />
          </button>
          <span class="text-[15px] font-semibold text-[var(--ink)]">
            {{ monthTitle }}
          </span>
          <button
            type="button"
            aria-label="Tháng sau"
            class="grid size-11 place-items-center rounded-full text-[var(--ink)] transition hover:bg-[var(--surface)]"
            @click="shiftMonth(1)"
          >
            <ChevronRight :size="19" :stroke-width="1.75" />
          </button>
        </div>

        <!-- Weekday Headers -->
        <div class="mt-2 grid grid-cols-7 gap-1 text-center">
          <span
            v-for="label in DAY_HEADERS"
            :key="label"
            class="py-1 text-[13px] font-medium text-[var(--muted)]"
          >
            {{ label }}
          </span>
        </div>

        <!-- Day Cells -->
        <div class="mt-1 grid grid-cols-7 gap-1">
          <template v-for="(cell, idx) in cells" :key="idx">
            <div v-if="!cell" class="h-11" />
            <button
              v-else
              type="button"
              class="relative flex h-11 flex-col items-center justify-center rounded-xl text-[14px] tabular-nums transition active:scale-95"
              :class="[
                cell.iso === selectedDate
                  ? 'bg-[var(--ink)] font-semibold text-[var(--bg)]'
                  : cell.iso === todayIso
                    ? 'border border-[var(--accent)] font-semibold text-[var(--accent)]'
                    : scheduledDates.has(cell.iso)
                      ? 'font-medium text-[var(--ink)] hover:bg-[var(--surface)]'
                      : 'text-[var(--muted)]/55 hover:bg-[var(--surface)]/60',
              ]"
              @click="chooseDate(cell.iso)"
            >
              <span>{{ cell.day }}</span>
              <span
                v-if="scheduledDates.has(cell.iso)"
                class="mt-0.5 size-1 rounded-full"
                :class="
                  cell.iso === selectedDate
                    ? 'bg-[var(--bg)]'
                    : 'bg-[var(--accent)]'
                "
              />
            </button>
          </template>
        </div>

        <!-- Footer Actions -->
        <div class="mt-4 flex items-center gap-2.5 border-t border-[var(--line)] pt-4">
          <button
            type="button"
            class="h-11 flex-1 rounded-full bg-[var(--accent)] px-5 text-[15px] font-medium text-[var(--accent-ink)] transition active:scale-[0.98] hover:opacity-92"
            @click="jumpToday"
          >
            Về hôm nay
          </button>
          <button
            type="button"
            class="h-11 rounded-full border border-[var(--line-strong)] px-5 text-[15px] font-medium text-[var(--ink)] transition hover:bg-[var(--surface)]"
            @click="emit('close')"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>
