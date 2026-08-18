<template>
  <div
    class="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    aria-hidden="true"
  >
    <!-- 大型像素笑臉水印（極淡） -->
    <svg
      class="absolute h-64 w-64 sm:h-80 sm:w-80 text-blue-600/[0.05]"
      :class="watermarkClass"
      viewBox="0 0 10 10"
      shape-rendering="crispEdges"
      fill="currentColor"
    >
      <rect x="3" y="0" width="4" height="1" />
      <rect x="1" y="1" width="2" height="1" />
      <rect x="7" y="1" width="2" height="1" />
      <rect x="0" y="2" width="1" height="6" />
      <rect x="9" y="2" width="1" height="6" />
      <rect x="1" y="8" width="2" height="1" />
      <rect x="7" y="8" width="2" height="1" />
      <rect x="3" y="9" width="4" height="1" />
      <rect x="3" y="3" width="1" height="1" />
      <rect x="6" y="3" width="1" height="1" />
      <rect x="2" y="6" width="1" height="1" />
      <rect x="7" y="6" width="1" height="1" />
      <rect x="3" y="7" width="4" height="1" />
    </svg>

    <!-- 漂浮像素方塊 -->
    <span
      v-for="block in blocks"
      :key="block.id"
      class="float-block absolute bg-blue-600/20"
      :style="block.style"
    ></span>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(defineProps<{ variant?: "a" | "b" | "c" }>(), {
  variant: "a",
});

const watermarkClass = computed(() => {
  switch (props.variant) {
    case "b":
      return "bottom-12 left-10 -rotate-3";
    case "c":
      return "top-12 left-10 rotate-3";
    default:
      return "top-12 right-10 rotate-3";
  }
});

const blockSets: Record<string, { id: number; style: string }[]> = {
  a: [
    { id: 1, style: "top:18%; left:6%; animation-delay:0s;" },
    { id: 2, style: "top:66%; left:12%; animation-delay:.8s;" },
    { id: 3, style: "top:32%; right:9%; animation-delay:1.4s;" },
  ],
  b: [
    { id: 1, style: "top:22%; right:10%; animation-delay:.3s;" },
    { id: 2, style: "bottom:20%; right:16%; animation-delay:1s;" },
    { id: 3, style: "top:54%; left:7%; animation-delay:1.6s;" },
  ],
  c: [
    { id: 1, style: "top:16%; left:14%; animation-delay:.2s;" },
    { id: 2, style: "bottom:22%; left:9%; animation-delay:.9s;" },
    { id: 3, style: "top:44%; right:12%; animation-delay:1.5s;" },
  ],
};

const blocks = computed(() => blockSets[props.variant] ?? blockSets.a);
</script>

<style scoped>
.float-block {
  width: 12px;
  height: 12px;
  animation: float-pixel 4s ease-in-out infinite;
}

@keyframes float-pixel {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-12px);
  }
}
</style>
