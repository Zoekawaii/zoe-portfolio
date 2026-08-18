<template>
  <main>
    <section class="relative isolate overflow-hidden pt-28 pb-24">
      <PixelDecor variant="a" />
      <div class="max-w-[1320px] w-full mx-auto px-[20px] sm:px-[40px]">
        <header class="folder-header mb-10">
          <router-link
            :to="{ name: 'works', query: { category: 'graphic' } }"
            class="inline-flex items-center gap-1 text-sm font-bold tracking-[0.15em] text-gray-400 transition-colors hover:text-blue-600"
          >
            <span aria-hidden="true">&larr;</span>
            {{ t("works.graphic.backToFolders") }}
          </router-link>

          <template v-if="folder">
            <h1 class="mt-4 text-4xl sm:text-5xl lg:text-7xl text-blue-600">
              {{ t(folder.titleKey) }}
            </h1>
            <p class="mt-3 text-sm text-gray-500">
              {{ t("works.graphic.count", { n: folder.count }) }}
            </p>
          </template>
          <template v-else>
            <h1 class="mt-4 text-4xl sm:text-5xl lg:text-7xl text-blue-600">
              {{ t("works.graphic.notFound") }}
            </h1>
          </template>
        </header>

        <p v-if="folder && folder.count === 0" class="text-gray-500">
          {{ t("works.graphic.emptyFolder") }}
        </p>

        <!-- 同寬、高度 auto 的作品牆 -->
        <div
          v-else-if="folder"
          class="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6"
        >
          <button
            v-for="(src, index) in thumbs"
            :key="src"
            type="button"
            class="gallery-item mb-4 sm:mb-6 block w-full break-inside-avoid overflow-hidden border-2 border-transparent transition-colors hover:border-blue-600 cursor-pointer"
            :style="{ animationDelay: `${80 + index * 55}ms` }"
            @click="openAt(index)"
          >
            <img
              :src="src"
              :alt="`${t(folder.titleKey)} ${index + 1}`"
              class="block w-full h-auto"
              loading="lazy"
              decoding="async"
            />
          </button>
        </div>
      </div>
    </section>

    <ImageLightbox
      :src="activeSrc"
      :alt="folder ? t(folder.titleKey) : ''"
      :has-prev="activeIndex > 0"
      :has-next="activeIndex < thumbs.length - 1"
      @close="activeIndex = -1"
      @prev="activeIndex = Math.max(0, activeIndex - 1)"
      @next="activeIndex = Math.min(thumbs.length - 1, activeIndex + 1)"
    />
  </main>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import PixelDecor from "@/components/PixelDecor.vue";
import ImageLightbox from "@/components/ImageLightbox.vue";
import {
  getGraphicFolder,
  loadFolderImageFull,
  loadFolderThumbs,
} from "@/data/graphicFolders";

const { t } = useI18n();
const route = useRoute();

const folder = computed(() =>
  getGraphicFolder(String(route.params.id ?? ""))
);

const thumbs = ref<string[]>([]);
const fulls = ref<Record<number, string>>({});
const activeIndex = ref(-1);

watch(
  folder,
  async (current) => {
    thumbs.value = [];
    fulls.value = {};
    activeIndex.value = -1;
    if (!current) return;
    thumbs.value = await loadFolderThumbs(current.id);
  },
  { immediate: true }
);

watch(activeIndex, async (index) => {
  const current = folder.value;
  if (!current || index < 0 || fulls.value[index]) return;
  const src = await loadFolderImageFull(current.id, index);
  if (src) fulls.value = { ...fulls.value, [index]: src };
});

const activeSrc = computed(() => {
  if (activeIndex.value < 0) return null;
  return fulls.value[activeIndex.value] ?? thumbs.value[activeIndex.value] ?? null;
});

function openAt(index: number) {
  activeIndex.value = index;
}
</script>

<style scoped>
.folder-header {
  animation: folder-fade-up 420ms ease both;
}

.gallery-item {
  opacity: 0;
  animation: folder-fade-up 480ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes folder-fade-up {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .folder-header,
  .gallery-item {
    animation: none;
    opacity: 1;
    transform: none;
  }
}
</style>
