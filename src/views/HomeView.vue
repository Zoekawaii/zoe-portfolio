<template>
  <main>
    <!-- Hero -->
    <section id="home">
      <KV />
    </section>

    <!-- About -->
    <section
      id="about"
      class="relative isolate overflow-hidden min-h-screen flex items-center py-24"
    >
      <PixelDecor variant="a" />
      <About />
    </section>

    <!-- Web Design / Development -->
    <section
      id="web-design"
      class="relative isolate overflow-hidden py-24"
    >
      <PixelDecor variant="b" />
      <div class="max-w-[1320px] w-full mx-auto px-[20px] sm:px-[40px]">
        <h2
          class="text-4xl sm:text-5xl lg:text-7xl text-blue-600 text-start mb-12"
        >
          {{ t("works.category.web") }}
        </h2>
        <WorksGrid :items="featuredWeb" />
        <div class="mt-10">
          <router-link
            :to="{ name: 'works', query: { category: 'web' } }"
            class="inline-flex items-center gap-2 border-2 border-blue-600 px-6 py-3 font-medium text-blue-600 transition-colors hover:bg-blue-600 hover:text-white"
          >
            {{ t("works.viewAll") }}
            <span aria-hidden="true">&rarr;</span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Graphic Design -->
    <section
      id="graphic-design"
      class="relative isolate overflow-hidden py-24"
    >
      <PixelDecor variant="a" />
      <div class="max-w-[1320px] w-full mx-auto px-[20px] sm:px-[40px]">
        <h2
          class="text-4xl sm:text-5xl lg:text-7xl text-blue-600 text-start mb-12"
        >
          {{ t("works.category.graphic") }}
        </h2>
        <GraphicFolders />
      </div>
    </section>

    <!-- GitHub -->
    <section id="github" class="relative isolate overflow-hidden py-24">
      <PixelDecor variant="a" />
      <GithubRepos />
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import KV from "@/components/views/KV.vue";
import About from "@/components/about.vue";
import WorksGrid from "@/components/WorksGrid.vue";
import GraphicFolders from "@/components/GraphicFolders.vue";
import PixelDecor from "@/components/PixelDecor.vue";
import GithubRepos from "@/components/GithubRepos.vue";
import { worksByCategory } from "@/data/works";

const { t } = useI18n();

const HOME_GRID_LIMIT = 6;

const featuredWeb = computed(() =>
  worksByCategory("web").slice(0, HOME_GRID_LIMIT)
);
</script>

<style scoped></style>
