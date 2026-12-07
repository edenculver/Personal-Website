<script lang="ts">
	import { afterNavigate } from "$app/navigation";
	import "../app.css";
	import BookOpen from "svelte-heros-v2/BookOpen.svelte";
	import { browser } from "$app/environment";
	import CalendarDays from "svelte-heros-v2/CalendarDays.svelte";
	import ChevronDoubleLeft from "svelte-heros-v2/ChevronDoubleLeft.svelte";
	import ChevronDoubleRight from "svelte-heros-v2/ChevronDoubleRight.svelte";
	import CircleStack from "svelte-heros-v2/CircleStack.svelte";
	import Cog8Tooth from "svelte-heros-v2/Cog8Tooth.svelte";
	import favicon from "$lib/assets/icons/favicon.svg";
	import Fire from "svelte-heros-v2/Fire.svelte";
	import Flag from "svelte-heros-v2/Flag.svelte";
	import Icon from "$lib/components/Icon.svelte";
	import MusicalNote from "svelte-heros-v2/MusicalNote.svelte";
	import NavDrawer from "$lib/components/NavDrawer.svelte";
	import NavItem from "$lib/components/NavItem.svelte";
	import { page } from "$app/state";
	import Share from "svelte-heros-v2/Share.svelte";
	import UserGroup from "svelte-heros-v2/UserGroup.svelte";

	let { children } = $props();

	const navPaneWidth = "w-40 lg:w-64";

	let bodyDiv: HTMLDivElement;

	// reset scroll position when switching pages
	afterNavigate(() => {
		if (bodyDiv) {
			bodyDiv.scrollTop = 0;
		}
	});

	// load state from sessionStorage (client-side only)
	let navPaneVisibleSaved = $state(
		browser ? window.sessionStorage.getItem("navPaneVisible") || "true" : "true",
	);
	let navPaneVisible = $derived(navPaneVisibleSaved === "true");

	function toggleNavPane() {
		navPaneVisible = !navPaneVisible;

		// save state to sessionStorage (client-side only)
		if (browser) {
			window.sessionStorage.setItem("navPaneVisible", navPaneVisible.toString());
		}
	}
</script>

<svelte:head>
	{#if page.data.title}
		<title>{page.data.title} | EdenCulver.net</title>
	{:else}
		<title>EdenCulver.net</title>
	{/if}
	{#if page.data.description}
		<meta name="description" content={page.data.description} />
	{/if}
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="h-dvh p-2 bg-eplighter dark:bg-epdarker text-epdarkest dark:text-eplightest flex gap-2">
	<div
		class="rounded-sm {navPaneVisible
			? navPaneWidth
			: 'w-0'} bg-eplightest dark:bg-epdarkest flex flex-col transition-all duration-100 ease-in-out overflow-hidden"
	>
		<div class={navPaneWidth}>
			<NavItem title="EdenCulver.net" href="/" bold={true}>
				<Icon classes="w-6" />
			</NavItem>

			<NavDrawer title="Tools">
				<NavItem title="IP Calculator" href="/tools/ip-calculator">
					<CircleStack variation="mini" />
				</NavItem>

				<NavItem
					title="Vintage Story Alloy Calc"
					shortTitle="VS Alloy Calc"
					href="/tools/vs-alloy-calculator"
				>
					<Fire variation="mini" />
				</NavItem>

				<NavItem
					title="Signal Flags Translator"
					shortTitle="Signal Flags"
					href="/tools/signal-flags"
				>
					<Flag variation="mini" />
				</NavItem>

				<NavItem title="Chord Builder" href="/tools/chord-builder">
					<MusicalNote variation="mini" />
				</NavItem>

				<NavItem
					title="Create Steam Engine Sim"
					shortTitle="Steam Engine"
					href="/tools/create-steam-engine"
				>
					<Cog8Tooth variation="mini" />
				</NavItem>
			</NavDrawer>

			<NavDrawer title="Reference">
				<NavItem
					title="LEGO Star Wars Battle Packs"
					shortTitle="Battle Packs"
					href="/reference/battle-packs"
				>
					<BookOpen variation="mini" />
				</NavItem>

				<NavItem
					title="UT/DR Leitmotifs"
					shortTitle="Leitmotifs"
					href="/reference/leitmotifs"
				>
					<Share variation="mini" />
				</NavItem>

				<NavItem title="Stardew Valley Fish" shortTitle="SV Fish" href="/reference/sv-fish">
					<CalendarDays variation="mini" />
				</NavItem>
			</NavDrawer>

			<NavDrawer title="Fun">
				<NavItem
					title="Which Villager Are You?"
					shortTitle="Villager Quiz"
					href="/fun/villager-quiz"
				>
					<UserGroup variation="mini" />
				</NavItem>
			</NavDrawer>
		</div>
	</div>

	<div bind:this={bodyDiv} class="min-h-0 flex flex-col gap-2 flex-1 overflow-y-auto">
		<header class="rounded-sm p-2 bg-eplightest dark:bg-epdarkest flex gap-3 items-center">
			<button
				class="rounded-sm p-2 hover:bg-eplight dark:hover:bg-epdark duration-100"
				onclick={toggleNavPane}
			>
				{#if navPaneVisible}
					<ChevronDoubleLeft />
				{:else}
					<ChevronDoubleRight />
				{/if}
			</button>
			<Icon classes="w-10" />
			<h1 class="text-lg lg:text-xl font-bold">{page.data.title ?? "EdenCulver.net"}</h1>
		</header>

		<div class="rounded-sm bg-eplightest dark:bg-epdarkest flex flex-col flex-1">
			{@render children()}
		</div>

		<footer
			class="rounded-sm p-1 bg-eplighest dark:bg-epdarkest text-center lg:text-right text-[11px] lg:text-xs text-epdarker dark:text-eplighter italic"
		>
			This website does not collect, track, or store any of your data.
		</footer>
	</div>
</div>
