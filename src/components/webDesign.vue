<template>
  <section>
    <div
      class="mx-auto max-w-screen-xl py-8"
      @keydown.left.stop="handleKeydown"
      @keydown.right.stop="handleKeydown"
      tabindex="0"
      aria-label="Image & text carousel"
    >
      <div
        class="grid grid-cols-1 gap-4 md:grid-cols-4 md:items-center md:gap-8"
      >
        <!-- Images -->
        <div class="relative md:col-span-3 select-none">
          <!-- Aspect ratio box -->
          <div
            class="relative overflow-hidden rounded"
            @pointerdown="onPointerDown"
            @pointermove="onPointerMove"
            @pointerup="onPointerUp"
            @pointercancel="onPointerUp"
          >
            <!-- Slides -->
            <TransitionGroup name="fade" tag="div" class="relative">
              <img
                v-for="(slide, i) in slides"
                :key="slide.id + '-' + (i === activeIndex)"
                v-show="i === activeIndex"
                :src="slide.src"
                :alt="slide.title"
                class="block w-full h-auto"
                loading="lazy"
                draggable="false"
              />
            </TransitionGroup>
          </div>

          <!-- Prev / Next buttons -->
          <button
            class="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 text-white p-2 hover:bg-black/60 focus:outline-none"
            @click="prev"
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            class="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 text-white p-2 hover:bg-black/60 focus:outline-none"
            @click="next"
            aria-label="Next slide"
          >
            ›
          </button>

          <!-- Dots -->
          <div
            class="absolute bottom-2 left-0 right-0 flex justify-center gap-2"
          >
            <button
              v-for="(s, i) in slides"
              :key="s.id + '-dot'"
              class="h-2.5 w-2.5 rounded-full"
              :class="
                i === activeIndex ? 'bg-white' : 'bg-white/50 hover:bg-white/80'
              "
              @click="go(i)"
              :aria-label="`Go to slide ${i + 1}`"
            />
          </div>
        </div>

        <!-- Text -->
        <div class="md:col-span-1">
          <div class="max-w-prose md:max-w-none">
            <Transition name="fade-up" mode="out-in">
              <div :key="slides[activeIndex].id">
                <h2
                  class="text-2xl font-semibold text-start text-gray-900 sm:text-3xl"
                >
                  {{ slides[activeIndex].title }}
                </h2>
                <h3
                  class="mt-4 font-semibold text-start text-gray-700"
                >
                  {{ slides[activeIndex].subtitle }}
                </h3>
                <p class="mt-4 text-gray-700 text-start">
                  {{ slides[activeIndex].desc }}
                </p>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

let timer = null;
// onMounted(() => { timer = setInterval(next, 5000) }) // 每 5 秒切換
onBeforeUnmount(() => {
  clearInterval(timer);
});

const slides = ref([
  {
    id: "s1",
    src: "https://images.unsplash.com/photo-1731690415686-e68f78e2b5bd?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3",
    title: "Teamgroup Australia Campaign",
    subtitle: "Vue-based Event Page",
    desc: "Vue-based Event PageVue-based Event PageVue-based Event PageVue-based Event Page",
  },
  {
    id: "s2",
    src: "https://images.unsplash.com/photo-1730910879809-0c2a9f2b58aa?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3",
    title: "極簡工作桌：穩定與效率",
    subtitle: "Website",
    desc: "文字區塊自動對應切換，便於敘述不同賣點與情境。",
  },
  {
    id: "s3",
    src: "https://images.unsplash.com/photo-1721332141969-2002d8c6e1e3?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3",
    title: "科技語彙的視覺節奏",
    subtitle: "Website",
    desc: "支援鍵盤 ← →、滑動手勢與點點導航，提高可用性與轉換率。",
  },
]);

const activeIndex = ref(0);

function go(i) {
  activeIndex.value = (i + slides.value.length) % slides.value.length;
}
function next() {
  go(activeIndex.value + 1);
}
function prev() {
  go(activeIndex.value - 1);
}

/** Pointer swipe (touch & mouse) **/
let startX = null;
let isSwiping = false;

function onPointerDown(e) {
  startX = e.clientX;
  isSwiping = true;
}
function onPointerMove(e) {
  if (!isSwiping || startX === null) return;
  const delta = e.clientX - startX;
  // 你也可以做位移視覺，但此處只在放開時計算方向
}
function onPointerUp(e) {
  if (!isSwiping || startX === null) return;
  const delta = e.clientX - startX;
  const threshold = 40; // 滑動門檻（px）
  if (delta > threshold) prev();
  else if (delta < -threshold) next();
  startX = null;
  isSwiping = false;
}

function handleKeydown(e) {
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    prev();
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    next();
  }
}
</script>

<style scoped>
/* 圖片淡入 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 240ms ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 文字上浮淡入 */
.fade-up-enter-active,
.fade-up-leave-active {
  transition: opacity 220ms ease, transform 220ms ease;
}
.fade-up-enter-from,
.fade-up-leave-to {
  opacity: 0;
  transform: translateY(6px);
}
</style>
