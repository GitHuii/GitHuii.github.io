<script setup>
import { ChevronLeft, ChevronRight, UtensilsCrossed } from "lucide-vue-next";
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { formatShortDateVi, getRelativeLabelVi } from "../utils/date";

const props = defineProps({
  meals: {
    type: Array,
    required: true,
  },
  activeIndex: {
    type: Number,
    required: true,
  },
  todayIso: {
    type: String,
    required: true,
  },
  dimAll: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["select-index"]);

const stageRef = ref(null);
const viewportWidth = ref(typeof window !== "undefined" ? window.innerWidth : 390);
const viewportHeight = ref(typeof window !== "undefined" ? window.innerHeight : 844);
const isDragging = ref(false);
const dragDeltaX = ref(0);
const brokenImages = ref({});

let pointerId = null;
let startX = 0;
let startY = 0;
let startTime = 0;
let dragAxis = null;
let suppressClickUntil = 0;

const isCompact = computed(() => viewportWidth.value < 640);
const isShortScreen = computed(() => viewportHeight.value < 740);
const dragStepPx = computed(() => (isCompact.value ? 120 : 165));
const circleRadius = computed(() => {
  if (isCompact.value) {
    return isShortScreen.value ? 148 : 172;
  }
  return 228;
});

const canWrap = computed(() => props.meals.length >= 5);

const virtualIndex = computed(
  () => props.activeIndex - dragDeltaX.value / dragStepPx.value,
);

function normalizeIndex(idx) {
  const n = props.meals.length;
  if (n === 0) return 0;
  if (canWrap.value) {
    return ((idx % n) + n) % n;
  }
  return Math.max(0, Math.min(n - 1, idx));
}

function getSignedOffset(index) {
  const n = props.meals.length;
  let diff = index - virtualIndex.value;
  if (canWrap.value && n > 0) {
    diff = ((((diff % n) + n + n / 2) % n) - n / 2);
  }
  return diff;
}

const visibleCards = computed(() => {
  return props.meals
    .map((meal, index) => {
      const offset = getSignedOffset(index);
      const absOffset = Math.abs(offset);
      const isCenter = absOffset < 0.35;

      const angleDeg = offset * 38;
      const angleRad = (angleDeg * Math.PI) / 180;
      const r = circleRadius.value;

      const tx = Math.sin(angleRad) * r;
      const tz = (Math.cos(angleRad) - 1) * (r * 1.15);
      const ry = -angleDeg * 0.78;
      const scale = Math.max(0.72, 1 - absOffset * 0.145);
      const baseBlur = absOffset < 0.08 ? 0 : Math.min(8, absOffset * 4.8);
      const blurPx = props.dimAll ? Math.max(4, baseBlur) : baseBlur;
      const opacity = Math.max(
        0,
        (1 - absOffset * 0.42) * (props.dimAll ? 0.55 : 1),
      );
      const saturate = Math.max(0.55, 1 - absOffset * 0.25);
      const zIndex = Math.round(50 - absOffset * 10);

      return {
        meal,
        index,
        absOffset,
        isCenter,
        relativeLabel: getRelativeLabelVi(meal.date, props.todayIso),
        shortDate: formatShortDateVi(meal.date),
        style: {
          transform: `translate3d(${tx.toFixed(1)}px, 0px, ${tz.toFixed(1)}px) rotateY(${ry.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
          filter: `blur(${blurPx.toFixed(2)}px) saturate(${saturate.toFixed(2)})`,
          opacity: opacity.toFixed(3),
          zIndex,
          transition: isDragging.value
            ? "none"
            : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), filter 380ms ease, opacity 380ms ease",
        },
      };
    })
    .filter((item) => item.absOffset <= 2.35);
});

const visibleDots = computed(() => {
  const n = props.meals.length;
  const maxDots = 11;
  if (n <= maxDots) {
    return props.meals.map((meal, idx) => ({ meal, idx }));
  }
  const half = Math.floor(maxDots / 2);
  let start = Math.max(0, props.activeIndex - half);
  if (start + maxDots > n) start = n - maxDots;
  return props.meals
    .slice(start, start + maxDots)
    .map((meal, offset) => ({ meal, idx: start + offset }));
});

function goBy(delta) {
  if (!props.meals.length) return;
  const next = normalizeIndex(props.activeIndex + delta);
  if (next !== props.activeIndex) {
    emit("select-index", next);
  }
}

function onCardClick(card) {
  if (Date.now() < suppressClickUntil) return;
  if (card.index !== props.activeIndex || props.dimAll) {
    emit("select-index", card.index);
  }
}

function onPointerDown(event) {
  if (props.meals.length <= 1) return;
  if (event.button !== undefined && event.button !== 0) return;

  pointerId = event.pointerId;
  startX = event.clientX;
  startY = event.clientY;
  startTime = performance.now();
  dragAxis = null;
  dragDeltaX.value = 0;
  isDragging.value = false;
}

function onPointerMove(event) {
  if (pointerId === null || event.pointerId !== pointerId) return;

  const dx = event.clientX - startX;
  const dy = event.clientY - startY;

  if (dragAxis === null) {
    if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
    if (Math.abs(dx) >= Math.abs(dy)) {
      dragAxis = "x";
      isDragging.value = true;
      stageRef.value?.setPointerCapture?.(pointerId);
    } else {
      dragAxis = "y";
      return;
    }
  }

  if (dragAxis === "x") {
    dragDeltaX.value = dx;
  }
}

function endDrag(event) {
  if (pointerId === null || event.pointerId !== pointerId) return;

  const dx = dragDeltaX.value;
  const elapsed = Math.max(1, performance.now() - startTime);
  const velocity = dx / elapsed;

  if (dragAxis === "x") {
    let steps = Math.round(-dx / dragStepPx.value);
    if (steps === 0 && (Math.abs(dx) > 30 || Math.abs(velocity) > 0.28)) {
      steps = dx < 0 ? 1 : -1;
    }
    if (Math.abs(dx) > 10) {
      suppressClickUntil = Date.now() + 260;
    }
    if (steps !== 0) {
      emit("select-index", normalizeIndex(props.activeIndex + steps));
    }
  }

  try {
    stageRef.value?.releasePointerCapture?.(pointerId);
  } catch {
    // ignore if capture was already released
  }

  pointerId = null;
  dragAxis = null;
  isDragging.value = false;
  dragDeltaX.value = 0;
}

function markImageBroken(date) {
  brokenImages.value = { ...brokenImages.value, [date]: true };
}

function handleResize() {
  viewportWidth.value = window.innerWidth;
  viewportHeight.value = window.innerHeight;
}

onMounted(() => {
  window.addEventListener("resize", handleResize, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", handleResize);
});
</script>

<template>
  <section
    aria-label="Ảnh món chính theo ngày"
    class="relative flex min-h-0 flex-1 flex-col items-center justify-center select-none"
  >
    <!-- 3D Circular Stage — pure photography, zero scrim or text baked onto images -->
    <div
      ref="stageRef"
      class="carousel-stage relative mx-auto flex h-[clamp(190px,35dvh,300px)] w-full items-center justify-center overflow-visible"
      :class="isDragging ? 'cursor-grabbing' : 'cursor-grab'"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="endDrag"
      @pointercancel="endDrag"
    >
      <div class="carousel-ring relative flex h-full w-full items-center justify-center">
        <article
          v-for="card in visibleCards"
          :key="card.meal.date"
          :style="card.style"
          role="button"
          tabindex="0"
          :aria-label="`${card.relativeLabel} (${card.shortDate}): ${card.meal.main?.name || 'Món chính'}`"
          :aria-current="card.isCenter ? 'true' : undefined"
          class="absolute h-[clamp(180px,33.5dvh,284px)] w-[clamp(180px,33.5dvh,284px)] overflow-hidden rounded-[18px] border border-[var(--line)] bg-[var(--surface)] will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          :class="
            card.isCenter
              ? 'shadow-[0_18px_40px_-18px_rgba(43,36,30,0.34)]'
              : 'shadow-[0_10px_24px_-14px_rgba(43,36,30,0.18)]'
          "
          @click="onCardClick(card)"
          @keydown.enter.prevent="onCardClick(card)"
          @keydown.space.prevent="onCardClick(card)"
        >
          <img
            v-if="card.meal.main?.image && !brokenImages[card.meal.date]"
            :src="card.meal.main.image"
            :alt="card.meal.main?.name || 'Món chính'"
            draggable="false"
            class="h-full w-full object-cover transition-transform duration-500 ease-out"
            :class="card.isCenter ? 'hover:scale-[1.02]' : ''"
            loading="eager"
            @error="markImageBroken(card.meal.date)"
          />
          <div
            v-else
            class="flex h-full w-full flex-col items-center justify-center gap-2 bg-[var(--surface)] p-5 text-center text-[var(--muted)]"
          >
            <UtensilsCrossed :size="26" :stroke-width="1.5" />
            <span class="text-sm font-medium text-[var(--ink)]">
              {{ card.meal.main?.name || "Thực đơn tối" }}
            </span>
          </div>
        </article>
      </div>

      <!-- Quiet tactile prev / next buttons (44x44 touch targets) -->
      <button
        v-if="meals.length > 1"
        type="button"
        aria-label="Ngày trước"
        class="absolute left-0 z-[60] grid size-11 place-items-center rounded-full border border-[var(--line-strong)] bg-[var(--bg)]/88 text-[var(--ink)] backdrop-blur-md transition active:scale-95 hover:bg-[var(--surface)]"
        @click.stop="goBy(-1)"
      >
        <ChevronLeft :size="20" :stroke-width="1.75" />
      </button>

      <button
        v-if="meals.length > 1"
        type="button"
        aria-label="Ngày tiếp theo"
        class="absolute right-0 z-[60] grid size-11 place-items-center rounded-full border border-[var(--line-strong)] bg-[var(--bg)]/88 text-[var(--ink)] backdrop-blur-md transition active:scale-95 hover:bg-[var(--surface)]"
        @click.stop="goBy(1)"
      >
        <ChevronRight :size="20" :stroke-width="1.75" />
      </button>
    </div>

    <!-- Minimal editorial index bar (compact window for full-month schedules) -->
    <div
      v-if="meals.length > 1"
      class="mt-3 flex items-center justify-center gap-1.5"
    >
      <button
        v-for="dot in visibleDots"
        :key="dot.meal.date"
        type="button"
        :aria-label="`Xem ngày ${formatShortDateVi(dot.meal.date)}`"
        class="h-1 rounded-full transition-all duration-300"
        :class="[
          dot.idx === activeIndex
            ? 'w-5 bg-[var(--ink)]'
            : dot.meal.date === todayIso
              ? 'w-2 bg-[var(--accent)]'
              : 'w-1.5 bg-[var(--line-strong)] hover:bg-[var(--muted)]',
        ]"
        @click="emit('select-index', dot.idx)"
      />
    </div>
  </section>
</template>
