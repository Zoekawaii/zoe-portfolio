<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, useTemplateRef } from "vue";
import { gsap } from "@/utils/gsap";
import { useI18n } from "vue-i18n";

const smileyRef = useTemplateRef<SVGSVGElement>("smileyRef");
const { t } = useI18n();

const eyeOffset = ref({ x: 0, y: 0 });

let targetX = 0;
let targetY = 0;
let smoothX = 0;
let smoothY = 0;
let rafId = 0;
let eyeTrackingEnabled = false;
let blink: gsap.core.Timeline | undefined;
let introPlayed = false;
let smileyObserver: IntersectionObserver | undefined;

function onMouseMove(e: MouseEvent) {
  if (!smileyRef.value || !eyeTrackingEnabled) return;
  const rect = smileyRef.value.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = e.clientX - cx;
  const dy = e.clientY - cy;
  // 把畫面距離壓到 viewBox 單位（最多 ±1 格）
  const maxDist = 300;
  targetX = Math.max(-1, Math.min(1, dx / maxDist));
  targetY = Math.max(-1, Math.min(1, dy / maxDist));
}

function tick() {
  smoothX += (targetX - smoothX) * 0.15;
  smoothY += (targetY - smoothY) * 0.15;
  // snap 成整數，配 crispEdges 形成「整格跳動」的像素感
  eyeOffset.value.x = Math.round(smoothX);
  eyeOffset.value.y = Math.round(smoothY);
  rafId = requestAnimationFrame(tick);
}

function playIntro() {
  if (introPlayed) return;
  introPlayed = true;

  const intro = gsap.timeline();
  intro
    .to(".text", {
      scrambleText: { text: "Hello!", speed: 0.5 },
      opacity: 1,
      duration: 1,
    })
    .to(".text", {
      scrambleText: { text: "I'm Zoe", speed: 0.3 },
      duration: 1,
      delay: 0.8,
    })
    .to(".text", {
      opacity: 0,
      duration: 0.5,
      delay: 0.8,
    })
    .to(
      ".smiley",
      {
        opacity: 1,
        duration: 0.5,
      },
      "-=0.2"
    )
    .call(() => {
      eyeTrackingEnabled = true;
      blink = gsap.timeline({ repeat: -1, repeatDelay: 2.8 });
      blink
        .to(".eye", {
          opacity: 0,
          duration: 0.08,
          yoyo: true,
          repeat: 1,
        })
        .to(
          ".eye",
          {
            opacity: 0,
            duration: 0.08,
            yoyo: true,
            repeat: 1,
          },
          "+=0.25"
        );
    });
}

onMounted(() => {
  // 桌機（lg 以上）笑臉一進場就看得到，載入即播放；
  // 手機改成滑到笑臉時才觸發，避免動畫在看不到時被浪費。
  const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
  if (isDesktop || !("IntersectionObserver" in window) || !smileyRef.value) {
    playIntro();
  } else {
    smileyObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          playIntro();
          smileyObserver?.disconnect();
          smileyObserver = undefined;
        }
      },
      { threshold: 0.4 }
    );
    smileyObserver.observe(smileyRef.value);
  }

  gsap.from(".kv-copy > *", {
    y: 28,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: "power3.out",
    delay: 0.15,
  });

  gsap.from(".skill-chip", {
    y: 12,
    opacity: 0,
    duration: 0.55,
    stagger: 0.06,
    ease: "power2.out",
    delay: 0.9,
  });

  gsap.to(".scroll-arrow", {
    y: 6,
    duration: 0.9,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  window.addEventListener("mousemove", onMouseMove);
  rafId = requestAnimationFrame(tick);
});

onBeforeUnmount(() => {
  window.removeEventListener("mousemove", onMouseMove);
  cancelAnimationFrame(rafId);
  blink?.kill();
  smileyObserver?.disconnect();
  gsap.killTweensOf([".kv-copy > *", ".skill-chip", ".scroll-arrow"]);
});
</script>

