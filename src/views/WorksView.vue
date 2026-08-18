<template>
  <main>
    <section class="relative isolate overflow-hidden pt-28 pb-24">
      <PixelDecor variant="a" />
      <div class="max-w-[1320px] w-full mx-auto px-[20px] sm:px-[40px]">
        <header class="mb-10">
          <router-link
            to="/"
            class="inline-flex items-center gap-1 text-sm font-bold tracking-[0.15em] text-gray-400 transition-colors hover:text-blue-600"
          >
            <span aria-hidden="true">&larr;</span> {{ t("works.backHome") }}
          </router-link>
          <Transition name="works-title" mode="out-in">
            <h1
              :key="pageTitle"
              class="mt-4 text-4xl sm:text-5xl lg:text-7xl text-blue-600"
            >
              {{ pageTitle }}
            </h1>
          </Transition>
        </header>

        <div class="mb-12 flex flex-wrap items-center gap-3">
          <button
            v-for="filter in filters"
            :key="filter.value"
            type="button"
            class="border-2 px-5 py-2 text-sm font-bold tracking-[0.1em] transition-colors"
            :class="
              activeFilter === filter.value
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-gray-200 text-gray-600 hover:border-blue-600 hover:text-blue-600'
            "
            @click="setFilter(filter.value)"
          >
            {{ filter.label }}
          </button>
          <Transition name="works-fade">
            <button
              v-if="activeFilter"
              type="button"
              class="ml-1 text-sm font-bold tracking-[0.1em] text-gray-400 transition-colors hover:text-blue-600"
              @click="setFilter(null)"
            >
              {{ t("works.showAll") }}
            </button>
          </Transition>
        </div>

        <Transition name="works-panel" mode="out-in">
          <div :key="contentKey">
            <!-- Web -->
            <div v-if="!activeFilter || activeFilter === 'web'">
              <h2
                v-if="!activeFilter"
                class="mb-6 text-2xl font-semibold text-gray-900"
              >
                {{ t("works.category.web") }}
              </h2>
              <WorksGrid :items="webWorks" />
            </div>

            <!-- Graphic -->
            <div
              v-if="!activeFilter || activeFilter === 'graphic'"
              :class="!activeFilter ? 'mt-16' : ''"
            >
              <h2
                v-if="!activeFilter"
                class="mb-6 text-2xl font-semibold text-gray-900"
              >
                {{ t("works.category.graphic") }}
              </h2>
              <GraphicFolders />
            </div>
          </div>
        </Transition>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute, useRouter } from "vue-router";
import WorksGrid from "@/components/WorksGrid.vue";
import GraphicFolders from "@/components/GraphicFolders.vue";
import PixelDecor from "@/components/PixelDecor.vue";
import { worksByCategory, type WorkCategory } from "@/data/works";

type FilterValue = WorkCategory | null;

const { t } = useI18n();
const route = useRoute();
const router = useRouter();

const filters = computed(() => [
  { value: "web" as WorkCategory, label: t("works.category.web") },
  { value: "graphic" as WorkCategory, label: t("works.category.graphic") },
]);

function normalizeFilter(value: unknown): FilterValue {
  return value === "web" || value === "graphic" ? value : null;
}

const activeFilter = ref<FilterValue>(normalizeFilter(route.query.category));

watch(
  () => route.query.category,
  (value) => {
    activeFilter.value = normalizeFilter(value);
  }
);

function setFilter(value: FilterValue) {
  if (value && activeFilter.value === value) {
    value = null;
  }
  activeFilter.value = value;
  router.replace({
    query: value ? { category: value } : {},
  });
}

const pageTitle = computed(() => {
  if (activeFilter.value === "web") return t("works.category.web");
  if (activeFilter.value === "graphic") return t("works.category.graphic");
  return t("works.allTitle");
});

const contentKey = computed(() => activeFilter.value ?? "all");

const webWorks = computed(() => worksByCategory("web"));
</script>

<style scoped>
.works-panel-enter-active,
.works-panel-leave-active,
.works-title-enter-active,
.works-title-leave-active,
.works-fade-enter-active,
.works-fade-leave-active {
  transition:
    opacity 280ms ease,
    transform 280ms ease;
}

.works-panel-enter-from,
.works-title-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.works-panel-leave-to,
.works-title-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.works-fade-enter-from,
.works-fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .works-panel-enter-active,
  .works-panel-leave-active,
  .works-title-enter-active,
  .works-title-leave-active,
  .works-fade-enter-active,
  .works-fade-leave-active {
    transition: none;
  }

  .works-panel-enter-from,
  .works-panel-leave-to,
  .works-title-enter-from,
  .works-title-leave-to {
    opacity: 1;
    transform: none;
  }
}
</style>
