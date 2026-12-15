<script lang="ts">
	import "../app.css";
	import { browser } from "$app/env";
	import ChevronDoubleLeft from "svelte-heros-v2/ChevronDoubleLeft.svelte";
	import ChevronDoubleRight from "svelte-heros-v2/ChevronDoubleRight.svelte";
	import favicon from "#lib/assets/icons/favicon.svg";
	import Icon from "#lib/components/Icon.svelte";
	import Nav from "#lib/components/Nav.svelte";
	import { page } from "$app/state";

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
		<title>{page.data.title} | edenculver.net</title>
	{:else}
		<title>edenculver.net</title>
	{/if}
	{#if page.data.description}
		<meta name="description" content={page.data.description} />
	{/if}
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="h-dvh bg-white dark:bg-black text-black dark:text-white flex flex-col">
	<header class="p-2 bg-primary text-white dark:text-black flex gap-2 items-center">
		<button
			onclick={toggleNav}
			class="rounded-sm hover:bg-primarydark p-2 duration-100 cursor-pointer"
		>
			{#if navExpanded}
				<ChevronDoubleLeft />
			{:else}
				<ChevronDoubleRight />
			{/if}
		</button>

		<a href="/">
			<Icon classes="w-10" />
		</a>

		<h1 class="ml-1 text-lg lg:text-xl font-bold flex-1">{page.data.title}</h1>

		<a href="/" class="mr-1 lg:text-lg">edenculver.net</a>
	</header>

	<div class="min-h-0 flex-1 flex">
		<Nav expanded={navExpanded} />

		<div
			class="min-h-0 flex-1 flex flex-col {(page.data.scrollable ?? true)
				? 'overflow-y-auto'
				: undefined}"
		>
			<div
				class="{(page.data.scrollable ?? true)
					? undefined
					: 'min-h-0'} text-sm lg:text-base flex-1"
			>
				{@render children()}
			</div>

			<footer class="mx-3 my-2 text-[11px] lg:text-xs text-gray flex gap-1 justify-center">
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
