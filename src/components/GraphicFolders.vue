<template>
  <div
    ref="gridRef"
    class="grid grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10"
  >
    <router-link
      v-for="folder in folders"
      :key="folder.id"
      :data-folder-id="folder.id"
      :to="{ name: 'graphic-folder', params: { id: folder.id } }"
      class="folder-card group relative block pt-14 sm:pt-16 text-left outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4"
    >
      <!-- 資料夾內翻出的小圖 -->
      <div
        class="pointer-events-none absolute inset-x-3 bottom-[40%] top-0 sm:inset-x-5"
        aria-hidden="true"
      >
        <div
          v-for="(src, i) in peekImages(folder)"
          :key="`${folder.id}-peek-${i}`"
          class="paper absolute left-1/2 w-[74%] overflow-hidden rounded-xl border-[3px] border-white bg-gray-100 shadow-md"
          :class="`paper-${i}`"
        >
          <img
            :src="src"
            alt=""
            class="aspect-[4/3] w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>

        <template v-if="peekImages(folder).length === 0">
          <div
            v-for="i in 3"
            :key="`${folder.id}-empty-${i}`"
            class="paper absolute left-1/2 w-[74%] overflow-hidden rounded-xl border-[3px] border-white bg-gray-100 shadow-md"
            :class="`paper-${i - 1}`"
          >
            <div
              class="aspect-[4/3] w-full bg-gradient-to-br from-gray-100 to-gray-200"
            ></div>
          </div>
        </template>
      </div>

      <!-- 資料夾正面 -->
      <div
        class="folder-face relative z-10 flex min-h-[210px] flex-col justify-end px-4 pb-5 pt-12 sm:min-h-[250px] sm:px-5 sm:pb-6 sm:pt-14"
      >
        <h3
          class="text-base font-bold leading-snug text-gray-900 transition-colors duration-300 group-hover:text-blue-600 sm:text-xl"
        >
          {{ t(folder.titleKey) }}
        </h3>
        <p class="mt-1 text-xs text-gray-500 sm:text-sm">
          {{ t("works.graphic.count", { n: folder.count }) }}
        </p>
      </div>
    </router-link>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import {
  graphicFolders,
  loadFolderPeeks,
  type GraphicFolder,
  type GraphicFolderId,
} from "@/data/graphicFolders";

const { t } = useI18n();
const folders = graphicFolders;
const peeks = ref<Record<string, string[]>>({});
const gridRef = ref<HTMLElement | null>(null);
let observer: IntersectionObserver | undefined;
const loadingIds = new Set<string>();

async function loadPeeksFor(id: GraphicFolderId) {
  if (peeks.value[id] || loadingIds.has(id)) return;
  loadingIds.add(id);
  const images = await loadFolderPeeks(id);
  peeks.value = { ...peeks.value, [id]: images };
}

onMounted(() => {
  if (!gridRef.value) return;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = entry.target.getAttribute("data-folder-id");
        if (id) loadPeeksFor(id as GraphicFolderId);
      }
    },
    { rootMargin: "160px 0px" }
  );
  gridRef.value
    .querySelectorAll("[data-folder-id]")
    .forEach((el) => observer?.observe(el));
});

onBeforeUnmount(() => observer?.disconnect());

function peekImages(folder: GraphicFolder): string[] {
  return peeks.value[folder.id] ?? [];
}
</script>

<style scoped>
/*
  最初的資料夾造型：左側 tab + 右側開口曲線 + 柔和陰影
*/
.folder-face {
  background: #f3f4f6;
  filter: drop-shadow(0 12px 28px rgba(15, 23, 42, 0.12));
  transition:
    background-color 280ms ease,
    filter 280ms ease;
  -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath fill='black' d='M0 36C0 32 3 30 6 30V22C6 16 10 12 16 12H40C46 12 49 15 51 20L55 30C57 33 61 36 67 36H94C97 36 100 39 100 42V94C100 97 97 100 94 100H6C3 100 0 97 0 94Z'/%3E%3C/svg%3E");
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath fill='black' d='M0 36C0 32 3 30 6 30V22C6 16 10 12 16 12H40C46 12 49 15 51 20L55 30C57 33 61 36 67 36H94C97 36 100 39 100 42V94C100 97 97 100 94 100H6C3 100 0 97 0 94Z'/%3E%3C/svg%3E");
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
}

.folder-card:hover .folder-face {
  background: #eef2ff;
  filter: drop-shadow(0 16px 32px rgba(37, 99, 235, 0.16));
}

.paper {
  transform: translateX(-50%);
  transition:
    transform 420ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 420ms ease;
}

.paper-0 {
  top: 30%;
  z-index: 3;
  transform: translateX(-50%) rotate(-5deg);
}

.paper-1 {
  top: 18%;
  z-index: 2;
  transform: translateX(calc(-50% + 12%)) rotate(5deg);
}

.paper-2 {
  top: 8%;
  z-index: 1;
  transform: translateX(calc(-50% - 10%)) rotate(-2deg);
}

.folder-card:hover .paper-0 {
  transform: translateX(-50%) translateY(-20px) rotate(-7deg);
  box-shadow: 0 18px 30px rgba(15, 23, 42, 0.18);
}

.folder-card:hover .paper-1 {
  transform: translateX(calc(-50% + 16%)) translateY(-30px) rotate(8deg);
  box-shadow: 0 18px 30px rgba(15, 23, 42, 0.16);
  transition-delay: 35ms;
}

.folder-card:hover .paper-2 {
  transform: translateX(calc(-50% - 14%)) translateY(-40px) rotate(-4deg);
  box-shadow: 0 18px 30px rgba(15, 23, 42, 0.14);
  transition-delay: 70ms;
}
</style>
