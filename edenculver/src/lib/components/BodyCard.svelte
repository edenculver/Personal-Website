<script lang="ts">
	let { children } = $props();
</script>

<div class="rounded-md p-10 bg-ewhite dark:bg-eblack flex flex-col gap-4 shadow-sm/20">
	{@render children()}
</div>
