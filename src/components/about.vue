<template>
  <section class="max-w-[1320px] w-full mx-auto px-[20px] sm:px-[40px]">
    <h2 class="text-7xl text-blue-600 text-start mb-12">
      {{ t("about.title") }}
    </h2>

    <!-- 敘述：左圖右文 -->
    <div class="flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-20">
      <!-- 頭像（像素風方形外框，呼應 KV 笑臉） -->
      <div class="relative w-56 h-56 md:w-72 md:h-72 shrink-0 mx-auto lg:mx-0">
        <div
          class="absolute -inset-3 border-2 border-dashed border-blue-600/30"
        ></div>
        <div class="relative w-full h-full overflow-hidden border-4 border-blue-600">
          <img
            :src="profileImage"
            alt="Profile Photo"
            class="w-full h-full object-cover"
          />
        </div>
      </div>

      <!-- 個人敘述 -->
      <div class="max-w-[640px]">
        <p class="text-2xl md:text-3xl font-semibold leading-snug text-gray-900">
          {{ t("about.intro.headline") }}
        </p>
        <p class="mt-6 text-base md:text-lg leading-8 text-gray-700">
          {{ t("about.intro.body1") }}
        </p>
        <p class="mt-4 text-base md:text-lg leading-8 text-gray-700">
          {{ t("about.intro.body2") }}
          <span class="font-semibold text-blue-600"
            >{{ t("about.intro.emphasis") }}</span
          >
        </p>
      </div>
    </div>

    <!-- Journey 時間軸 -->
    <div class="mt-24">
      <h3 class="text-2xl font-semibold text-gray-900 mb-10">
        {{ t("about.journeyTitle") }}
      </h3>
      <ol
        class="relative ml-3 flex flex-col space-y-10 border-l-2 border-blue-600/30 lg:ml-0 lg:mt-3 lg:flex-row lg:space-y-0 lg:border-l-0 lg:border-t-2"
      >
        <li
          v-for="item in timeline"
          :key="item.id"
          class="relative pl-8 lg:flex-1 lg:pl-0 lg:pr-8 lg:pt-10 lg:text-center"
        >
          <span
            class="absolute flex h-3 w-3 -left-[7px] top-1/2 -translate-y-1/2 lg:left-1/2 lg:top-0 lg:-translate-x-1/2"
          >
            <span
              v-if="item.current"
              class="absolute inline-flex h-full w-full bg-blue-600 opacity-75 animate-ping"
            ></span>
            <span
              class="relative inline-flex h-3 w-3"
              :class="item.current ? 'bg-blue-600' : 'bg-gray-400'"
            ></span>
          </span>
          <p class="text-xs font-bold tracking-[0.25em] text-blue-600">
            {{ item.period }}
          </p>
          <h4 class="mt-2 text-xl font-semibold text-gray-900">
            {{ item.title }}
          </h4>
          <p v-if="item.org" class="text-sm text-gray-500">{{ item.org }}</p>
          <p class="mt-2 text-gray-700 leading-relaxed">
            {{ item.description }}
          </p>
        </li>
      </ol>
    </div>

    <!-- 技能區塊 -->
    <div class="mt-24">
      <h3 class="text-2xl font-semibold text-gray-900 mb-8">
        {{ t("about.skillsTitle") }}
      </h3>

      <!-- 工具 Logo 牆 -->
      <p class="text-xs font-bold tracking-[0.25em] text-gray-500 mb-5">
        {{ t("about.toolsTitle") }}
      </p>
      <div class="flex flex-wrap items-center gap-x-10 gap-y-5 mb-14">
        <div
          v-for="tool in tools"
          :key="tool.name"
          class="group flex flex-col items-center gap-1.5"
          :title="tool.name"
        >
          <i
            v-if="tool.icon"
            :class="tool.icon"
            class="text-4xl text-gray-700 group-hover:text-blue-600 transition-colors"
          ></i>
          <span
            v-else
            class="text-3xl font-black leading-none text-gray-700 group-hover:text-blue-600 transition-colors"
            >{{ tool.fallback }}</span
          >
          <span class="text-[11px] text-gray-500">{{ tool.name }}</span>
        </div>
      </div>

      <!-- 熟練度分層 -->
      <p class="text-xs font-bold tracking-[0.25em] text-gray-500 mb-5">
        {{ t("about.proficiencyTitle") }}
      </p>
      <div class="space-y-5">
        <div
          v-for="level in proficiency"
          :key="level.label"
          class="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6"
        >
          <span
            class="flex items-center gap-2 shrink-0 w-32 text-sm font-bold text-gray-900"
          >
            <span class="w-2.5 h-2.5" :class="level.dotClass"></span>
            {{ level.label }}
          </span>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="skill in level.items"
              :key="skill"
              class="border-2 border-blue-600/20 px-3 py-1.5 text-sm text-gray-700"
            >
              {{ skill }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import profileImg from "@/assets/vue.svg";

interface Tool {
  name: string;
  icon?: string;
  fallback?: string;
}

interface ProficiencyLevel {
  label: string;
  dotClass: string;
  items: string[];
}

interface TimelineItem {
  id: string;
  period: string;
  title: string;
  org?: string;
  description: string;
  current?: boolean;
}

const profileImage = ref(profileImg);
const { t } = useI18n();

const timelineIds = ["education", "shinkong", "zhuoyue", "teamgroup"] as const;
const currentTimelineId = "teamgroup";

const timeline = computed<TimelineItem[]>(() =>
  timelineIds.map((id) => ({
    id,
    period: t(`about.timeline.${id}.period`),
    title: t(`about.timeline.${id}.title`),
    org: t(`about.timeline.${id}.org`),
    description: t(`about.timeline.${id}.description`),
    current: id === currentTimelineId,
  }))
);

const tools = ref<Tool[]>([
  { name: "Photoshop", icon: "devicon-photoshop-plain" },
  { name: "Illustrator", icon: "devicon-illustrator-plain" },
  { name: "Figma", icon: "devicon-figma-plain" },
  { name: "HTML5", icon: "devicon-html5-plain" },
  { name: "CSS3", icon: "devicon-css3-plain" },
  { name: "Tailwind", icon: "devicon-tailwindcss-plain" },
  { name: "JavaScript", icon: "devicon-javascript-plain" },
  { name: "TypeScript", icon: "devicon-typescript-plain" },
  { name: "Vue 3", icon: "devicon-vuejs-plain" },
  { name: "Git", icon: "devicon-git-plain" },
  { name: "GitHub", icon: "devicon-github-original" },
  { name: "GSAP", fallback: "GSAP" },
]);

const proficiencyConfig = [
  {
    id: "proficient",
    dotClass: "bg-blue-600",
    itemIds: [
      "visualDesign",
      "photoshop",
      "illustrator",
      "htmlCss",
      "tailwind",
      "responsive",
    ],
  },
  {
    id: "comfortable",
    dotClass: "bg-blue-600/60",
    itemIds: ["vue", "gsap", "figma", "components"],
  },
  {
    id: "learning",
    dotClass: "bg-gray-400",
    itemIds: ["typescript", "api", "advancedFrontend"],
  },
] as const;

const proficiency = computed<ProficiencyLevel[]>(() =>
  proficiencyConfig.map((level) => ({
    label: t(`about.proficiency.${level.id}.label`),
    dotClass: level.dotClass,
    items: level.itemIds.map((itemId) =>
      t(`about.proficiency.${level.id}.items.${itemId}`)
    ),
  }))
);
</script>

<style scoped></style>
