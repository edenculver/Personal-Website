<script lang="ts">
	let { children } = $props();
</script>

<h2 class="text-lg lg:text-xl font-bold">
	{@render children()}
</h2>
