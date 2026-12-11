<script lang="ts">
	import "../app.css";
	import { browser } from "$app/environment";
	import ChevronDoubleLeft from "svelte-heros-v2/ChevronDoubleLeft.svelte";
	import ChevronDoubleRight from "svelte-heros-v2/ChevronDoubleRight.svelte";
	import favicon from "$lib/assets/icons/favicon.svg";
	import Icon from "$lib/components/Icon.svelte";
	import { page } from "$app/state";
	import Nav from "$lib/components/Nav.svelte";
	import Button from "$lib/components/Button.svelte";

	let { children } = $props();

	// load state from sessionStorage (client-side only)
	let navExpandedSaved = $state(
		browser ? window.sessionStorage.getItem("navExpanded") || "true" : "true",
	);
	let navExpanded = $derived(navExpandedSaved === "true");

	function toggleNav() {
		navExpanded = !navExpanded;

		// save state to sessionStorage (client-side only)
		if (browser) {
			window.sessionStorage.setItem("navExpanded", navExpanded.toString());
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

<div class="h-dvh bg-white dark:bg-black text-black dark:text-white flex">
	<Nav expanded={navExpanded} />

	<div class="min-h-0 flex flex-col flex-1">
		<header class="p-2 bg-primary text-black flex gap-3 items-center">
			<Button onclick={toggleNav} size="p-2">
				{#if navExpanded}
					<ChevronDoubleLeft />
				{:else}
					<ChevronDoubleRight />
				{/if}
			</Button>
			<Icon classes="w-10" />
			<h1 class="text-lg lg:text-xl font-bold">{page.data.title ?? "EdenCulver.net"}</h1>
		</header>

		<div class="flex-1 flex flex-col overflow-y-auto">
			{@render children()}

			<footer
				class="mx-3 mb-3 text-[11px] lg:text-xs text-darkgray dark:text-lightgray flex gap-1 justify-center"
			>
				<p>This website does not collect, track, or store any of your data.</p>
				<a
					class="hover:underline"
					href="https://github.com/edenculver/Personal-Website/blob/main/LICENSE"
				>
					Copyright © 2026 Eden Culver.
				</a>
			</footer>
		</div>
	</div>
</div>
