<script lang="ts">
	interface Props {
		value: string;
	}

	let { value = $bindable() }: Props = $props();
</script>

<input
	type="color"
	bind:value
	class="border border-graylight dark:border-graydark rounded-md w-20"
/>
