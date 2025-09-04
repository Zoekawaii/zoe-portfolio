<script setup lang="ts">

</script>

<template>
	<header>
		<nav class="w-full fixed top-0 px-4 py-4 flex justify-between items-center bg-white">
			<ul class="flex mx-auto flex items-center w-auto space-x-6">
				<li><a class="text-sm text-blue-600 font-bold" href="#">About</a></li>
				<li class="text-gray-300">
					<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor"
						class="w-4 h-4 current-fill" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
							d="M12 5v0m0 7v0m0 7v0m0-13a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
					</svg>
				</li>
				<li><a class="text-sm text-gray-400 hover:text-gray-500" href="#">Works</a></li>
				<li class="text-gray-300">
					<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor"
						class="w-4 h-4 current-fill" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
							d="M12 5v0m0 7v0m0 7v0m0-13a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
					</svg>
				</li>
				<li><a class="text-sm text-gray-400 hover:text-gray-500" href="#">Contact</a></li>
			</ul>
		</nav>
	</header>
	<main class="pt-15">
		<section class="relative w-full h-screen bg-cover bg-gray-200 flex justify-center">
			<div class="container px-[20px] mx-auto h-full flex justify-center">
				<h1 class="text-7xl text-blue-600 mt-60 text-center">Hello ! I'm Zoe</h1>
				<!-- social media -->
				<div class="absolute bottom-20 right-10 text-gray-600 body-font">
					<span class="inline-flex sm:ml-auto sm:mt-0 mt-4 justify-center sm:justify-start">
						<a class="ml-3 text-gray-500">
							<svg fill="currentColor" stroke="currentColor" stroke-linecap="round"
								stroke-linejoin="round" stroke-width="0" class="w-5 h-5" viewBox="0 0 24 24">
								<path stroke="none"
									d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z">
								</path>
								<circle cx="4" cy="4" r="2" stroke="none"></circle>
							</svg>
						</a>
					</span>
				</div>
			</div>

		</section>
	</main>

</template>

<style scoped></style>
