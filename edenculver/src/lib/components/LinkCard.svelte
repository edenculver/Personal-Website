<script lang="ts">
	interface Props {
		title: string;
		description?: string;
		href: string;
		src: string;
		alt: string;
		pixelated?: boolean;
	}

	let { title, description, href, src, alt, pixelated = false }: Props = $props();
</script>

<a
	{href}
	class="border border-graylight dark:border-graydark rounded-md bg-graylight2 dark:bg-graydark2 hover:bg-graylight dark:hover:bg-graydark transition-100 p-6 flex-1 flex flex-col gap-4 duration-100"
>
	<div class="flex gap-4 items-center">
		<img
			class={"w-10 lg:w-12 h-10 lg:h-12 object-contain" +
				(pixelated ? " [image-rendering:pixelated]" : "")}
			{src}
			{alt}
		/>
		<p class="text-base lg:text-lg font-bold">{title}</p>
	</div>
	{#if description}
		<p class="text-sm lg:text-base">{description}</p>
	{/if}
</a>
