<script lang="ts">
	import Audio from "./Audio.svelte";

	interface Props {
		name: string;
		subleitmotifs?: string[];
		description?: string;
	}

	let { name, subleitmotifs, description }: Props = $props();
	let naturalW = $state(0);
	let naturalH = $state(0);
</script>

<div class="mt-4 flex flex-col gap-2">
	<p class="mx-4 text-xl font-bold">{name}</p>
	<p class="mx-4 text-sm text-gray">Leitmotif</p>

	<div
		class="border-y border-graylight dark:border-graydark bg-graylight2 dark:bg-graydark2 p-4 flex flex-col gap-3"
	>
		<img
			class="mx-auto [image-rendering:pixelated]"
			src="/images/leitmotifs/{name.replace('?', '')}.png"
			bind:naturalWidth={naturalW}
			bind:naturalHeight={naturalH}
			width={naturalW * 2}
			height={naturalH * 2}
			alt="Sprite representing {name}."
		/>
		{#if subleitmotifs}
			<table>
				<tbody>
					{#each subleitmotifs as subleitmotif}
						<tr>
							<td class="p-3 pl-0">{subleitmotif}</td>
							<td>
								{#key `${name} ${subleitmotif}`}
									<Audio
										src="/audio/leitmotifs/{name}/{name} {subleitmotif}.mp3"
									/>
								{/key}
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		{:else}
			{#key name}
				<Audio src="/audio/leitmotifs/{name}/{name}.mp3" />
			{/key}
		{/if}
		{#if description}
			<p>{description}</p>
		{/if}
	</div>

	<p class="mx-4">Appearances:</p>
</div>
