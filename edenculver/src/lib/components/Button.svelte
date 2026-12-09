<script lang="ts">
	interface Props {
		onclick: () => void;
		children: any;
	}

	let { onclick, children }: Props = $props();
</script>

<button
	class="rounded-sm w-full px-4 py-2 bg-eprimary hover:bg-eprimarydark text-center text-black"
	{onclick}
>
	{@render children()}
</button>
