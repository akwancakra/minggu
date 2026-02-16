<script lang="ts">
	import '../app.css';

	let { children } = $props();

	function preventImageDrag(event: DragEvent) {
		if ((event.target as HTMLElement | null)?.tagName === 'IMG') {
			event.preventDefault();
		}
	}
</script>

<svelte:head>
	<title>Minggu | AI Learning Platform</title>
	<meta
		name="description"
		content="AI-powered learning platform with personalized study paths, mentor support, and progress tracking."
	/>
</svelte:head>

<svelte:window ondragstart={preventImageDrag} />

{@render children?.()}