<template>
  <div
    class="kv-shell relative w-full min-h-screen overflow-hidden bg-gray-200 text-blue-600"
  >
    <div class="pixel-grid absolute inset-0"></div>
    <div class="pixel-block pixel-block-a"></div>
    <div class="pixel-block pixel-block-b"></div>
    <div class="pixel-block pixel-block-c"></div>


    <div
      class="relative z-10 mx-auto flex min-h-screen w-full max-w-[1320px] flex-col justify-center gap-14 px-6 pb-28 pt-36 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-20 lg:pb-24"
    >
      <section class="kv-copy max-w-[720px]">
        <p class="mb-5 text-xs font-bold tracking-[0.45em] text-gray-500">
          {{ t("kv.eyebrow") }}
        </p>
        <h1
          class="text-[clamp(4rem,12vw,9.5rem)] font-black leading-[0.86] tracking-[-0.08em]"
        >
          {{ t("kv.titleLine1") }}<br />{{ t("kv.titleLine2") }}
        </h1>
        <div class="speed-track mt-8 mx-auto h-1 w-full max-w-[560px]">
          <span class="speed-line"></span>
        </div>
        <p
          class="mt-8 mx-auto max-w-[560px] text-center text-3xl font-semibold leading-tight text-gray-800 sm:text-4xl"
        >
          {{ t("kv.headline") }}
        </p>
        <p class="mt-5 mx-auto max-w-[520px] text-center text-base leading-8 text-gray-600">
          {{ t("kv.intro") }}
        </p>

        <div class="mt-8 flex flex-wrap justify-center gap-3 text-xs font-bold tracking-[0.22em]">
          <span class="skill-chip border-2 border-blue-600 px-3 py-2">
            {{ t("kv.skills.designer") }}
          </span>
          <span class="skill-chip border-2 border-blue-600 px-3 py-2">
            {{ t("kv.skills.frontend") }}
          </span>
          <span class="skill-chip border-2 border-blue-600 px-3 py-2">
            {{ t("kv.skills.motion") }}
          </span>
        </div>
      </section>

      <section class="flex flex-col items-center gap-8 lg:min-w-[360px]">
        <!-- 框框 + 笑臉 包成一組，定位互不影響 -->
        <div class="relative grid place-items-center">
          <div
            class="absolute h-72 w-72 border-2 border-dashed border-blue-600/30 sm:h-96 sm:w-96"
          ></div>
          <h2
            class="relative grid h-72 w-72 place-items-center text-6xl font-black sm:h-96 sm:w-96 sm:text-7xl"
          >
          <span class="text [grid-area:1/1]">&nbsp;</span>
          <svg
            ref="smileyRef"
            class="smiley [grid-area:1/1] h-48 w-48 opacity-0 sm:h-64 sm:w-64"
            viewBox="0 0 10 10"
            shape-rendering="crispEdges"
            fill="currentColor"
          >
            <!-- head outline (pixel circle) -->
            <rect x="3" y="0" width="4" height="1" />
            <rect x="1" y="1" width="2" height="1" />
            <rect x="7" y="1" width="2" height="1" />
            <rect x="0" y="2" width="1" height="6" />
            <rect x="9" y="2" width="1" height="6" />
            <rect x="1" y="8" width="2" height="1" />
            <rect x="7" y="8" width="2" height="1" />
            <rect x="3" y="9" width="4" height="1" />
            <!-- eyes (跟著滑鼠跑) -->
            <rect
              class="eye"
              x="3"
              y="3"
              width="1"
              height="1"
              :transform="`translate(${eyeOffset.x} ${eyeOffset.y})`"
            />
            <rect
              class="eye"
              x="6"
              y="3"
              width="1"
              height="1"
              :transform="`translate(${eyeOffset.x} ${eyeOffset.y})`"
            />
            <!-- mouth -->
            <rect x="2" y="6" width="1" height="1" />
            <rect x="7" y="6" width="1" height="1" />
            <rect x="3" y="7" width="4" height="1" />
          </svg>
        </h2></div>
        <div class="mt-0 flex items-center justify-center gap-5 text-gray-500">
          <a
            href="https://www.linkedin.com/in/zixuan-yu-6642462a5"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            class="social-icon transition-colors hover:text-blue-600"
          >
            <svg class="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"
              />
            </svg>
          </a>
          <a
            href="https://github.com/Zoekawaii"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            class="social-icon transition-colors hover:text-blue-600"
          >
            <svg class="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
              />
            </svg>
          </a>
          <a
            href="https://www.behance.net/zoezozo"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Behance"
            class="social-icon transition-colors hover:text-blue-600"
          >
            <svg class="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.227 8.061zM3 11h3.584c2.508 0 2.906-3-.312-3H3v3zm3.391 3H3v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"
              />
            </svg>
          </a>
        </div>
       
      
      </section>
     

     

      <!-- scroll down -->
      <div
        class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-blue-600"
      >
        <span class="text-[10px] tracking-[0.3em] font-medium">
          {{ t("kv.scroll") }}
        </span>
        <svg
          class="scroll-arrow w-5 h-5"
          viewBox="0 0 7 7"
          shape-rendering="crispEdges"
          fill="currentColor"
        >
          <!-- pixel down arrow -->
          <rect x="3" y="0" width="1" height="1" />
          <rect x="3" y="1" width="1" height="1" />
          <rect x="3" y="2" width="1" height="1" />
          <rect x="3" y="3" width="1" height="1" />
          <rect x="3" y="4" width="1" height="1" />
          <rect x="1" y="3" width="1" height="1" />
          <rect x="2" y="4" width="1" height="1" />
          <rect x="4" y="4" width="1" height="1" />
          <rect x="5" y="3" width="1" height="1" />
        </svg>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pixel-grid {
  background-image:
    linear-gradient(rgba(37, 99, 235, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(37, 99, 235, 0.08) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: linear-gradient(to bottom, transparent, black 18%, black 82%, transparent);
}

.pixel-block {
  position: absolute;
  width: 14px;
  height: 14px;
  background: currentColor;
  color: rgb(37 99 235 / 0.35);
  animation: float-pixel 4s ease-in-out infinite;
}

.pixel-block-a {
  top: 28%;
  left: 8%;
}

.pixel-block-b {
  top: 18%;
  right: 16%;
  animation-delay: 0.8s;
}

.pixel-block-c {
  right: 30%;
  bottom: 22%;
  animation-delay: 1.4s;
}

@keyframes float-pixel {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-14px);
  }
}

.speed-track {
  position: relative;
  overflow: hidden;
}

.speed-line {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 40%;
  background: linear-gradient(
    to right,
    rgba(37, 99, 235, 0) 0%,
    rgba(37, 99, 235, 0.4) 60%,
    rgba(37, 99, 235, 1) 100%
  );
  animation: speed-line 2.8s cubic-bezier(0.45, 0, 0.2, 1) infinite;
}

@keyframes speed-line {
  0% {
    transform: translateX(-100%);
  }

  100% {
    transform: translateX(250%);
  }
}
</style>
