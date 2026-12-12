<script lang="ts">
	interface Props {
		onclick: () => void;
		variant?: "primary" | "secondary" | "white";
		size?: string;
		title?: string;
		children: any;
	}

	let {
		onclick,
		variant = "primary",
		size = "w-full px-4 py-2",
		title,
		children,
	}: Props = $props();

	const variantClasses = {
		primary: "bg-primary hover:bg-primarydark text-black",
		secondary: "bg-secondary hover:bg-secondarydark text-white",
		white: "bg-white hover:bg-graylight text-black",
	};
</script>

<button {onclick} class="rounded-sm {size} {variantClasses[variant]} text-center" {title}>
	{@render children()}
</button>
