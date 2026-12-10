<script lang="ts">
	let { children } = $props();
</script>

<div
	class="border border-elightergray dark:border-edarkergray rounded-sm h-full p-6 flex flex-col gap-6"
>
	{@render children()}
</div>
