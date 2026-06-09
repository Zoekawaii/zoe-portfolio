<template>
  <section>
    <div
      class="mx-auto max-w-screen-xl py-8 relative"
      @keydown.left.stop="handleKeydown"
      @keydown.right.stop="handleKeydown"
      tabindex="0"
      aria-label="Image & text carousel"
    >
      <div
        class="grid grid-cols-1 gap-4 md:grid-cols-4 md:items-center md:gap-8 relative"
      >
        <!-- Prev / Next buttons -->
        <button
          class="hidden md:flex absolute -left-12 top-1/2 -translate-y-1/2 rounded-full bg-black/40 text-white p-2 hover:bg-black/60 focus:outline-none z-10"
          @click="prev"
          aria-label="Previous slide"
        >
          ‹
        </button>
        <button
          class="hidden md:flex absolute -right-12 top-1/2 -translate-y-1/2 rounded-full bg-black/40 text-white p-2 hover:bg-black/60 focus:outline-none z-10"
          @click="next"
          aria-label="Next slide"
        >
          ›
        </button>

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
                
                <!-- Project Details -->
                <div class="mt-6 space-y-3 text-sm text-gray-600">
                  <div>
                    <span class="font-semibold text-gray-900">
                      {{ t("works.role") }}:
                    </span>
                    <span>{{ slides[activeIndex].role }}</span>
                  </div>
                  <div>
                    <span class="font-semibold text-gray-900">
                      {{ t("works.scope") }}:
                    </span>
                    <span>{{ slides[activeIndex].scope }}</span>
                  </div>
                  <div>
                    <span class="font-semibold text-gray-900">
                      {{ t("works.year") }}:
                    </span>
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
import { computed, ref, onMounted, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import gameUntamed25Img from "@/assets/images/Game untamed25_KV.jpg";
import computex25Img from "@/assets/images/computex25_KV.jpg";
import brandmonth25Img from "@/assets/images/brandmonth25_KV.jpg";
import teamgroupecoforce24Img from "@/assets/images/teamgroupecoforce24_KV.jpg";

const { t } = useI18n();
let timer = null;
// onMounted(() => { timer = setInterval(next, 5000) }) // 每 5 秒切換
onBeforeUnmount(() => {
  clearInterval(timer);
});

const slideAssets = [
  {
    id: "s1",
    i18nKey: "australia",
    src: gameUntamed25Img,
  },
  {
    id: "s2",
    i18nKey: "computex",
    src: computex25Img,
  },
  {
    id: "s3",
    i18nKey: "brandMonth",
    src: brandmonth25Img,
  },
  {
    id: "s4",
    i18nKey: "ecoForce",
    src: teamgroupecoforce24Img,
  },
];

const slides = computed(() =>
  slideAssets.map((slide) => ({
    id: slide.id,
    src: slide.src,
    title: t(`works.webDesign.slides.${slide.i18nKey}.title`),
    subtitle: t(`works.webDesign.slides.${slide.i18nKey}.subtitle`),
    desc: t(`works.webDesign.slides.${slide.i18nKey}.desc`),
    role: t(`works.webDesign.slides.${slide.i18nKey}.role`),
    scope: t(`works.webDesign.slides.${slide.i18nKey}.scope`),
    year: t(`works.webDesign.slides.${slide.i18nKey}.year`),
  }))
);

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
