<script lang="ts">
	import { onMount } from "svelte";
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import LanguagesIcon from "@lucide/svelte/icons/languages";
	import MenuIcon from "@lucide/svelte/icons/menu";
	import { Button } from "$lib/components/ui/button/index.js";
	import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
	import * as NavigationMenu from "$lib/components/ui/navigation-menu/index.js";

	const SCROLL_DELTA_THRESHOLD = 4;
	const NAV_TOP_GAP = 2;

	let lastScrollY = 0;
	let isVisible = true;
	let isAtTop = true;
	let promoBarHeight = 0;
	let navbarTop = NAV_TOP_GAP;
	let isMobileMenuOpen = false;
	let promoResizeObserver: ResizeObserver | undefined;
	let mediaQuery: MediaQueryList | undefined;

	function updateNavbarTop(currentY: number) {
		navbarTop = Math.max(promoBarHeight - currentY + NAV_TOP_GAP, NAV_TOP_GAP);
	}

	function measurePromoBar() {
		const promoBar = document.querySelector<HTMLElement>("[data-promo-bar]");
		promoBarHeight = promoBar?.offsetHeight ?? 0;
		return promoBar;
	}

	function handleScroll() {
		const currentY = window.scrollY;
		updateNavbarTop(currentY);

		if (currentY <= 0) {
			isAtTop = true;
			isVisible = true;
			lastScrollY = 0;
			return;
		}

		isAtTop = false;

		const delta = currentY - lastScrollY;
		if (Math.abs(delta) < SCROLL_DELTA_THRESHOLD) return;

		isVisible = delta < 0;
		lastScrollY = currentY;
	}

	onMount(() => {
		const promoBar = measurePromoBar();
		const currentY = window.scrollY;
		lastScrollY = Math.max(currentY, 0);
		isAtTop = currentY <= 0;
		isVisible = true;
		updateNavbarTop(currentY);

		const handleResize = () => {
			measurePromoBar();
			updateNavbarTop(window.scrollY);
		};
		const handleDesktopMatch = (event: MediaQueryListEvent) => {
			if (event.matches) isMobileMenuOpen = false;
		};

		window.addEventListener("resize", handleResize);
		mediaQuery = window.matchMedia("(min-width: 1024px)");
		mediaQuery.addEventListener("change", handleDesktopMatch);

		if (promoBar && typeof ResizeObserver !== "undefined") {
			promoResizeObserver = new ResizeObserver(() => {
				measurePromoBar();
				updateNavbarTop(window.scrollY);
			});
			promoResizeObserver.observe(promoBar);
		}

		return () => {
			window.removeEventListener("resize", handleResize);
			mediaQuery?.removeEventListener("change", handleDesktopMatch);
			promoResizeObserver?.disconnect();
		};
	});
</script>

<svelte:window onscroll={handleScroll} />

<nav
	class={`fixed inset-x-0 z-30 transform transition-transform duration-300 will-change-transform ${
		isVisible ? "translate-y-0" : "-translate-y-full"
	}`}
	style={`top: ${navbarTop}px;`}
