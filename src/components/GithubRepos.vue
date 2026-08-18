<template>
  <div class="max-w-[1320px] w-full mx-auto px-[20px] sm:px-[40px]">
    <h2 class="text-4xl sm:text-5xl lg:text-7xl text-blue-600 text-start mb-6">
      GitHub
    </h2>
    <p class="max-w-[560px] text-base md:text-lg leading-8 text-gray-700 mb-10">
      {{ t("github.intro") }}
    </p>

    <!-- 載入中 -->
    <div
      v-if="status === 'loading'"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <div
        v-for="n in 6"
        :key="n"
        class="h-40 animate-pulse border-2 border-gray-100 bg-gray-100"
      ></div>
    </div>

    <!-- 失敗 -->
    <p v-else-if="status === 'error'" class="text-gray-500">
      {{ t("github.error") }}
    </p>

    <!-- 空 -->
    <p v-else-if="repos.length === 0" class="text-gray-500">
      {{ t("github.empty") }}
    </p>

    <!-- 專案清單 -->
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <a
        v-for="repo in repos"
        :key="repo.id"
        :href="repo.html_url"
        target="_blank"
        rel="noopener noreferrer"
        class="group flex flex-col border-2 border-gray-200 bg-white p-5 text-left transition-colors hover:border-blue-600"
      >
        <h3
          class="text-lg font-semibold text-gray-900 transition-colors group-hover:text-blue-600 break-words"
        >
          {{ repo.name }}
        </h3>
        <p class="mt-2 flex-1 text-sm leading-relaxed text-gray-600 line-clamp-3">
          {{ repo.description || t("github.noDescription") }}
        </p>
        <div class="mt-4 flex items-center gap-4 text-xs text-gray-500">
          <span v-if="repo.language" class="inline-flex items-center gap-1.5">
            <span
              class="h-2.5 w-2.5"
              :style="{ backgroundColor: languageColor(repo.language) }"
            ></span>
            {{ repo.language }}
          </span>
          <span class="inline-flex items-center gap-1">
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M12 17.27l5.18 3.13-1.37-5.9L20.5 9.5l-6.04-.52L12 3.5 9.54 8.98 3.5 9.5l4.69 4.99-1.37 5.9z"
              />
            </svg>
            {{ repo.stargazers_count }}
          </span>
        </div>
      </a>
    </div>

    <!-- 個人頁連結 -->
    <div v-if="status === 'success'" class="mt-10">
      <a
        :href="`https://github.com/${username}`"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 border-2 border-blue-600 px-6 py-3 font-medium text-blue-600 transition-colors hover:bg-blue-600 hover:text-white"
      >
        {{ t("github.viewProfile") }}
        <span aria-hidden="true">&rarr;</span>
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import { GITHUB_USERNAME } from "@/config";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
}

const { t } = useI18n();
const username = GITHUB_USERNAME;

const repos = ref<Repo[]>([]);
const status = ref<"loading" | "error" | "success">("loading");

const LANGUAGE_COLORS: Record<string, string> = {
  Vue: "#41b883",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#563d7c",
  SCSS: "#c6538c",
  Python: "#3572A5",
};

function languageColor(language: string): string {
  return LANGUAGE_COLORS[language] ?? "#94a3b8";
}

onMounted(async () => {
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: Repo[] = await res.json();
    repos.value = data.filter((repo) => !repo.fork).slice(0, 6);
    status.value = "success";
  } catch {
    status.value = "error";
  }
});
</script>

<style scoped></style>
