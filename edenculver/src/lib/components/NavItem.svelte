<script lang="ts">
	import { page } from "$app/state";

	interface Props {
		title: string;
		shortTitle?: string;
		href: string;
		bold?: boolean;
		children: any;
	}

	let { title, shortTitle, href, bold = false, children }: Props = $props();

	let thisIsCurrentPage = $derived(page.url.pathname === href);
</script>

<a
	class="{thisIsCurrentPage
		? 'bg-lightgray dark:bg-darkgray'
		: ''} hover:bg-lightgray dark:hover:bg-darkgray px-3 py-2 {bold
		? 'font-bold'
		: 'text-sm'} no-underline flex gap-2 items-center"
	{href}
>
	{@render children()}

	<p class="lg:hidden flex-1">{shortTitle ?? title}</p>
	<p class="hidden lg:block flex-1">{title}</p>
</a>
