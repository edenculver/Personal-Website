<script lang="ts">
	interface Props {
		title: string;
		gameTitle: string;
		trackNumber: number;
	}

	let { title, gameTitle, trackNumber }: Props = $props();
</script>

<div class="mt-4 flex flex-col gap-2">
	<p class="mx-4 text-xl font-bold">{title}</p>
	<p class="border-b border-graylight dark:border-graydark px-4 pb-2 text-sm text-gray">
		{gameTitle.replace("Chapter", "Ch.")} OST #{trackNumber}
	</p>
	<p class="mx-4">Leitmotifs:</p>
</div>
