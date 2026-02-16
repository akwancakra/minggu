<script lang="ts">
	import { revealOnView } from "$lib/actions/reveal-on-view";
	import BotIcon from "@lucide/svelte/icons/bot";
	import { Badge } from "$lib/components/ui/badge/index.js";
	import { Button } from "$lib/components/ui/button/index.js";
	import CheckIcon from "@lucide/svelte/icons/check";
	import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
	import * as Card from "$lib/components/ui/card/index.js";
	import SparklesIcon from "@lucide/svelte/icons/sparkles";
	import WandSparklesIcon from "@lucide/svelte/icons/wand-sparkles";
	import XIcon from "@lucide/svelte/icons/x";
</script>

<section class="py-20 px-6 relative z-10 overflow-hidden">
	<div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
		<div class="relative z-10 reveal-on-view" use:revealOnView>
			<Badge
				variant="outline"
				class="inline-flex items-center gap-2 bg-[#1A1A1A] border-gray-800 rounded-full px-3 py-1 mb-6"
			>
				<span class="w-2 h-2 rounded-full bg-foreground/60 animate-pulse"></span>
				<span class="text-xs font-medium text-muted-foreground uppercase tracking-wide">Learning AI</span>
			</Badge>
			<h2 class="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
				Learn Faster with <br />
				<span class="text-foreground">AI Tutoring</span>
			</h2>
			<p class="text-gray-400 text-lg mb-8 leading-relaxed max-w-lg">
				Spend less time planning and more time mastering concepts. Let AI build your study plan,
				explain tough topics, and keep your progress on track.
			</p>
			<div class="flex flex-col gap-4">
				<div class="flex items-start gap-4 group">
					<div
						class="w-10 h-10 rounded-lg bg-[#1A1A1A] flex items-center justify-center border border-gray-800 group-hover:border-muted-foreground/50 transition-colors"
					>
						<WandSparklesIcon class="size-5 text-foreground" />
					</div>
					<div>
						<h4 class="text-white font-semibold mb-1">Adaptive Lesson Plans</h4>
						<p class="text-sm text-gray-500">
							Generate weekly learning agendas based on your goals and available time.
						</p>
					</div>
				</div>
				<div class="flex items-start gap-4 group mt-4">
					<div
						class="w-10 h-10 rounded-lg bg-[#1A1A1A] flex items-center justify-center border border-gray-800 group-hover:border-muted-foreground/50 transition-colors"
					>
						<BotIcon class="size-5 text-foreground" />
					</div>
					<div>
						<h4 class="text-white font-semibold mb-1">Smart Practice Suggestions</h4>
						<p class="text-sm text-gray-500">
							Get targeted exercises and revision prompts based on your weak areas.
						</p>
					</div>
				</div>
			</div>
		</div>
		<div class="relative reveal-on-view" use:revealOnView={{ delayMs: 120 }}>
			<div
				class="absolute -inset-4 bg-gradient-to-r from-background/20 to-muted/20 blur-3xl rounded-full opacity-30"
			></div>
			<Card.Root class="relative bg-[#161616] rounded-2xl border-gray-800 p-6 shadow-2xl gap-0">
				<div class="flex items-center justify-between mb-6 border-b border-gray-800 pb-4">
					<div class="flex items-center gap-3">
						<div
							class="w-8 h-8 rounded-full bg-muted flex items-center justify-center"
						>
							<SparklesIcon class="size-3 text-white" />
						</div>
						<div>
							<div class="text-sm font-semibold text-white">Minggu Learning Assistant</div>
							<div class="text-[10px] text-muted-foreground flex items-center gap-1">
								<span class="w-1.5 h-1.5 bg-muted-foreground rounded-full"></span> Online
							</div>
						</div>
					</div>
					<XIcon class="size-4 text-gray-500 cursor-pointer" />
				</div>
				<div class="space-y-4 mb-6">
					<div class="flex justify-end">
						<div class="bg-muted text-foreground text-xs px-4 py-3 rounded-2xl rounded-tr-none max-w-[80%]">
							Create a 4-week JavaScript study plan for interview prep.
						</div>
					</div>
					<div class="flex items-end gap-2">
						<div class="w-6 h-6 rounded-full bg-muted flex-shrink-0"></div>
						<div class="bg-[#2A2A2A] text-gray-300 text-xs px-4 py-3 rounded-2xl rounded-tl-none max-w-[80%]">
							<div class="flex gap-1">
								<span class="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
								<span class="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style="animation-delay: 0.2s"></span>
								<span class="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style="animation-delay: 0.4s"></span>
							</div>
						</div>
					</div>
					<div class="flex items-start gap-2 animate-fade-in-up">
						<div class="w-6 h-6 rounded-full bg-muted flex-shrink-0 mt-1"></div>
						<div class="bg-[#2A2A2A] text-gray-300 text-xs p-4 rounded-2xl rounded-tl-none w-full border border-gray-800">
							<p class="mb-3">I drafted your learning roadmap. Here are the phases:</p>
							<div class="space-y-2">
								<div class="flex items-center gap-2 bg-[#1A1A1A] p-2 rounded border border-gray-800">
									<span class="w-4 h-4 rounded border border-gray-600 flex items-center justify-center"
										><CheckIcon class="size-3 text-transparent" /></span
									>
									<span class="flex-1">Core Concepts &amp; Fundamentals</span>
									<Badge class="text-[10px] bg-muted text-muted-foreground px-1.5 py-0.5 rounded border-border"
										>Week 1</Badge
									>
								</div>
								<div class="flex items-center gap-2 bg-[#1A1A1A] p-2 rounded border border-gray-800">
									<span class="w-4 h-4 rounded border border-gray-600 flex items-center justify-center"
										><CheckIcon class="size-3 text-transparent" /></span
									>
									<span class="flex-1">Hands-on Projects &amp; Practice</span>
									<Badge class="text-[10px] bg-muted text-muted-foreground px-1.5 py-0.5 rounded border-border"
										>Week 2</Badge
									>
								</div>
								<div class="flex items-center gap-2 bg-[#1A1A1A] p-2 rounded border border-gray-800">
									<span class="w-4 h-4 rounded border border-gray-600 flex items-center justify-center"
										><CheckIcon class="size-3 text-transparent" /></span
									>
									<span class="flex-1">Mock Interviews &amp; Revision</span>
									<Badge class="text-[10px] bg-muted text-muted-foreground px-1.5 py-0.5 rounded border-border"
										>Week 3-4</Badge
									>
								</div>
							</div>
							<div class="mt-3 flex gap-2">
								<Button size="sm" class="px-3 py-1.5 rounded text-[10px]"
									>Apply Plan</Button
								>
								<Button
									variant="outline"
									size="sm"
									class="px-3 py-1.5 rounded text-[10px]"
									>Modify</Button
								>
							</div>
						</div>
					</div>
				</div>
			</Card.Root>
			<div
				class="absolute -right-10 top-1/2 bg-[#1A1A1A] border border-gray-800 p-3 rounded-lg shadow-xl animate-bounce"
				style="animation-duration: 3s;"
			>
				<div class="flex items-center gap-2">
					<CircleCheckIcon class="size-4 text-foreground" />
					<span class="text-xs text-white">Study Plan Optimized</span>
				</div>
			</div>
		</div>
	</div>
</section>
