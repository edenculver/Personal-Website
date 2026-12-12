<script lang="ts">
	interface Props {
		item?: string;
		error?: boolean;
	}

	let { item, error = false }: Props = $props();
</script>

<div
	class="border-3 lg:border-4 {error
		? 'border-errordark'
		: 'border-[#29221c]'} w-16 lg:w-20 h-16 lg:h-20 bg-[#fde0c0] p-1 lg:p-2"
>
	{#if item}
		<img
			src="/images/vs-alloy-calculator/{item}.png"
			alt="{item}."
			class="[image-rendering:pixelated]"
			title={item}
		/>
	{/if}
</div>
