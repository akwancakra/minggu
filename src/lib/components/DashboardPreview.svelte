<script lang="ts">
	import BellIcon from "@lucide/svelte/icons/bell";
	import BookOpenIcon from "@lucide/svelte/icons/book-open";
	import CalendarDaysIcon from "@lucide/svelte/icons/calendar-days";
	import CalendarClockIcon from "@lucide/svelte/icons/calendar-clock";
	import CheckIcon from "@lucide/svelte/icons/check";
	import CircleIcon from "@lucide/svelte/icons/circle";
	import DownloadIcon from "@lucide/svelte/icons/download";
	import FileTextIcon from "@lucide/svelte/icons/file-text";
	import FlameIcon from "@lucide/svelte/icons/flame";
	import GraduationCapIcon from "@lucide/svelte/icons/graduation-cap";
	import LayoutDashboardIcon from "@lucide/svelte/icons/layout-dashboard";
	import LogOutIcon from "@lucide/svelte/icons/log-out";
	import MessageCircleIcon from "@lucide/svelte/icons/message-circle";
	import SearchIcon from "@lucide/svelte/icons/search";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import TrophyIcon from "@lucide/svelte/icons/trophy";
	import VideoIcon from "@lucide/svelte/icons/video";

	const navItems = [
		{ icon: LayoutDashboardIcon, label: "Dashboard", active: true },
		{ icon: BookOpenIcon, label: "My Courses" },
		{ icon: FileTextIcon, label: "Assignments" },
		{ icon: GraduationCapIcon, label: "Grades" },
		{ icon: CalendarDaysIcon, label: "Calendar" },
		{ icon: FlameIcon, label: "Progress" }
	];

	const stats = [
		{ label: "Total Courses", value: "6", note: "+1 this week", tone: "text-blue-400 bg-blue-500/10" },
		{ label: "Completed Tasks", value: "12", note: "85% rate", tone: "text-emerald-400 bg-emerald-500/10" },
		{ label: "Upcoming Deadlines", value: "3", note: "Action needed", tone: "text-primary bg-primary/10" },
		{ label: "Current GPA", value: "3.8", note: "Top 5%", tone: "text-violet-400 bg-violet-500/10" }
	];

	const courses = [
		{ title: "Advanced React", instructor: "Sarah Drasner", progress: 72, deadline: "Oct 24" },
		{ title: "UI/UX Design", instructor: "Gary Simon", progress: 45, deadline: "Oct 28" },
		{ title: "Data Structures", instructor: "Michael Jordan", progress: 88, deadline: "Nov 02" },
		{ title: "Database Systems", instructor: "Maria Garcia", progress: 12, deadline: "Nov 15" }
	];

	const hours = [
		{ day: "MON", value: 40, label: "4h" },
		{ day: "TUE", value: 65, label: "6.5h" },
		{ day: "WED", value: 80, label: "8h" },
		{ day: "THU", value: 95, label: "9.5h", active: true },
		{ day: "FRI", value: 55, label: "5.5h" },
		{ day: "SAT", value: 30, label: "3h" },
		{ day: "SUN", value: 15, label: "1.5h" }
	];

	const assignments = [
		{ name: "Design System Project", course: "UI/UX Design", due: "Oct 24, 2023", status: "In Progress" },
		{ name: "Custom Hook Workshop", course: "Advanced React", due: "Oct 26, 2023", status: "Pending" },
		{ name: "Red-Black Trees Quiz", course: "Data Structures", due: "Oct 28, 2023", status: "In Progress" },
		{ name: "SQL Optimization Lab", course: "Database Systems", due: "Nov 01, 2023", status: "Submitted" }
	];

	const activities = [
		{
			title: "Submitted Assignment",
			detail: "SQL Optimization Lab",
			time: "2 hours ago",
			icon: CheckIcon,
			tone: "bg-emerald-500"
		},
		{
			title: "Joined Live Class",
			detail: "Advanced React Design Patterns",
			time: "4 hours ago",
			icon: VideoIcon,
			tone: "bg-blue-500"
		},
		{
			title: "New Badge Earned",
			detail: "Database Master - Level 1",
			time: "Yesterday",
			icon: TrophyIcon,
			tone: "bg-violet-500"
		},
		{
			title: "Commented on Forum",
			detail: "Help with Red-Black Trees",
			time: "2 days ago",
			icon: MessageCircleIcon,
			tone: "bg-zinc-600"
		},
		{
			title: "Downloaded Resource",
			detail: "UI/UX Checklist PDF",
			time: "3 days ago",
			icon: DownloadIcon,
			tone: "bg-primary"
		}
	];
</script>

