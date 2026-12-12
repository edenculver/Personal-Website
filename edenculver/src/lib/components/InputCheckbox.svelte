<script lang="ts">
	interface Props {
		checked: boolean;
	}

	let { checked = $bindable() }: Props = $props();
</script>

<input type="checkbox" class="accent-primary" bind:checked />
