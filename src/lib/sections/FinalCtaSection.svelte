<script lang="ts">
	import { revealOnView } from "$lib/actions/reveal-on-view";
	import { Button } from "$lib/components/ui/button/index.js";
	import LockIcon from "@lucide/svelte/icons/lock";
</script>

<section class="relative z-10 overflow-hidden px-6 py-24">
	<div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent"></div>
	<div class="pointer-events-none absolute top-1/2 left-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-muted/40 blur-[120px]"></div>

	<div
		class="relative z-10 mx-auto max-w-4xl text-center reveal-on-view"
		use:revealOnView={{ threshold: 0.04, rootMargin: "0px 0px -2% 0px" }}
	>
		<h2 class="mb-8 text-4xl font-bold tracking-tight text-white md:text-5xl">
			Ready to Accelerate Your Learning Journey?
		</h2>
		<p class="mx-auto mb-10 max-w-xl text-lg text-gray-400">
			Join thousands of learners building real-world skills with guided paths, AI coaching, and
			mentor support.
		</p>
		<div class="flex flex-col items-center gap-4">
			<Button size="lg" class="rounded-full px-10 text-base font-bold shadow-[0_0_20px_rgba(0,0,0,0.25)] hover:scale-105">
				Start Learning Now
			</Button>
			<p class="mt-2 flex items-center gap-1 text-xs text-gray-500">
				<LockIcon class="size-4" />
				No credit card required
			</p>
		</div>
	</div>
</section>
