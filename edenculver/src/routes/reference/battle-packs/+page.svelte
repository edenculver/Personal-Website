<script lang="ts">
	import BattlePack from "$lib/components/BattlePack.svelte";
	import type { PageProps } from "./$types";

	let { data }: PageProps = $props();
</script>

<div class="m-4 mb-3 flex-1 flex flex-col gap-4">
	{#each data.battlePacks as battlePack}
		<BattlePack {battlePack} />
	{/each}
</div>
