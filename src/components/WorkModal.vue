<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div
        v-if="item"
        class="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-4 sm:p-8"
        @click.self="emit('close')"
      >
        <div
          class="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden bg-white shadow-2xl"
        >
          <button
            type="button"
            class="absolute right-3 top-3 z-20 bg-white/90 p-1 text-gray-400 transition-colors hover:text-blue-600"
            aria-label="Close"
            @click="emit('close')"
          >
            <svg
              class="h-6 w-6"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6 6l12 12M18 6L6 18"
              />
            </svg>
          </button>

          <div
            ref="bodyEl"
            class="relative min-h-0 overflow-y-auto overscroll-contain"
          >
            <div class="border-b-2 border-blue-600 p-6 pr-12">
              <h2 class="text-2xl font-bold leading-snug text-gray-900">
                {{ t(item.titleKey) }}
              </h2>
              <p class="mt-3 text-sm leading-relaxed text-gray-600">
                {{ t(item.descKey) }}
              </p>

              <div class="mt-5 space-y-5">
                <div>
                  <p class="text-xs font-bold tracking-[0.2em] text-gray-400">
                    {{ t("works.labels.role") }}
                  </p>
                  <div class="mt-2 flex flex-wrap gap-1.5">
                    <span
                      v-for="tag in item.roleTags"
                      :key="tag"
                      class="border-2 border-blue-600 px-2 py-0.5 text-xs font-medium text-blue-600"
                    >
                      {{ t(`works.roleTags.${tag}`) }}
                    </span>
                  </div>
                </div>
                <div>
                  <p class="text-xs font-bold tracking-[0.2em] text-gray-400">
                    {{ t("works.labels.tech") }}
                  </p>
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
                <div>
                  <p class="text-xs font-bold tracking-[0.2em] text-gray-400">
                    {{ t("works.labels.highlight") }}
                  </p>
                  <ul
                    class="mt-1 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-gray-800"
                  >
                    <li v-for="(line, index) in highlightLines" :key="index">
                      {{ line }}
                    </li>
                  </ul>
                </div>
              </div>

              <a
                v-if="item.link"
                :href="item.link"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-5 inline-flex items-center gap-2 border-2 border-blue-600 bg-blue-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                {{ t("works.viewLive") }}
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>

            <div class="bg-gray-100">
              <img
                :src="detailSrc"
                :alt="t(item.titleKey)"
                class="block h-auto w-full"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import { loadWebScreenshot, type WorkItem } from "@/data/works";

const props = defineProps<{ item: WorkItem | null }>();
const emit = defineEmits<{ close: [] }>();
const { t, tm } = useI18n();

const highlightLines = computed(() => {
  if (!props.item) return [];
  const message = tm(props.item.highlightKey);
  if (!Array.isArray(message)) return [];
  return message.filter((line): line is string => typeof line === "string");
});
const detailSrc = ref("");
const bodyEl = ref<HTMLElement | null>(null);

function onKeydown(e: KeyboardEvent) {
  if (e.key === "Escape") emit("close");
}

watch(
  () => props.item,
  async (val) => {
    if (typeof document === "undefined") return;
    if (val) {
      detailSrc.value = val.image;
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeydown);
      await nextTick();
      if (bodyEl.value) bodyEl.value.scrollTop = 0;
      if (val.screenshot) {
        const src = await loadWebScreenshot(val.screenshot);
        if (src && props.item?.id === val.id) detailSrc.value = src;
      }
    } else {
      detailSrc.value = "";
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeydown);
    }
  }
);

onBeforeUnmount(() => {
  if (typeof document !== "undefined") {
    document.body.style.overflow = "";
    window.removeEventListener("keydown", onKeydown);
  }
});
</script>

<style scoped>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 250ms ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>