>
	<div class="mx-auto mt-2 max-w-7xl px-4 sm:px-6">
		<div
			class={`rounded-2xl px-3 py-3 transition-[background-color,border-color,backdrop-filter,box-shadow] duration-300 sm:px-6 ${
				isAtTop
					? "border border-transparent bg-transparent backdrop-blur-0"
					: "border border-border/50 bg-background/65 shadow-sm backdrop-blur-md dark:bg-background/55"
			}`}
		>
			<div class="flex items-center justify-between">
				<div class="flex items-center">
					<a href="/" class="text-xl font-bold tracking-tight text-black dark:text-white">Minggu</a>
				</div>

				<div class="hidden items-center text-sm font-medium text-gray-600 dark:text-gray-400 lg:flex">
					<NavigationMenu.Root viewport={false}>
						<NavigationMenu.List class="gap-1">
							<NavigationMenu.Item>
								<NavigationMenu.Trigger class="bg-transparent text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white">
									Programs
								</NavigationMenu.Trigger>
								<NavigationMenu.Content class="min-w-52 rounded-md border border-border bg-background p-1">
									<NavigationMenu.Link href="/" class="text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white">
										Course Library
									</NavigationMenu.Link>
									<NavigationMenu.Link href="/" class="text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white">
										Mentor Sessions
									</NavigationMenu.Link>
									<NavigationMenu.Link href="/" class="text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white">
										Certification Tracks
									</NavigationMenu.Link>
								</NavigationMenu.Content>
							</NavigationMenu.Item>
							<NavigationMenu.Item>
								<NavigationMenu.Trigger class="bg-transparent text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white">
									For Schools
								</NavigationMenu.Trigger>
								<NavigationMenu.Content class="min-w-52 rounded-md border border-border bg-background p-1">
									<NavigationMenu.Link href="/" class="text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white">
										Universities
									</NavigationMenu.Link>
									<NavigationMenu.Link href="/" class="text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white">
										Bootcamps
									</NavigationMenu.Link>
									<NavigationMenu.Link href="/" class="text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white">
										Training Teams
									</NavigationMenu.Link>
								</NavigationMenu.Content>
							</NavigationMenu.Item>
							<NavigationMenu.Item>
								<NavigationMenu.Link href="/" class="px-3 py-2 text-sm text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white">
									Curriculum
								</NavigationMenu.Link>
							</NavigationMenu.Item>
							<NavigationMenu.Item>
								<NavigationMenu.Link href="/" class="px-3 py-2 text-sm text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white">
									Pricing
								</NavigationMenu.Link>
							</NavigationMenu.Item>
							<NavigationMenu.Item>
								<NavigationMenu.Link href="/" class="px-3 py-2 text-sm text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white">
									Resources
								</NavigationMenu.Link>
							</NavigationMenu.Item>
						</NavigationMenu.List>
					</NavigationMenu.Root>
				</div>

				<div class="flex items-center space-x-3 text-sm">
					<DropdownMenu.Root>
						<DropdownMenu.Trigger
							class="hidden cursor-pointer items-center gap-1 rounded px-2 py-1 text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white lg:flex"
						>
							<LanguagesIcon class="size-4" />
							<span>Eng</span>
							<ChevronDownIcon class="size-4" />
						</DropdownMenu.Trigger>
						<DropdownMenu.Content class="border border-border bg-background">
							<DropdownMenu.Item>English</DropdownMenu.Item>
							<DropdownMenu.Item>Bahasa Indonesia</DropdownMenu.Item>
						</DropdownMenu.Content>
					</DropdownMenu.Root>

					<Button href="/" variant="ghost" class="hidden text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white lg:inline-flex">
						Contact
					</Button>
					<Button href="/" class="rounded-full px-5">Student Login</Button>

					<button
						type="button"
						class="inline-flex items-center justify-center rounded-md p-2 text-gray-700 transition-colors hover:bg-black/5 dark:text-gray-200 dark:hover:bg-white/10 lg:hidden"
						aria-expanded={isMobileMenuOpen}
						aria-label="Toggle navigation menu"
						onclick={() => (isMobileMenuOpen = !isMobileMenuOpen)}
					>
						<MenuIcon class={`size-5 transition-transform duration-200 ${isMobileMenuOpen ? "rotate-90" : ""}`} />
					</button>
				</div>
			</div>

			<div
				class={`overflow-hidden transition-[max-height,opacity,transform,margin] duration-300 ease-out lg:hidden ${
					isMobileMenuOpen ? "mt-3 max-h-96 opacity-100 translate-y-0" : "mt-0 max-h-0 opacity-0 -translate-y-2"
				}`}
			>
				<div class="rounded-xl border border-border/50 bg-background/85 p-2 backdrop-blur-sm dark:bg-background/75">
					<Button href="/" variant="ghost" class="w-full justify-start" onclick={() => (isMobileMenuOpen = false)}>Programs</Button>
					<Button href="/" variant="ghost" class="w-full justify-start" onclick={() => (isMobileMenuOpen = false)}>For Schools</Button>
					<Button href="/" variant="ghost" class="w-full justify-start" onclick={() => (isMobileMenuOpen = false)}>Curriculum</Button>
					<Button href="/" variant="ghost" class="w-full justify-start" onclick={() => (isMobileMenuOpen = false)}>Pricing</Button>
					<Button href="/" variant="ghost" class="w-full justify-start" onclick={() => (isMobileMenuOpen = false)}>Resources</Button>
					<Button href="/" variant="ghost" class="w-full justify-start" onclick={() => (isMobileMenuOpen = false)}>Contact</Button>
				</div>
			</div>
		</div>
	</div>
</nav>
