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
		primary: "bg-eprimary hover:bg-eprimarydark text-black",
		secondary: "bg-esecondary hover:bg-esecondarydark text-white",
		white: "bg-white hover:bg-elightgray text-black",
	};
</script>

<button {onclick} class="rounded-sm {size} {variantClasses[variant]} text-center" {title}>
	{@render children()}
</button>