<div class="h-full w-full overflow-hidden rounded-2xl bg-zinc-950 text-white">
	<div class="flex h-full flex-col">
		<div class="flex h-10 items-center justify-between border-b border-zinc-800 bg-zinc-900/90 px-4">
			<div class="flex items-center gap-1.5">
				<span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]"></span>
				<span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]"></span>
				<span class="h-2.5 w-2.5 rounded-full bg-[#28c840]"></span>
			</div>
			<div class="rounded-md border border-zinc-700 bg-zinc-800/80 px-3 py-1 text-[10px] text-zinc-300">
				minggu.app/dashboard-preview
			</div>
			<div class="w-12"></div>
		</div>

		<div class="flex min-h-0 flex-1">
		<aside class="hidden w-52 flex-shrink-0 border-r border-zinc-800 bg-zinc-950 p-3 lg:flex lg:flex-col lg:justify-between">
			<div class="space-y-6">
				<div class="mb-6 flex items-center gap-2.5 px-2">
					<div class="rounded-lg bg-primary p-1.5">
						<GraduationCapIcon class="size-4 text-white" />
					</div>
					<h3 class="text-base font-bold tracking-tight">Minggu</h3>
				</div>

				<nav class="space-y-1">
					{#each navItems as item}
						<a
							href="/"
							class={`flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
								item.active
									? "bg-primary text-white"
									: "text-zinc-400 hover:bg-zinc-900 hover:text-white"
							}`}
						>
							<item.icon class="size-3.5" />
							{item.label}
						</a>
					{/each}
				</nav>
			</div>

			<div class="space-y-1">
				<a href="/" class="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-white">
					<SettingsIcon class="size-3.5" />
					Settings
				</a>
				<div class="mt-3 border-t border-zinc-800 pt-3">
					<button class="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs text-red-500 transition-colors hover:bg-red-500/10">
						<LogOutIcon class="size-3.5" />
						Logout
					</button>
				</div>
			</div>
		</aside>

		<div class="flex min-w-0 flex-1 flex-col">
			<header class="flex h-12 items-center justify-between border-b border-zinc-800 bg-zinc-950/80 px-3 backdrop-blur sm:px-4">
				<div class="relative w-full max-w-xl">
					<SearchIcon class="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-zinc-400" />
					<input
						type="text"
						placeholder="Search for courses, notes, assignments..."
						class="w-full rounded-lg border border-zinc-800 bg-zinc-900 py-1.5 pr-3 pl-8 text-xs text-zinc-100 outline-none transition-colors focus:border-zinc-600"
					/>
				</div>
				<div class="ml-3 flex items-center gap-3">
					<button class="relative text-zinc-400 transition-colors hover:text-white">
						<BellIcon class="size-3.5" />
						<span class="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-primary"></span>
					</button>
					<div class="hidden items-center gap-2.5 border-l border-zinc-800 pl-3 sm:flex">
						<div class="text-right">
							<p class="text-xs font-semibold">Alex Johnson</p>
							<p class="text-[10px] text-zinc-400">Computer Science</p>
						</div>
						<div class="h-7 w-7 overflow-hidden rounded-full border border-zinc-700">
							<img src="https://i.pravatar.cc/100?u=alex.johnson@edupulse.test" alt="Alex avatar" class="h-full w-full object-cover" />
						</div>
					</div>
				</div>
			</header>

			<div class="no-scrollbar flex-1 space-y-4 overflow-y-auto bg-zinc-950 p-3 sm:p-4">
				<div class="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
					<div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
						<div class="space-y-2">
							<h2 class="text-2xl font-black tracking-tight">Welcome back, Alex! 👋</h2>
							<p class="max-w-lg text-xs italic text-zinc-400">
								"The beautiful thing about learning is that no one can take it away from you." — B.B.
								King
							</p>
						</div>
						<button class="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-primary/90">
							Resume Last Lesson
						</button>
					</div>
				</div>

				<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
					{#each stats as stat}
						<div class="rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition-colors hover:border-zinc-700">
							<div class="mb-3 flex items-start justify-between">
								<div class={`rounded-md p-1.5 ${stat.tone}`}>
									<CircleIcon class="size-2.5 fill-current stroke-none" />
								</div>
								<span class="text-[10px] text-zinc-400">{stat.note}</span>
							</div>
							<p class="text-xs text-zinc-400">{stat.label}</p>
							<h3 class="mt-1 text-2xl font-bold">{stat.value}</h3>
						</div>
					{/each}
				</div>

				<div class="grid grid-cols-1 gap-4 xl:grid-cols-3">
					<div class="space-y-3 xl:col-span-2">
						<div class="flex items-center justify-between">
							<h3 class="text-xl font-bold">Learning Progress</h3>
							<a href="/" class="text-xs font-medium text-primary hover:underline">View All Courses</a>
						</div>
						<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
							{#each courses as course}
								<div class="rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition-colors hover:border-zinc-700">
									<div class="mb-3 flex items-center justify-between gap-2">
										<h4 class="text-sm font-bold">{course.title}</h4>
										<span class="rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-black uppercase text-primary">
											In Progress
										</span>
									</div>
									<p class="mb-3 text-[11px] text-zinc-400">Instructor: {course.instructor}</p>
									<div class="space-y-1.5">
										<div class="flex justify-between text-[11px]">
											<span class="text-zinc-400">Course Progress</span>
											<span>{course.progress}%</span>
										</div>
										<div class="h-2 overflow-hidden rounded-full bg-zinc-800">
											<div
												class="h-full rounded-full bg-primary"
												style={`width:${course.progress}%`}
											></div>
										</div>
									</div>
									<div class="mt-3 border-t border-zinc-800 pt-3 text-[11px] text-zinc-400">
										<span class="inline-flex items-center gap-1.5">
											<CalendarClockIcon class="size-3" />
											Deadline: {course.deadline}
										</span>
									</div>
								</div>
							{/each}
						</div>
					</div>

					<div class="space-y-3">
						<h3 class="text-xl font-bold">Study Hours</h3>
						<div class="flex h-[280px] flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900 p-4">
							<div class="flex h-40 items-end justify-between gap-2">
								{#each hours as hour}
									<div class="group flex h-full flex-1 flex-col items-center justify-end gap-1.5">
										<div
											class={`relative w-full cursor-pointer rounded-t-md transition-colors ${
												hour.active ? "bg-primary" : "bg-primary/25 hover:bg-primary/45"
											}`}
											style={`height:${hour.value}%`}
										>
											<span class="absolute -top-6 left-1/2 -translate-x-1/2 rounded bg-white px-1 py-0.5 text-[9px] font-bold text-zinc-950 opacity-0 transition-opacity group-hover:opacity-100">
												{hour.label}
											</span>
										</div>
										<span class={`text-[9px] font-bold ${hour.active ? "text-white" : "text-zinc-400"}`}>
											{hour.day}
										</span>
									</div>
								{/each}
							</div>
							<div class="border-t border-zinc-800 pt-4">
								<p class="text-xs text-zinc-400">Average weekly study time</p>
								<p class="text-base font-bold">
									5.6 hours <span class="text-[10px] font-normal text-emerald-400">+12% vs last week</span>
								</p>
							</div>
						</div>
					</div>
				</div>

				<div class="grid grid-cols-1 gap-4 xl:grid-cols-3">
					<div class="space-y-3 xl:col-span-2">
						<h3 class="text-xl font-bold">Upcoming Assignments</h3>
						<div class="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-900">
							<table class="w-full min-w-[500px] text-left">
								<thead class="border-b border-zinc-800 bg-zinc-950">
									<tr>
										<th class="px-4 py-3 text-[10px] font-black uppercase tracking-wider text-zinc-400">Assignment</th>
										<th class="px-4 py-3 text-[10px] font-black uppercase tracking-wider text-zinc-400">Course</th>
										<th class="px-4 py-3 text-[10px] font-black uppercase tracking-wider text-zinc-400">Due Date</th>
										<th class="px-4 py-3 text-[10px] font-black uppercase tracking-wider text-zinc-400">Status</th>
									</tr>
								</thead>
								<tbody class="divide-y divide-zinc-800">
									{#each assignments as assignment}
										<tr class="transition-colors hover:bg-zinc-950/50">
											<td class="px-4 py-3 text-xs font-medium">{assignment.name}</td>
											<td class="px-4 py-3 text-xs text-zinc-400">{assignment.course}</td>
											<td class="px-4 py-3 text-xs text-zinc-400">{assignment.due}</td>
											<td class="px-4 py-3">
												<span
													class={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase ${
														assignment.status === "Submitted"
															? "bg-emerald-500/20 text-emerald-400"
															: assignment.status === "Pending"
																? "bg-zinc-800 text-zinc-300"
																: "bg-primary/20 text-primary"
													}`}
												>
													{assignment.status}
												</span>
											</td>
										</tr>
									{/each}
								</tbody>
							</table>
						</div>
					</div>

					<div class="space-y-3">
						<h3 class="text-xl font-bold">Recent Activity</h3>
						<div class="relative rounded-xl border border-zinc-800 bg-zinc-900 p-4">
							<div class="relative space-y-4">
								<div class="absolute top-2 bottom-2 left-[7px] w-px bg-zinc-800"></div>
								{#each activities as activity}
									<div class="group relative pl-7">
										<div class={`absolute left-0 top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full ${activity.tone}`}>
											<activity.icon class="size-2 text-white" />
										</div>
										<p class="text-xs font-bold transition-colors group-hover:text-primary">{activity.title}</p>
										<p class="text-[11px] text-zinc-400">{activity.detail}</p>
										<p class="mt-0.5 text-[9px] font-bold uppercase text-zinc-500">{activity.time}</p>
									</div>
								{/each}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
	</div>
</div>
