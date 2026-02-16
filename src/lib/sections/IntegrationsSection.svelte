<script lang="ts">
	import { revealOnView } from "$lib/actions/reveal-on-view";
	import ArrowRightIcon from "@lucide/svelte/icons/arrow-right";
	import { Button } from "$lib/components/ui/button/index.js";

	const integrations = [
		{ name: "Slack", icon: "/images/icons/slack.svg" },
		{ name: "Jira", icon: "/images/icons/jira.svg" },
		{ name: "Drive", icon: "/images/icons/drive.svg" },
		{ name: "Figma", icon: "/images/icons/figma.svg" },
		{ name: "Notion", icon: "/images/icons/notion.svg" }
	];
</script>

<section class="relative z-10 bg-[#0F0F0F] px-6 py-24">
	<div class="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>
	<div class="mx-auto max-w-7xl text-center">
		<div class="reveal-on-view" use:revealOnView>
			<h2 class="mb-4 text-3xl font-bold text-white">Connect Your Learning Tools</h2>
			<p class="mx-auto mb-16 max-w-2xl text-gray-500">
				Sync LMS, docs, and collaboration apps in one flow so students and mentors never lose
				context.
			</p>
		</div>

		<div
			class="reveal-on-view grid grid-cols-2 items-center justify-items-center gap-8 md:grid-cols-5 md:gap-12"
			use:revealOnView={{ delayMs: 80 }}
		>
			{#each integrations as integration}
				<div class="group flex flex-col items-center gap-3 opacity-80">
					<div
						class="flex h-16 w-16 items-center justify-center rounded-full border border-gray-800 bg-[#1A1A1A] transition-all duration-300 group-hover:border-gray-600 group-hover:bg-[#222]"
					>
						<img
							src={integration.icon}
							alt={`${integration.name} icon`}
							class="h-7 w-7 object-contain transition-transform duration-300 group-hover:scale-110"
							loading="lazy"
						/>
					</div>
					<span class="text-sm text-gray-500 transition-colors group-hover:text-gray-300"
						>{integration.name}</span
					>
				</div>
			{/each}
		</div>

		<div class="mt-12 reveal-on-view" use:revealOnView={{ delayMs: 160 }}>
			<Button href="/" variant="link" class="group flex h-auto items-center justify-center gap-1 p-0 text-sm">
				View all integrations
				<ArrowRightIcon class="size-4 transform transition-transform group-hover:translate-x-1" />
			</Button>
		</div>
	</div>
</section>
