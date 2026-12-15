<script lang="ts">
	let { children } = $props();
</script>

<div class="grid lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
	{@render children()}
</div>
