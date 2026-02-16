<script lang="ts">
	import { revealOnView } from "$lib/actions/reveal-on-view";
	import * as Card from "$lib/components/ui/card/index.js";
	import QuoteIcon from "@lucide/svelte/icons/quote";
</script>

<section class="relative z-10 mx-auto max-w-7xl px-6 py-20">
	<div
		class="mb-12 text-center reveal-on-view"
		use:revealOnView={{ threshold: 0.04, rootMargin: "0px 0px -2% 0px" }}
	>
		<h2 class="mb-4 text-3xl font-bold text-white">Loved by Learners Worldwide</h2>
		<p class="text-gray-500">Hear how students and instructors improve outcomes with Minggu.</p>
	</div>

	<div class="grid grid-cols-1 gap-6 md:grid-cols-3">
		<div
			class="reveal-on-view"
			use:revealOnView={{ delayMs: 0, threshold: 0.04, rootMargin: "0px 0px -2% 0px" }}
		>
			<Card.Root class="flex h-full flex-col gap-0 rounded-xl border-[#2A2A2A] bg-[#1A1A1A] p-6 shadow-none transition-colors hover:border-gray-600">
				<div class="mb-4">
					<QuoteIcon class="size-8 text-gray-600" />
				</div>
				<p class="mb-6 flex-1 text-sm leading-relaxed text-white">
					"The personalized roadmap helped me move from beginner to confident builder in weeks. I
					always know what to learn next."
				</p>
				<div class="flex items-center gap-3 border-t border-gray-800 pt-4">
					<div class="h-10 w-10 overflow-hidden rounded-full bg-gray-700">
						<img alt="Sarah Jenkins avatar" class="h-full w-full object-cover" src="https://i.pravatar.cc/150?u=sarah.jenkins@minggu.test" />
					</div>
					<div>
						<div class="text-sm font-semibold text-white">Sarah Jenkins</div>
						<div class="text-xs text-gray-500">Computer Science Student</div>
					</div>
				</div>
			</Card.Root>
		</div>

		<div
			class="reveal-on-view"
			use:revealOnView={{ delayMs: 80, threshold: 0.04, rootMargin: "0px 0px -2% 0px" }}
		>
			<Card.Root class="flex h-full flex-col gap-0 rounded-xl border-[#2A2A2A] bg-[#1A1A1A] p-6 shadow-none transition-colors hover:border-gray-600">
				<div class="mb-4">
					<QuoteIcon class="size-8 text-gray-600" />
				</div>
				<p class="mb-6 flex-1 text-sm leading-relaxed text-white">
					"As an instructor, I can assign tracks, monitor progress, and give targeted feedback
					without juggling five tools."
				</p>
				<div class="flex items-center gap-3 border-t border-gray-800 pt-4">
					<div class="h-10 w-10 overflow-hidden rounded-full bg-gray-700">
						<img alt="David Chen avatar" class="h-full w-full object-cover" src="https://i.pravatar.cc/150?u=david.chen@minggu.test" />
					</div>
					<div>
						<div class="text-sm font-semibold text-white">David Chen</div>
						<div class="text-xs text-gray-500">Bootcamp Instructor</div>
					</div>
				</div>
			</Card.Root>
		</div>

		<div
			class="reveal-on-view"
			use:revealOnView={{ delayMs: 160, threshold: 0.04, rootMargin: "0px 0px -2% 0px" }}
		>
			<Card.Root class="flex h-full flex-col gap-0 rounded-xl border-[#2A2A2A] bg-[#1A1A1A] p-6 shadow-none transition-colors hover:border-gray-600">
				<div class="mb-4">
					<QuoteIcon class="size-8 text-gray-600" />
				</div>
				<p class="mb-6 flex-1 text-sm leading-relaxed text-white">
					"Minggu gave our training program a clear structure and measurable outcomes. Completion
					rates improved within one cohort."
				</p>
				<div class="flex items-center gap-3 border-t border-gray-800 pt-4">
					<div class="h-10 w-10 overflow-hidden rounded-full bg-gray-700">
						<img alt="Elena Rodriguez avatar" class="h-full w-full object-cover" src="https://i.pravatar.cc/150?u=elena.rodriguez@minggu.test" />
					</div>
					<div>
						<div class="text-sm font-semibold text-white">Elena Rodriguez</div>
						<div class="text-xs text-gray-500">L&amp;D Manager</div>
					</div>
				</div>
			</Card.Root>
		</div>
	</div>
</section>
