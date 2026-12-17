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
		? 'bg-graylight dark:bg-graydark'
		: ''} hover:bg-graylight dark:hover:bg-graydark py-2 pl-3 pr-4 {bold
		? 'font-bold'
		: 'text-sm'} no-underline flex gap-2 items-center duration-100"
	{href}
>
	{@render children()}

	<p class="lg:hidden flex-1">{shortTitle ?? title}</p>
	<p class="hidden lg:block flex-1">{title}</p>
</a>
