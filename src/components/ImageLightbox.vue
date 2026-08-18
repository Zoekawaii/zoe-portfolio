<template>
  <Teleport to="body">
    <Transition name="lightbox-fade">
      <div
        v-if="src"
        class="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 p-4 sm:p-8"
        @click.self="emit('close')"
      >
        <button
          type="button"
          class="absolute right-4 top-4 z-10 p-2 text-white/80 transition-colors hover:text-white"
          aria-label="Close"
          @click="emit('close')"
        >
          <svg class="h-7 w-7" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <button
          v-if="hasPrev"
          type="button"
          class="absolute left-2 sm:left-6 z-10 flex h-11 w-11 items-center justify-center text-3xl text-white/80 transition-colors hover:text-white"
          aria-label="Previous"
          @click.stop="emit('prev')"
        >
          ‹
        </button>

        <img
          :src="src"
          :alt="alt"
          class="max-h-[90vh] max-w-full object-contain"
          @click.stop
        />

        <button
          v-if="hasNext"
          type="button"
          class="absolute right-2 sm:right-6 z-10 flex h-11 w-11 items-center justify-center text-3xl text-white/80 transition-colors hover:text-white"
          aria-label="Next"
          @click.stop="emit('next')"
        >
          ›
        </button>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { watch, onBeforeUnmount } from "vue";

const props = defineProps<{
  src: string | null;
  alt?: string;
  hasPrev?: boolean;
  hasNext?: boolean;
}>();

const emit = defineEmits<{
  close: [];
  prev: [];
  next: [];
}>();

function onKeydown(e: KeyboardEvent) {
  if (e.key === "Escape") emit("close");
  if (e.key === "ArrowLeft") emit("prev");
  if (e.key === "ArrowRight") emit("next");
}

watch(
  () => props.src,
  (val) => {
    if (typeof document === "undefined") return;
    if (val) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeydown);
    } else {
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
.lightbox-fade-enter-active,
.lightbox-fade-leave-active {
  transition: opacity 200ms ease;
}
.lightbox-fade-enter-from,
.lightbox-fade-leave-to {
  opacity: 0;
}
</style>
