<script lang="ts">
	interface Props {
		onclick: () => void;
		variant?: "primary" | "standard" | "square";
		title?: string;
		children: any;
	}

	let { onclick, variant = "standard", title, children }: Props = $props();

	const variants = {
		primary: "bg-primary hover:bg-primarydark px-4 py-2 text-black",
		standard:
			"border border-graylight dark:border-graydark bg-graylight2 dark:bg-graydark2 hover:bg-graylight dark:hover:bg-graydark px-4 py-2",
		square: "border border-graylight dark:border-graydark bg-graylight2 dark:bg-graydark2 hover:bg-graylight dark:hover:bg-graydark p-2",
	};
</script>

<button
	{onclick}
	class="active:scale-97 {variants[variant]} rounded-md w-full text-center duration-100"
	{title}
>
	{@render children()}
</button>
