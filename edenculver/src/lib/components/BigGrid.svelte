<script lang="ts">
	let { children } = $props();
</script>

<div class="grid 2xl:grid-cols-4 xl:grid-cols-3 lg:grid-cols-2 gap-6">
	{@render children()}
</div>
