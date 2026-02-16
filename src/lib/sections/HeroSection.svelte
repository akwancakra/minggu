<script lang="ts">
	import { revealOnView } from "$lib/actions/reveal-on-view";
	import { Button } from "$lib/components/ui/button/index.js";
	import ArrowRightIcon from "@lucide/svelte/icons/arrow-right";
	import SparklesIcon from "@lucide/svelte/icons/sparkles";
</script>

<section class="relative z-10 overflow-hidden px-4 pt-44 pb-20 text-center">
	<div class="pointer-events-none absolute inset-0 -z-0">
		<div
			class="absolute left-1/2 -top-[24rem] h-[52rem] w-[90rem] -translate-x-1/2 rounded-full blur-3xl dark:hidden"
			style="background: radial-gradient(ellipse at center, rgba(238, 241, 245, 0.62) 0%, rgba(238, 241, 245, 0.36) 42%, rgba(238, 241, 245, 0) 76%);"
		></div>
		<div
			class="absolute left-1/2 -top-[24rem] hidden h-[52rem] w-[90rem] -translate-x-1/2 rounded-full blur-3xl dark:block"
			style="background: radial-gradient(ellipse at center, rgba(29, 33, 38, 0.68) 0%, rgba(29, 33, 38, 0.42) 44%, rgba(29, 33, 38, 0) 76%);"
		></div>
		<div
			class="absolute left-1/2 -top-[20rem] h-[40rem] w-[70rem] -translate-x-1/2 rounded-full blur-2xl dark:hidden"
			style="background: radial-gradient(ellipse at center, rgba(247, 249, 251, 0.42) 0%, rgba(247, 249, 251, 0.2) 46%, rgba(247, 249, 251, 0) 72%);"
		></div>
		<div
			class="absolute left-1/2 -top-[20rem] hidden h-[40rem] w-[70rem] -translate-x-1/2 rounded-full blur-2xl dark:block"
			style="background: radial-gradient(ellipse at center, rgba(37, 42, 48, 0.5) 0%, rgba(37, 42, 48, 0.24) 45%, rgba(37, 42, 48, 0) 72%);"
		></div>
	</div>

	<div class="relative z-10 reveal-on-view" use:revealOnView>
		<h1 class="mx-auto mb-6 max-w-4xl text-4xl leading-tight font-bold tracking-tight text-gray-900 md:text-6xl lg:text-7xl dark:text-white">
			Learn Faster <br /> with AI
		</h1>
		<p class="mx-auto mb-10 max-w-2xl text-lg text-gray-500 md:text-xl dark:text-gray-400">
			Build practical skills faster with adaptive lessons, mentor guidance, and real-time progress
			tracking.
		</p>
		<div class="mb-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
			<Button size="lg" class="rounded-full px-8 font-semibold">
				Start Learning
			</Button>
			<Button variant="outline" class="group flex items-center gap-2 rounded-full px-8">
				View Demo Class
				<ArrowRightIcon class="size-4 transform transition-transform group-hover:translate-x-1" />
			</Button>
		</div>
		<p class="flex items-center justify-center gap-2 text-xs text-gray-500">
			<SparklesIcon class="size-4" />
			No credit card required. Free 14-day trial
		</p>
	</div>
</section>
