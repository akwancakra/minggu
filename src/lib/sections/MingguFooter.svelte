<script lang="ts">
	import { revealOnView } from "$lib/actions/reveal-on-view";

	const currentYear = new Date().getFullYear();
</script>

<footer class="border-t border-gray-200 bg-gray-100 px-6 pt-16 pb-8 dark:border-gray-800 dark:bg-[#0A0A0A]">
	<div
		class="mx-auto mb-12 grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-5 reveal-on-view"
		use:revealOnView={{ threshold: 0.02, rootMargin: "0px 0px 0px 0px" }}
	>
		<div class="col-span-2 md:col-span-1">
			<a class="mb-4 block text-xl font-bold tracking-tight text-black dark:text-white" href="/">Minggu</a>
			<p class="text-xs text-gray-500 dark:text-gray-400">Learn smarter, ship skills faster.</p>
		</div>
		<div>
			<h4 class="mb-4 font-semibold text-gray-900 dark:text-white">Platform</h4>
			<ul class="space-y-2 text-sm text-gray-500 dark:text-gray-400">
				<li><a class="hover:text-gray-900 dark:hover:text-white" href="/">Courses</a></li>
				<li><a class="hover:text-gray-900 dark:hover:text-white" href="/">Mentors</a></li>
				<li><a class="hover:text-gray-900 dark:hover:text-white" href="/">Certificates</a></li>
				<li><a class="hover:text-gray-900 dark:hover:text-white" href="/">Pricing</a></li>
			</ul>
		</div>
		<div>
			<h4 class="mb-4 font-semibold text-gray-900 dark:text-white">Resources</h4>
			<ul class="space-y-2 text-sm text-gray-500 dark:text-gray-400">
				<li><a class="hover:text-gray-900 dark:hover:text-white" href="/">Help Center</a></li>
				<li><a class="hover:text-gray-900 dark:hover:text-white" href="/">API Docs</a></li>
				<li><a class="hover:text-gray-900 dark:hover:text-white" href="/">Community</a></li>
				<li><a class="hover:text-gray-900 dark:hover:text-white" href="/">Status</a></li>
			</ul>
		</div>
		<div>
			<h4 class="mb-4 font-semibold text-gray-900 dark:text-white">Company</h4>
			<ul class="space-y-2 text-sm text-gray-500 dark:text-gray-400">
				<li><a class="hover:text-gray-900 dark:hover:text-white" href="/">About Us</a></li>
				<li><a class="hover:text-gray-900 dark:hover:text-white" href="/">Careers</a></li>
				<li><a class="hover:text-gray-900 dark:hover:text-white" href="/">Blog</a></li>
				<li><a class="hover:text-gray-900 dark:hover:text-white" href="/">Contact</a></li>
			</ul>
		</div>
		<div>
			<h4 class="mb-4 font-semibold text-gray-900 dark:text-white">Legal</h4>
			<ul class="space-y-2 text-sm text-gray-500 dark:text-gray-400">
				<li><a class="hover:text-gray-900 dark:hover:text-white" href="/">Privacy</a></li>
				<li><a class="hover:text-gray-900 dark:hover:text-white" href="/">Terms</a></li>
				<li><a class="hover:text-gray-900 dark:hover:text-white" href="/">Security</a></li>
			</ul>
		</div>
	</div>

	<div
		class="mx-auto max-w-7xl border-t border-gray-200 pt-8 text-center text-xs text-gray-500 dark:border-gray-800 dark:text-gray-600 reveal-on-view"
		use:revealOnView={{ delayMs: 80, threshold: 0.02, rootMargin: "0px 0px 0px 0px" }}
	>
		© {currentYear} Minggu Inc. All rights reserved.
		<div class="mt-2">
			Crafted by Akwan Cakra Tajimalela ·
			<a href="https://github.com/akwancakra" class="underline hover:text-gray-700 dark:hover:text-gray-400">GitHub</a>
			·
			<a href="https://www.linkedin.com/in/akwan-cakra-tajimalela/" class="underline hover:text-gray-700 dark:hover:text-gray-400">LinkedIn</a>
			·
			<a href="mailto:wanprojects20@gmail.com" class="underline hover:text-gray-700 dark:hover:text-gray-400">Email</a>
		</div>
	</div>
</footer>
