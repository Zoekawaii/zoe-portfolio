<template>
  <section>
    <div
      class="mx-auto max-w-screen-xl py-8 relative"
      @keydown.left.stop="handleKeydown"
      @keydown.right.stop="handleKeydown"
      tabindex="0"
      aria-label="Graphic Design series carousel"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center relative">
        <!-- Prev / Next buttons -->
        <button
          class="hidden md:flex absolute -left-12 top-1/2 -translate-y-1/2 rounded-full bg-black/40 text-white p-2 hover:bg-black/60 focus:outline-none z-10"
          @click="prev"
          aria-label="Previous series"
        >
          ‹
        </button>
        <button
          class="hidden md:flex absolute -right-12 top-1/2 -translate-y-1/2 rounded-full bg-black/40 text-white p-2 hover:bg-black/60 focus:outline-none z-10"
          @click="next"
          aria-label="Next series"
        >
          ›
        </button>

        <!-- 左側：大圖（KV） -->
        <div class="relative select-none">
          <div
            class="relative overflow-hidden rounded-lg shadow-lg"
            @pointerdown="onPointerDown"
            @pointermove="onPointerMove"
            @pointerup="onPointerUp"
            @pointercancel="onPointerUp"
          >
            <Transition name="fade" mode="out-in">
              <img
                :key="seriesList[activeIndex].id"
                :src="seriesList[activeIndex].mainImage"
                :alt="seriesList[activeIndex].name"
                class="w-full h-auto object-cover"
                loading="lazy"
                draggable="false"
              />
            </Transition>
          </div>
        </div>

        <!-- 右側：小縮圖 + 標題 + 短敘述 + 查看更多按鈕 -->
        <div class="space-y-6">
          <Transition name="fade-up" mode="out-in">
            <div :key="seriesList[activeIndex].id">
              <!-- 三段式文案 -->
              <div class="space-y-3">
                <h3 class="text-2xl md:text-3xl font-semibold text-gray-900">
                  {{ seriesList[activeIndex].name }}
                </h3>
                <p class="text-gray-700">{{ seriesList[activeIndex].role }}</p>
                <p class="text-gray-700">{{ seriesList[activeIndex].highlight }}</p>
              </div>

              <!-- 三張小縮圖群卡片 -->
              <div class="grid grid-cols-3 gap-3 mt-6">
                <div
                  v-for="(thumbnail, thumbIndex) in seriesList[activeIndex].thumbnails"
                  :key="thumbIndex"
                  class="relative overflow-hidden rounded-lg aspect-square bg-gray-100 hover:opacity-80 transition-opacity cursor-pointer"
                >
                  <img
                    :src="thumbnail"
                    :alt="`${seriesList[activeIndex].name} - ${thumbIndex + 1}`"
                    class="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <!-- 短敘述 -->
              <p class="text-gray-600 leading-relaxed mt-6">
                {{ seriesList[activeIndex].description }}
              </p>

              <!-- 查看更多按鈕 -->
              <button
                class="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium mt-6"
                @click="handleViewMore(seriesList[activeIndex].id)"
              >
                查看更多
                <svg
                  class="ml-2 w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </Transition>
        </div>
      </div>

      <!-- Dots -->
      <div
        class="absolute bottom-2 left-0 right-0 flex justify-center gap-2"
      >
        <button
          v-for="(series, i) in seriesList"
          :key="series.id + '-dot'"
          class="h-2.5 w-2.5 rounded-full"
          :class="
            i === activeIndex ? 'bg-gray-900' : 'bg-gray-400 hover:bg-gray-600'
          "
          @click="go(i)"
          :aria-label="`Go to series ${i + 1}`"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import gameUntamed25Img from '@/assets/images/Game untamed25_KV.jpg';
import computex25Img from '@/assets/images/computex25_KV.jpg';
import brandmonth25Img from '@/assets/images/brandmonth25_KV.jpg';
import teamgroupecoforce24Img from '@/assets/images/teamgroupecoforce24_KV.jpg';

interface Series {
  id: string;
  name: string;
  role: string;
  highlight: string;
  description: string;
  mainImage: string;
  thumbnails: string[];
}

const seriesList = ref<Series[]>([
  {
    id: 'game-untamed',
    name: 'Game Untamed 2025',
    role: 'Visual Designer / Key Visual Creator',
    highlight: '遊戲風格視覺設計，結合動態元素與品牌識別',
    description:
      '為 Game Untamed 2025 活動打造完整的視覺識別系統，包含主視覺設計、延伸素材與品牌應用。',
    mainImage: gameUntamed25Img,
    thumbnails: [gameUntamed25Img, gameUntamed25Img, gameUntamed25Img],
  },
  {
    id: 'computex',
    name: 'Computex 2025',
    role: 'Graphic Designer / Campaign Visual',
    highlight: '科技感視覺設計，強化品牌專業形象',
    description:
      'Computex 2025 展會視覺設計，包含主視覺、展場應用與數位素材製作。',
    mainImage: computex25Img,
    thumbnails: [computex25Img, computex25Img, computex25Img],
  },
  {
    id: 'brand-month',
    name: 'Brand Month 2025',
    role: 'Visual Designer / Brand Identity',
    highlight: '品牌月活動視覺統整，建立一致的視覺語彙',
    description:
      '品牌月活動的完整視覺規劃，從主視覺到各類延伸應用，確保品牌形象的一致性。',
    mainImage: brandmonth25Img,
    thumbnails: [brandmonth25Img, brandmonth25Img, brandmonth25Img],
  },
  {
    id: 'eco-force',
    name: 'ECO-FORCE 2024',
    role: 'Graphic Designer / Campaign Creator',
    highlight: '環保主題視覺設計，傳達永續理念',
    description:
      'ECO-FORCE 2024 活動視覺設計，以環保為核心概念，創造具有影響力的視覺傳達。',
    mainImage: teamgroupecoforce24Img,
    thumbnails: [teamgroupecoforce24Img, teamgroupecoforce24Img, teamgroupecoforce24Img],
  },
]);

const activeIndex = ref(0);

function go(i: number) {
  activeIndex.value = (i + seriesList.value.length) % seriesList.value.length;
}

function next() {
  go(activeIndex.value + 1);
}

function prev() {
  go(activeIndex.value - 1);
}

/** Pointer swipe (touch & mouse) **/
let startX: number | null = null;
let isSwiping = false;

function onPointerDown(e: PointerEvent) {
  startX = e.clientX;
  isSwiping = true;
}

function onPointerMove(_e: PointerEvent) {
  if (!isSwiping || startX === null) return;
  // 可以在此處添加視覺反饋
}

function onPointerUp(e: PointerEvent) {
  if (!isSwiping || startX === null) return;
  const delta = e.clientX - startX;
  const threshold = 40; // 滑動門檻（px）
  if (delta > threshold) prev();
  else if (delta < -threshold) next();
  startX = null;
  isSwiping = false;
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    prev();
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    next();
  }
}

function handleViewMore(seriesId: string) {
  // TODO: 實作查看更多功能
  console.log('View more:', seriesId);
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

