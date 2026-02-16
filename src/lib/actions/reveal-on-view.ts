export type RevealOptions = {
	threshold?: number;
	rootMargin?: string;
	once?: boolean;
	delayMs?: number;
};

const DEFAULT_OPTIONS: Required<Omit<RevealOptions, "delayMs">> = {
	threshold: 0.08,
	rootMargin: "0px 0px -8% 0px",
	once: true
};

function reveal(node: HTMLElement, delayMs = 0) {
	if (node.classList.contains("is-revealed")) return;
	node.style.setProperty("--reveal-delay", `${delayMs}ms`);
	node.classList.add("is-revealed");
}

export function revealOnView(node: HTMLElement, options: RevealOptions = {}) {
	node.classList.add("reveal-on-view");

	let observer: IntersectionObserver | undefined;
	let currentOptions = options;

	const setup = () => {
		if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
			reveal(node, currentOptions.delayMs ?? 0);
			return;
		}

		observer?.disconnect();

		const threshold = currentOptions.threshold ?? DEFAULT_OPTIONS.threshold;
		const rootMargin = currentOptions.rootMargin ?? DEFAULT_OPTIONS.rootMargin;
		const once = currentOptions.once ?? DEFAULT_OPTIONS.once;

		observer = new IntersectionObserver(
			(entries) => {
				const entry = entries[0];
				if (!entry?.isIntersecting) return;

				requestAnimationFrame(() => {
					reveal(node, currentOptions.delayMs ?? 0);
				});
				if (once) observer?.unobserve(node);
			},
			{ threshold, rootMargin }
		);

		observer.observe(node);
	};

	setup();

	return {
		update(nextOptions: RevealOptions = {}) {
			currentOptions = nextOptions;
			setup();
		},
		destroy() {
			observer?.disconnect();
		}
	};
}
