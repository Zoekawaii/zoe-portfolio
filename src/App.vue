<script setup lang="ts">
  import { computed, ref } from "vue";
  import { useI18n } from "vue-i18n";
  import { LOCALE_STORAGE_KEY } from "@/i18n";
  import WebDesign from "@/components/webDesign.vue";
  import About from "@/components/about.vue";
  import GraphicDesign from "@/components/graphicDesign.vue";
  import SideProject from "@/components/sideProject.vue";
  import KV from "@/components/views/KV.vue";

  const { locale } = useI18n();

  const languages = [
    { code: "en", label: "EN" },
    { code: "zh-TW", label: "繁中" },
  ];

  const isLangDropdownOpen = ref(false);
  const currentLangLabel = computed(
    () => languages.find((lang) => lang.code === locale.value)?.label ?? "EN"
  );

  function selectLanguage(code: string) {
    locale.value = code;
    localStorage.setItem(LOCALE_STORAGE_KEY, code);
    isLangDropdownOpen.value = false;
  }

  const isWorksDropdownOpen = ref(false);
  function openWorksDropdown() {
    isWorksDropdownOpen.value = true;
  }
  function closeWorksDropdown() {
    isWorksDropdownOpen.value = false;
  }
  function scrollToSection(sectionId: string) {
    closeWorksDropdown();
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  }

 </script>

<template>
  <header>
		<nav class="w-full fixed top-0 px-4 py-4 flex z-100 justify-between items-center bg-white">
			<ul class="flex mx-auto items-center w-auto space-x-6">
				<li><a class="text-sm text-gray-400 hover:text-blue-600 font-bold transition-colors" href="#">About</a></li>
				<li class="text-gray-300">
					<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor"
						class="w-4 h-4 current-fill" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
							d="M12 5v0m0 7v0m0 7v0m0-13a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
					</svg>
				</li>
				<li
					class="relative"
					@mouseenter="openWorksDropdown"
					@mouseleave="closeWorksDropdown"
				>
					<button
						class="text-sm text-gray-400 hover:text-blue-600 font-bold flex items-center transition-colors"
					>
						Works
						<svg
							class="ml-1 w-2 h-2 transition-transform"
							fill="currentColor"
							viewBox="0 0 12 6"
						>
							<polygon points="6,9 0,0 12,0" />
						</svg>
					</button>
					<!-- Dropdown Menu -->
					<div
						v-if="isWorksDropdownOpen"
						class="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
					>
						<button
							@click="scrollToSection('web-design')"
							class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
						>
							Web Design
						</button>
						<button
							@click="scrollToSection('graphic-design')"
							class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
						>
							Graphic Design
						</button>
						<button
							@click="scrollToSection('side-project')"
							class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
						>
							Side Project
						</button>
					</div>
				</li>
				<li class="text-gray-300">
					<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor"
						class="w-4 h-4 current-fill" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
							d="M12 5v0m0 7v0m0 7v0m0-13a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
					</svg>
				</li>
				<li><a class="text-sm text-gray-400 hover:text-blue-600 font-bold transition-colors" href="#">Contact</a></li>
			</ul>

			<!-- 語言選單 -->
			<div
				class="absolute right-4 top-1/2 -translate-y-1/2"
				@mouseenter="isLangDropdownOpen = true"
				@mouseleave="isLangDropdownOpen = false"
			>
				<button
					class="flex items-center gap-1 text-sm font-bold text-gray-400 hover:text-blue-600 transition-colors"
					@click="isLangDropdownOpen = !isLangDropdownOpen"
				>
					<svg
						class="w-4 h-4"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						viewBox="0 0 24 24"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							d="M12 21a9 9 0 100-18 9 9 0 000 18zm0 0c2.5 0 4.5-4 4.5-9S14.5 3 12 3 7.5 7 7.5 12s2 9 4.5 9zM3.5 12h17"
						/>
					</svg>
					{{ currentLangLabel }}
					<svg class="w-2 h-2" fill="currentColor" viewBox="0 0 12 6">
						<polygon points="6,9 0,0 12,0" />
					</svg>
				</button>

				<div
					v-if="isLangDropdownOpen"
					class="absolute top-full right-0 pt-2 z-50"
				>
					<div
						class="w-28 bg-white rounded-lg shadow-lg border border-gray-200 py-2"
					>
						<button
							v-for="lang in languages"
							:key="lang.code"
							@click="selectLanguage(lang.code)"
							class="w-full text-left px-4 py-2 text-sm transition-colors hover:bg-gray-100"
							:class="
								locale === lang.code
									? 'text-blue-600 font-bold'
									: 'text-gray-700'
							"
						>
							{{ lang.label }}
						</button>
					</div>
				</div>
			</div>
		</nav>
	</header>
  <main>
    <section
    >
      <KV />
    </section>
  </main>
  <!-- About -->
  <div class="min-h-screen flex items-center py-24">
	<About />
  </div>
  <!-- Works -->
   <!-- Web Design/Development -->
  <section id="web-design" class="h-screen max-w-[1320px] w-full mx-auto px-[20px] sm:px-[40px] flex flex-col justify-center">
	<h2 class="text-7xl text-blue-600 text-start mb-8">Web Design/Development</h2>
	<WebDesign />
  </section>
  <!-- Graphic Design -->
  <section id="graphic-design" class="h-screen max-w-[1320px] w-full mx-auto px-[20px] sm:px-[40px] flex flex-col justify-center">
	<h2 class="text-7xl text-blue-600 text-start mb-12">Graphic Design</h2>
	<GraphicDesign />
  </section>
  <!-- Side Project -->
  <div id="side-project" class="h-screen flex items-center">
	<SideProject />
  </div>
</template>

<style scoped>
</style>
