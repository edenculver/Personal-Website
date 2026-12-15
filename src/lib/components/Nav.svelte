<script lang="ts">
	import BookOpen from "svelte-heros-v2/BookOpen.svelte";
	import CircleStack from "svelte-heros-v2/CircleStack.svelte";
	import Cog8Tooth from "svelte-heros-v2/Cog8Tooth.svelte";
	import Fire from "svelte-heros-v2/Fire.svelte";
	import Flag from "svelte-heros-v2/Flag.svelte";
	import MusicalNote from "svelte-heros-v2/MusicalNote.svelte";
	import NavDrawer from "#lib/components/NavDrawer.svelte";
	import NavItem from "#lib/components/NavItem.svelte";
	import ServerStack from "svelte-heros-v2/ServerStack.svelte";
	import Share from "svelte-heros-v2/Share.svelte";
	import UserGroup from "svelte-heros-v2/UserGroup.svelte";

	interface Props {
		expanded: boolean;
	}

	let { expanded }: Props = $props();
</script>

<nav
	class="border-r border-graylight dark:border-graydark w-40 lg:w-64 bg-graylight2 dark:bg-graydark2 flex flex-col"
	hidden={!expanded}
>
	<NavDrawer title="Tools">
		<NavItem title="Subnet Calculator" shortTitle="Subnet Calc" href="/tools/subnet-calculator">
			<ServerStack variation="mini" />
		</NavItem>

		<NavItem
			title="Supernet Calculator"
			shortTitle="Supernet Calc"
			href="/tools/supernet-calculator"
		>
			<CircleStack variation="mini" />
		</NavItem>

		<NavItem
			title="Vintage Story Alloy Calc"
			shortTitle="VS Alloy Calc"
			href="/tools/vs-alloy-calculator"
		>
			<Fire variation="mini" />
		</NavItem>

		<NavItem
			title="Signal Flags Translator"
			shortTitle="Signal Flags"
			href="/tools/signal-flags"
		>
			<Flag variation="mini" />
		</NavItem>

		<NavItem title="Chord Builder" href="/tools/chord-builder">
			<MusicalNote variation="mini" />
		</NavItem>

		<NavItem
			title="Create Steam Engine Sim"
			shortTitle="Steam Engine"
			href="/tools/create-steam-engine"
		>
			<Cog8Tooth variation="mini" />
		</NavItem>
	</NavDrawer>

	<NavDrawer title="Reference">
		<NavItem title="UT/DR Leitmotifs" shortTitle="Leitmotifs" href="/reference/leitmotifs">
			<Share variation="mini" />
		</NavItem>

		<NavItem
			title="LEGO Star Wars Battle Packs"
			shortTitle="Battle Packs"
			href="/reference/battle-packs"
		>
			<BookOpen variation="mini" />
		</NavItem>
	</NavDrawer>

	<NavDrawer title="Fun">
		<NavItem
			title="Which Villager Are You?"
			shortTitle="Villager Quiz"
			href="/fun/villager-quiz"
		>
			<UserGroup variation="mini" />
		</NavItem>
	</NavDrawer>
</nav>
