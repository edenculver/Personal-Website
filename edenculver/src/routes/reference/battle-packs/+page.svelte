<script lang="ts">
	import BattlePack from "$lib/components/BattlePack.svelte";
	import type { PageProps } from "./$types";

	let { data }: PageProps = $props();
</script>

<div class="m-10 flex flex-col gap-10">
	{#each data.battlePacks as battlePack}
		<BattlePack {battlePack} />
	{/each}
</div>
