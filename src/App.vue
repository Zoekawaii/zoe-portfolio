<script setup lang="ts">
  import { computed, nextTick, ref } from "vue";
  import { useI18n } from "vue-i18n";
  import { useRoute, useRouter } from "vue-router";
  import { LOCALE_STORAGE_KEY } from "@/i18n";

  const { t, locale } = useI18n();
  const route = useRoute();
  const router = useRouter();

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
    isMobileMenuOpen.value = false;
  }

  const isWorksDropdownOpen = ref(false);
  let worksCloseTimer: ReturnType<typeof setTimeout> | null = null;

  function openWorksDropdown() {
    if (worksCloseTimer) {
      clearTimeout(worksCloseTimer);
      worksCloseTimer = null;
    }
    isWorksDropdownOpen.value = true;
  }
  function closeWorksDropdown() {
    if (worksCloseTimer) clearTimeout(worksCloseTimer);
    worksCloseTimer = setTimeout(() => {
      isWorksDropdownOpen.value = false;
      worksCloseTimer = null;
    }, 120);
  }

  const isMobileMenuOpen = ref(false);
  function toggleMobileMenu() {
    isMobileMenuOpen.value = !isMobileMenuOpen.value;
  }
  function closeMobileMenu() {
    isMobileMenuOpen.value = false;
  }

  function scrollToElement(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (!element) return;
    const headerOffset = 80;
    const offsetPosition =
      element.getBoundingClientRect().top + window.pageYOffset - headerOffset;
    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
  }

  async function scrollToSection(sectionId: string) {
    closeWorksDropdown();
    closeMobileMenu();
    if (route.name !== "home") {
      await router.push({ name: "home" });
      await nextTick();
    }
    scrollToElement(sectionId);
  }
</script>

<template>
  <header>
		<nav class="w-full fixed top-0 px-4 py-2.5 md:py-4 flex z-100 justify-between items-center bg-white">
			<ul class="hidden md:flex mx-auto items-center w-auto space-x-6">
				<li>
					<button
						class="text-sm text-blue-600 hover:text-blue-700 font-bold transition-colors"
						@click="scrollToSection('about')"
					>
						About
					</button>
				</li>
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
						type="button"
						class="text-sm text-blue-600 hover:text-blue-700 font-bold flex items-center transition-colors"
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
					<!-- pt-2 橋接空隙，避免滑到選單途中就關閉 -->
					<div
						v-if="isWorksDropdownOpen"
						class="absolute top-full left-0 pt-2 z-50"
					>
						<div
							class="w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2"
						>
							<button
								type="button"
								@click="scrollToSection('web-design')"
								class="w-full text-left px-4 py-2 text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
							>
								{{ t("works.category.web") }}
							</button>
							<button
								type="button"
								@click="scrollToSection('graphic-design')"
								class="w-full text-left px-4 py-2 text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
							>
								{{ t("works.category.graphic") }}
							</button>
							<div class="my-1 border-t border-gray-100"></div>
							<router-link
								to="/works"
								@click="closeWorksDropdown"
								class="block w-full px-4 py-2 text-left text-sm font-semibold text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
							>
								{{ t("works.viewAll") }}
							</router-link>
						</div>
					</div>
				</li>
			</ul>

			<!-- 語言選單（桌機） -->
			<div
				class="hidden md:block absolute right-4 top-1/2 -translate-y-1/2"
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

			<!-- 手機右側：語言切換 + 漢堡鈕 -->
			<div class="md:hidden ml-auto flex items-center gap-1">
				<div class="flex items-center text-xs font-bold">
					<button
						v-for="lang in languages"
						:key="lang.code"
						@click="selectLanguage(lang.code)"
						class="px-2 py-1 transition-colors"
						:class="
							locale === lang.code
								? 'text-blue-600'
								: 'text-gray-400 hover:text-blue-600'
						"
					>
						{{ lang.label }}
					</button>
				</div>
				<button
					class="p-1.5 text-gray-500 hover:text-blue-600 transition-colors"
					:aria-expanded="isMobileMenuOpen"
					aria-label="Menu"
					@click="toggleMobileMenu"
				>
					<svg
						v-if="!isMobileMenuOpen"
						class="h-6 w-6"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						viewBox="0 0 24 24"
					>
						<path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
					</svg>
					<svg
						v-else
						class="h-6 w-6"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						viewBox="0 0 24 24"
					>
						<path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18" />
					</svg>
				</button>
			</div>

			<!-- 手機下拉選單 -->
			<div
				v-if="isMobileMenuOpen"
				class="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-lg"
			>
				<div class="flex flex-col py-2">
					<button
						class="px-5 py-3 text-center text-sm font-bold text-blue-600 hover:bg-gray-100 transition-colors"
						@click="scrollToSection('about')"
					>
						About
					</button>

					<p class="px-5 pt-3 pb-1 text-center text-sm font-bold text-blue-600">
						Works
					</p>
					<button
						class="px-5 py-2.5 text-center text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
						@click="scrollToSection('web-design')"
					>
						{{ t("works.category.web") }}
					</button>
					<button
						class="px-5 py-2.5 text-center text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
						@click="scrollToSection('graphic-design')"
					>
						{{ t("works.category.graphic") }}
					</button>
					<router-link
						to="/works"
						class="px-5 py-2.5 text-center text-sm font-semibold text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
						@click="closeMobileMenu"
					>
						{{ t("works.viewAll") }}
					</router-link>
				</div>
			</div>
		</nav>
	</header>

  <router-view v-slot="{ Component, route }">
    <Transition name="page" mode="out-in">
      <component :is="Component" :key="route.path" />
    </Transition>
  </router-view>

  <footer class="border-t border-gray-100 py-8">
    <p class="text-xs text-gray-400">{{ t("footer.copyright") }}</p>
  </footer>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition:
    opacity 320ms ease,
    transform 320ms ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
