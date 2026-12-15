<script lang="ts">
	interface Props {
		src: string;
	}

	let { src }: Props = $props();
</script>

<audio class="border border-graylight dark:border-graydark rounded-md w-full" controls>
	<source {src} />
</audio>
