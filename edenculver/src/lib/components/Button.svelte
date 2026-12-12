<script lang="ts">
	interface Props {
		onclick: () => void;
		variant?: "standard" | "square";
		title?: string;
		children: any;
	}

	let { onclick, variant = "standard", title, children }: Props = $props();

	const variants = {
		standard: "px-4 py-2",
		square: "p-2",
	};
</script>

<button
	{onclick}
	class="border border-graylight dark:border-graydark rounded-md w-full bg-graylight2 dark:bg-graydark2 hover:bg-graylight dark:hover:bg-graydark {variants[
		variant
	]} text-center"
	{title}
>
	{@render children()}
</button>
