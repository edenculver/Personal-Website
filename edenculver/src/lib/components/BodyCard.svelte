<script lang="ts">
	let { children } = $props();
</script>

<div class="rounded-md w-full p-10 bg-ewhite dark:bg-black flex-1 flex flex-col gap-4 shadow-sm/20">
	{@render children()}
</div>
