<script lang="ts">
	import { borderError } from "$lib/colorClasses";

	interface Props {
		item: string;
		itemName?: string | null;
		quantity?: number;
		red?: boolean;
	}

	let { item, itemName = null, quantity = 0, red = false }: Props = $props();
</script>

<div class="flex flex-col items-center">
	<div
		class="border-3 lg:border-4 {red
			? borderError
			: 'border-vsborder'} w-16 lg:w-20 h-16 lg:h-20 p-1 lg:p-2 bg-vsbg flex flex-col gap-6 items-center justify-center"
	>
		<img
			class="w-full [image-rendering:pixelated]"
			src="/images/vs-alloy-calculator/{item}.png"
			alt="{item}."
		/>
	</div>

	{#if itemName}
		<p class="mt-2">{quantity}</p>
		<p>{itemName} bits</p>
	{/if}
</div>
