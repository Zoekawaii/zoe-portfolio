<template>
  <div class="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
    <button
      v-for="item in items"
      :key="item.id"
      type="button"
      class="group relative flex flex-col overflow-hidden border-2 border-gray-200 bg-white text-left transition-colors hover:border-blue-600 cursor-pointer"
      @click="selected = item"
    >
      <!-- 縮圖 -->
      <div class="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          :src="item.image"
          :alt="t(item.titleKey)"
          class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />

        <!-- hover 上滑面板：簡述（手機隱藏，sm 以上才 hover 顯示） -->
        <div
          class="hidden sm:block absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-blue-700/95 via-blue-700/85 to-transparent p-4 text-white transition-transform duration-300 ease-out group-hover:translate-y-0"
        >
          <p class="text-sm leading-relaxed line-clamp-4">
            {{ t(item.descKey) }}
          </p>
        </div>
      </div>

      <!-- 文字 -->
      <div class="flex flex-1 flex-col p-3 sm:p-5">
        <h3
          class="text-base sm:text-lg font-semibold leading-snug text-gray-900 transition-colors group-hover:text-blue-600"
        >
          {{ t(item.titleKey) }}
        </h3>
        <div
          v-if="item.roleTags.length"
          class="mt-3 flex flex-wrap gap-1.5"
        >
          <span
            v-for="tag in item.roleTags"
            :key="tag"
            class="border-2 border-blue-600 px-2 py-0.5 text-xs font-medium text-blue-600"
          >
            {{ t(`works.roleTags.${tag}`) }}
          </span>
        </div>
        <div class="mt-2 flex flex-wrap gap-1.5">
          <span
            v-for="tool in item.tools"
            :key="tool"
            class="border border-blue-600/20 px-2 py-0.5 text-xs text-gray-600"
          >
            {{ tool }}
          </span>
        </div>
      </div>
    </button>

    <WorkModal :item="selected" @close="selected = null" />
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import WorkModal from "@/components/WorkModal.vue";
import type { WorkItem } from "@/data/works";

defineProps<{
  items: WorkItem[];
}>();

const { t } = useI18n();
const selected = ref<WorkItem | null>(null);
</script>

<style scoped></style>
