<script lang="ts">
	interface Props {
		placeholder?: string;
		value: string;
	}

	let { placeholder, value = $bindable() }: Props = $props();
</script>

<input
	type="text"
	{placeholder}
	class="border border-graylight dark:border-graydark rounded-md w-full bg-graylight2 dark:bg-graydark2 hover:bg-graylight dark:hover:bg-graydark placeholder-graydark dark:placeholder-gray p-2 duration-100"
	bind:value
/>
