<script setup lang="ts">
  import WebDesign from "@/components/webDesign.vue";
  import About from "@/components/about.vue";
  import GraphicDesign from "@/components/graphicDesign.vue";
 </script>

<template>
  <header>
    <nav class="bg-white border-gray-200">
      <div class="max-w-screen-xl flex flex-wrap items-center mx-auto p-4 relative">
        <div class="w-full md:w-auto flex-1 flex justify-center" id="navbar-default">
            <ul
              class="font-medium flex flex-row space-x-4 md:space-x-8"
            >
            <li>
              <a
                href="#"
                class="block py-2 px-3 text-gray-400 hover:text-blue"
                >About</a
              >
            </li>
            <li class="text-gray-300 flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                stroke="currentColor"
                class="w-4 h-4 current-fill"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 5v0m0 7v0m0 7v0m0-13a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                />
              </svg>
            </li>
            <li>
              <a
                href="#"
                class="block py-2 px-3 text-gray-400 hover:text-blue-600"
                >Works</a
              >
            </li>
            <li class="text-gray-300 flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                stroke="currentColor"
                class="w-4 h-4 current-fill"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 5v0m0 7v0m0 7v0m0-13a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                />
              </svg>
            </li>
            <li>
              <a
                href="#"
                class="block py-2 px-3 text-gray-400 hover:text-blue-600"
                >Contact</a
              >
            </li>
          </ul>
        </div>
        <button
          data-collapse-toggle="navbar-default"
          type="button"
          class="absolute right-4 inline-flex items-center p-3 w-10 h-10 text-sm text-gray-500 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
          aria-controls="navbar-default"
          aria-expanded="false"
        >
          <span class="sr-only">Open main menu</span>
          <svg
            class="w-5 h-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>
      </div>
    </nav>
  </header>
  <main>
    <section
      class="relative w-full h-screen bg-cover bg-gray-200 flex justify-center"
    >
      <div class="container px-[20px] mx-auto h-full flex justify-center">
        <h1 class="text-7xl text-blue-600 mt-60 text-center">
          Hello ! I'm Zoe
        </h1>
        <!-- social media -->
        <div class="absolute bottom-20 right-10 text-gray-600 body-font">
          <span
            class="inline-flex sm:ml-auto sm:mt-0 mt-4 justify-center sm:justify-start"
          >
            <a class="ml-3 text-gray-500">
              <svg
                fill="currentColor"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="0"
                class="w-5 h-5"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="none"
                  d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"
                ></path>
                <circle cx="4" cy="4" r="2" stroke="none"></circle>
              </svg>
            </a>
          </span>
        </div>
      </div>
    </section>
  </main>
  <!-- About -->
  <About />
  <!-- Works -->
   <!-- Web Design/Development -->
  <section class="max-w-[1320px] w-full mx-auto px-[20px] sm:px-[40px] mt-[50px]">
	<h2 class="text-7xl text-blue-600 text-start">Web Design/Development</h2>
	<WebDesign />
  </section>
  <!-- Graphic Design -->
  <section class="max-w-[1320px] w-full mx-auto px-[20px] sm:px-[40px] mt-[50px] mb-[100px]">
	<h2 class="text-7xl text-blue-600 text-start mb-12">Graphic Design</h2>
	<GraphicDesign />
  </section>
  <!-- about -->
</template>

<style scoped>
</style>
