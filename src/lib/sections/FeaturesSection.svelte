<script lang="ts">
	import { revealOnView } from "$lib/actions/reveal-on-view";
	import BrainIcon from "@lucide/svelte/icons/brain";
	import * as Card from "$lib/components/ui/card/index.js";
	import ShieldIcon from "@lucide/svelte/icons/shield";
	import SquareCheckBigIcon from "@lucide/svelte/icons/square-check-big";
</script>

<section class="py-20 px-6 max-w-7xl mx-auto relative z-10">
<div class="grid md:grid-cols-3 gap-8">
<div class="reveal-on-view" use:revealOnView>
<Card.Root class="bg-white dark:bg-[#1A1A1A] p-8 rounded-2xl border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600 transition-colors group gap-0 shadow-none">
<div class="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
<SquareCheckBigIcon class="size-5 text-gray-900 dark:text-white" />
</div>
<h3 class="text-xl font-bold mb-3 text-gray-900 dark:text-white">Personalized Learning Paths</h3>
<p class="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                        Follow adaptive study journeys tailored to your level, goals, and weekly availability.
                    </p>
</Card.Root>
</div>
<div class="reveal-on-view" use:revealOnView={{ delayMs: 80 }}>
<Card.Root class="bg-white dark:bg-[#1A1A1A] p-8 rounded-2xl border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600 transition-colors group gap-0 shadow-none">
<div class="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
<BrainIcon class="size-5 text-gray-900 dark:text-white" />
</div>
<h3 class="text-xl font-bold mb-3 text-gray-900 dark:text-white">AI Study Assistant</h3>
<p class="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                        Get instant explanations, quiz feedback, and next-step recommendations while you learn.
                    </p>
</Card.Root>
</div>
<div class="reveal-on-view" use:revealOnView={{ delayMs: 160 }}>
<Card.Root class="bg-white dark:bg-[#1A1A1A] p-8 rounded-2xl border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600 transition-colors group gap-0 shadow-none">
<div class="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
<ShieldIcon class="size-5 text-gray-900 dark:text-white" />
</div>
<h3 class="text-xl font-bold mb-3 text-gray-900 dark:text-white">Certification &amp; Progress Tracking</h3>
<p class="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                        Measure skill growth with milestones, completion badges, and shareable certificates.
                    </p>
</Card.Root>
</div>
</div>
</section>

