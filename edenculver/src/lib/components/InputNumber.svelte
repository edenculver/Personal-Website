<script lang="ts">
	interface Props {
		size?: string;
		value: number;
	}

	let { size = "w-20", value = $bindable() }: Props = $props();
</script>

<input
	type="number"
	class="border border-graylight dark:border-graydark rounded-md {size} bg-graylight2 dark:bg-graydark2 hover:bg-graylight dark:hover:bg-graydark p-1 duration-100"
	bind:value
/>
