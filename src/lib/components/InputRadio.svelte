<script lang="ts">
	let { value, group = $bindable() } = $props();
</script>

<input type="radio" bind:group {value} class="accent-primary" />
