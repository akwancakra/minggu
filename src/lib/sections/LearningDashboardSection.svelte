<script lang="ts">
	import { onMount } from "svelte";
	import DashboardPreview from "$lib/components/DashboardPreview.svelte";
	import * as AspectRatio from "$lib/components/ui/aspect-ratio/index.js";
	import * as Card from "$lib/components/ui/card/index.js";

	let sectionEl: HTMLElement | null = null;
	let motionProgress = 0;
	let isReducedMotion = false;
	let isDesktop = true;

	const clamp = (value: number, min: number, max: number) =>
		Math.min(max, Math.max(min, value));

	const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

	function updateProgress() {
		if (!sectionEl) return;
		if (isReducedMotion) {
			motionProgress = 1;
			return;
		}

		const rect = sectionEl.getBoundingClientRect();
		const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

		const startOffset = viewportHeight * 0.8;
		const endOffset = viewportHeight * 0.2;
		const rawProgress = (startOffset - rect.top) / (startOffset - endOffset);

		motionProgress = clamp(rawProgress, 0, 1.65);
	}

	$: eased = easeOutCubic(motionProgress);

	$: rotateXDeg = isDesktop ? (1 - eased) * 50 : 0;
	$: translateYPx = isDesktop ? (1 - eased) * 36 : (1 - eased) * 18;
	$: scaleValue = isDesktop ? 0.985 + eased * 0.015 : 0.99 + eased * 0.01;
	$: opacityValue = isDesktop ? 0.9 + eased * 0.1 : 0.94 + eased * 0.06;

	$: dashboardTransformStyle = isReducedMotion
		? "transform: none; opacity: 1; transform-origin: center top;"
		: `transform: translate3d(0, ${translateYPx}px, 0) rotateX(${rotateXDeg}deg) scale(${scaleValue}); opacity: ${opacityValue}; transform-origin: center top;`;

	onMount(() => {
		const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
		const desktopQuery = window.matchMedia("(min-width: 1024px)");
		let rafId: number | null = null;

		const scheduleUpdate = () => {
			if (rafId !== null) return;
			rafId = window.requestAnimationFrame(() => {
				updateProgress();
				rafId = null;
			});
		};

		const handleResize = () => {
			isDesktop = desktopQuery.matches;
			scheduleUpdate();
		};

		const handleReducedMotionChange = () => {
			isReducedMotion = reducedMotionQuery.matches;
			if (isReducedMotion) {
				motionProgress = 1;
				return;
			}
			scheduleUpdate();
		};

		isReducedMotion = reducedMotionQuery.matches;
		isDesktop = desktopQuery.matches;
		updateProgress();

		window.addEventListener("scroll", scheduleUpdate, { passive: true });
		window.addEventListener("resize", handleResize);
		reducedMotionQuery.addEventListener("change", handleReducedMotionChange);
		desktopQuery.addEventListener("change", handleResize);

		return () => {
			if (rafId !== null) window.cancelAnimationFrame(rafId);
			window.removeEventListener("scroll", scheduleUpdate);
			window.removeEventListener("resize", handleResize);
			reducedMotionQuery.removeEventListener("change", handleReducedMotionChange);
			desktopQuery.removeEventListener("change", handleResize);
		};
	});
</script>

<section bind:this={sectionEl} class="relative z-10 mx-auto mb-24 max-w-6xl px-4">
	<div class="relative" style="perspective: 1400px;">
		<div class="will-change-transform" style={dashboardTransformStyle}>
			<Card.Root
				class="relative overflow-hidden rounded-2xl border-gray-800 bg-[#0F0F0F] p-0 shadow-2xl ring-1 ring-white/10"
			>
				<AspectRatio.Root ratio={16 / 10}>
					<DashboardPreview />
				</AspectRatio.Root>
			</Card.Root>
		</div>
	</div>
</section>

