<script lang="ts">
	import { revealOnView } from "$lib/actions/reveal-on-view";
	import Marquee from "$lib/components/Marquee.svelte";

	const partners = [
		"partners (1).svg",
		"partners (2).svg",
		"partners (3).svg",
		"partners (4).svg",
		"partners (5).svg",
		"partners (6).svg",
		"partners (7).svg",
		"partners (8).svg",
		"partners (9).svg",
		"partners (10).svg",
		"partners (11).svg"
	];
</script>

<section class="border-t border-gray-800 pt-10 pb-20 relative z-10 bg-background-light dark:bg-background-dark">
	<div class="max-w-7xl mx-auto px-6 text-center reveal-on-view" use:revealOnView>
	<p class="text-gray-500 dark:text-gray-400 text-sm mb-8 font-medium">
		Trusted by <span class="text-gray-900 dark:text-white font-bold">10k+</span> students, bootcamps, and universities worldwide
	</p>
	
	<div class="relative">
		<div class="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background-light to-transparent dark:from-background-dark"></div>
			<div class="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background-light to-transparent dark:from-background-dark"></div>
			<Marquee class="opacity-80 [--duration:28s]" pauseOnHover={true} repeat={6}>
				{#each partners as partner, index}
					<div class="group/logo mx-3 flex items-center justify-center rounded-lg border border-border/60 bg-muted/20 p-3">
						<img
							src={encodeURI(`/images/partners/${partner}`)}
							alt={`Partner ${index + 1}`}
							class="h-8 w-auto object-contain grayscale transition duration-300 group-hover/logo:grayscale-0"
							loading="lazy"
						/>
					</div>
				{/each}
			</Marquee>
		</div>
	</div>
</section>

