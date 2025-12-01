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
            <div class="relative w-full" style="min-height: 400px;">
              <Transition name="fade" mode="out-in">
                <img
                  :key="slides[activeIndex].id"
                  :src="slides[activeIndex].src"
                  :alt="slides[activeIndex].title"
                  class="block w-full h-auto"
                  loading="lazy"
                  draggable="false"
                />
              </Transition>
            </div>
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
          <div class="max-w-prose md:max-w-none relative" style="min-height: 400px;">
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
                
                <!-- Project Details -->
                <div class="mt-6 space-y-3 text-sm text-gray-600">
                  <div>
                    <span class="font-semibold text-gray-900">Role：</span>
                    <span>{{ slides[activeIndex].role }}</span>
                  </div>
                  <div>
                    <span class="font-semibold text-gray-900">Scope：</span>
                    <span>{{ slides[activeIndex].scope }}</span>
                  </div>
                  <div>
                    <span class="font-semibold text-gray-900">Year：</span>
                    <span>{{ slides[activeIndex].year }}</span>
                  </div>
                </div>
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
import gameUntamed25Img from "@/assets/images/Game untamed25_KV.jpg";
import computex25Img from "@/assets/images/computex25_KV.jpg";
import brandmonth25Img from "@/assets/images/brandmonth25_KV.jpg";
import teamgroupecoforce24Img from "@/assets/images/teamgroupecoforce24_KV.jpg";

let timer = null;
// onMounted(() => { timer = setInterval(next, 5000) }) // 每 5 秒切換
onBeforeUnmount(() => {
  clearInterval(timer);
});

const slides = ref([
  {
    id: "s1",
    src: gameUntamed25Img,
    title: "Teamgroup Australia Campaign",
    subtitle: "Vue-based Event Page",
    desc: "Vue-based Event PageVue-based Event PageVue-based Event PageVue-based Event Page",
    role: "UI/UX, Visual, Front-End (Vue)",
    scope: "Layout、GSAP ScrollTrigger、Confetti effect、API Integration",
    year: "2024",
  },
  {
    id: "s2",
    src: computex25Img,
    title: "Teamgroup Computex 2025",
    subtitle: "Website",
    desc: "文字區塊自動對應切換，便於敘述不同賣點與情境。",
    role: "UI/UX, Visual, Front-End (Vue)",
    scope: "Layout、GSAP ScrollTrigger、Confetti effect、API Integration",
    year: "2024",
  },
  {
    id: "s3",
    src: brandmonth25Img,
    title: "Teamgroup Brand Month 2025",
    subtitle: "Website",
    desc: "支援鍵盤 ← →、滑動手勢與點點導航，提高可用性與轉換率。",
    role: "UI/UX, Visual, Front-End (Vue)",
    scope: "Layout、GSAP ScrollTrigger、Confetti effect、API Integration",
    year: "2024",
  },
  {
    id: "s4",
    src: teamgroupecoforce24Img,
    title: "Teamgroup ECO-FORCE 2024",
    subtitle: "Vue-based Event Page",
    desc: "ECO-FORCE 2024 活動視覺設計，以環保為核心概念，創造具有影響力的視覺傳達。",
    role: "UI/UX, Visual, Front-End (Vue)",
    scope: "Layout、GSAP ScrollTrigger、Confetti effect、API Integration",
    year: "2024",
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
  transition: opacity 400ms ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 文字淡入 */
.fade-up-enter-active,
.fade-up-leave-active {
  transition: opacity 300ms ease;
}
.fade-up-enter-from,
.fade-up-leave-to {
  opacity: 0;
}
</style>
