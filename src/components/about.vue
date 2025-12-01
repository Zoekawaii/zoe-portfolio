<template>
  <section class="max-w-[1320px] w-full mx-auto px-[20px] sm:px-[40px] mt-[50px] mb-[100px]">
    <h2 class="text-7xl text-blue-600 text-start mb-12">About</h2>
    
    <div class="flex flex-col items-center gap-12">
      <!-- 圓形照片區域 -->
      <div class="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-blue-600 shadow-lg">
        <img
          :src="profileImage"
          alt="Profile Photo"
          class="w-full h-full object-cover"
        />
      </div>

      <!-- 技能區塊 -->
      <div class="w-full">
        <h3 class="text-2xl font-semibold text-gray-900 mb-6 text-center">
          Skills / Expertise
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div
            v-for="skill in skills"
            :key="skill.id"
            class="bg-gray-50 p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow"
          >
            <div class="text-4xl mb-4">{{ skill.icon }}</div>
            <h4 class="text-xl font-semibold text-gray-900 mb-4">
              {{ skill.title }}
            </h4>
            <ul class="space-y-2 text-gray-700">
              <li
                v-for="(item, index) in skill.items"
                :key="index"
                class="flex items-start"
              >
                <span class="mr-2">•</span>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import profileImg from '@/assets/vue.svg';

interface Skill {
  id: string;
  icon: string;
  title: string;
  items: string[];
}

const profileImage = ref(profileImg);

const skills = ref<Skill[]>([
  {
    id: 'graphic-design',
    icon: '🖌',
    title: 'Visual / Graphic Design',
    items: [
      'Key Visual、Campaign、廣告素材設計',
      'Social media layout',
      'Logo 與圖像語彙統整',
    ],
  },
  {
    id: 'web-ui-design',
    icon: '🖥',
    title: 'Web/UI Design',
    items: [
      'Responsive layout',
      'Component-based design',
      'UX flow 繪製',
      'Landing page 優化與 A/B 概念',
    ],
  },
  {
    id: 'frontend-dev',
    icon: '💻',
    title: 'Front-end Development',
    items: [
      'HTML、CSS（含 Tailwind）切版',
      'GSAP ScrollTrigger 動畫規劃',
      'Vue 3 基礎與元件開發',
      'API 基本串接（如 axios）',
    ],
  },
]);
</script>

<style scoped>
</style>

