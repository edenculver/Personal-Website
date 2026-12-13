<script lang="ts">
	interface Props {
		onclick: () => void;
		children: any;
	}

	let { onclick, children }: Props = $props();
</script>

<button
	class="border-10 [border-image:url(/images/villager-quiz/mcbutton_gray.png)_10_stretch] hover:[border-image:url(/images/villager-quiz/mcbutton_green.png)_10_stretch] w-full max-w-xl bg-[#c6c6c6] hover:bg-[#218306] p-5 text-[#4c4c4c] hover:text-white"
	{onclick}
>
	{@render children()}
</button>
