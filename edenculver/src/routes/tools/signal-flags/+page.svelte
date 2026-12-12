<script lang="ts">
	import InputCheckbox from "$lib/components/InputCheckbox.svelte";
	import InputColor from "$lib/components/InputColor.svelte";
	import InputNumber from "$lib/components/InputNumber.svelte";
	import InputText from "$lib/components/InputText.svelte";
	import SignalFlag from "$lib/components/SignalFlag.svelte";

	let message = $state("");
	let w = $state(100);
	let h = $state(100);
	let useSubs = $state(true);
	let background = $state("#b89869");
	let black = $state("#000000");
	let white = $state("#ffffff");
	let red = $state("#ff0000");
	let yellow = $state("#ffcc00");
	let blue = $state("#000080");

	function parseMessage() {
		let msg = message.toUpperCase();
		// remove everything except letters, numbers, #, and space
		msg = msg.replace(/[^A-Z0-9#\s]/g, "");
		// squish spaces
		msg = msg.trim().replace(/\s+/g, " ");
		let msgArray = msg.split(" ");

		// substitutes
		if (useSubs) {
			let newMsg: string[] = [];
			for (let word of msgArray) {
				let newWord = word;
				// first
				if (word.length > 1) {
					newWord = newWord[0] + newWord.substring(1).replaceAll(newWord[0], "a");
				}
				// second
				if (word.length > 2) {
					newWord =
						newWord.substring(0, 2) + newWord.substring(2).replaceAll(newWord[1], "b");
				}
				// third
				if (word.length > 3) {
					newWord =
						newWord.substring(0, 3) + newWord.substring(3).replaceAll(newWord[2], "c");
				}
				newMsg.push(newWord);
			}
			msgArray = newMsg;
		}

		// console.log(msgArray);
		return msgArray;
	}
</script>

<div class="h-full flex flex-col">
	<div class="m-10 grid lg:grid-cols-2 xl:grid-cols-4 gap-10">
		<div class="my-auto col-span-2">
			<h2 class="mb-4 text-lg lg:text-xl text-center xl:text-left font-bold">
				Translate a message to
				<a
					class="text-primary hover:underline"
					href="https://en.wikipedia.org/wiki/International_Code_of_Signals"
				>
					International Code of Signals (INTERCO)
				</a>
				flags
			</h2>

			<InputText placeholder="Message..." bind:value={message} />
		</div>

		<div class="flex flex-col gap-2 items-center">
			<p class="text-base lg:text-lg font-bold">Options</p>

			<div class="flex flex-col gap-1 items-end">
				<label class="flex gap-2 items-center justify-right">
					<p>Width:</p>
					<InputNumber bind:value={w} />
				</label>

				<label class="flex gap-2 items-center justify-right">
					<p>Height:</p>
					<InputNumber bind:value={h} />
				</label>
			</div>

			<label
				class="flex gap-3"
				title="Replaces repeated flags with substitutes. Allows any four letter or number combination to be sent using only one set of flags."
			>
				<InputCheckbox bind:checked={useSubs} />
				<p>Use substitutes?</p>
			</label>
		</div>

		<div class="flex flex-col gap-2 items-center">
			<p class="text-base lg:text-lg font-bold">Colors</p>

			<div class="flex gap-4">
				<div class="flex flex-col gap-1 items-end">
					<label class="flex gap-2 items-center justify-right">
						<p>Background:</p>
						<InputColor bind:value={background} />
					</label>

					<label class="flex gap-2 items-center justify-right">
						<p>Black:</p>
						<InputColor bind:value={black} />
					</label>

					<label class="flex gap-2 items-center justify-right">
						<p>White:</p>
						<InputColor bind:value={white} />
					</label>
				</div>

				<div class="flex flex-col gap-1 items-end">
					<label class="flex gap-2 items-center justify-right">
						<p>Red:</p>
						<InputColor bind:value={red} />
					</label>

					<label class="flex gap-2 items-center justify-right">
						<p>Yellow:</p>
						<InputColor bind:value={yellow} />
					</label>

					<label class="flex gap-2 items-center justify-right">
						<p>Blue:</p>
						<InputColor bind:value={blue} />
					</label>
				</div>
			</div>
		</div>
	</div>

	<div class="p-10 flex-1 flex gap-20 overflow-x-auto" style="background-color: {background};">
		{#each parseMessage() as word}
			<div class="flex flex-col gap-5">
				{#each word as char}
					<SignalFlag {w} {h} {black} {white} {red} {yellow} {blue} {char} />
				{/each}
			</div>
		{/each}
	</div>
</div>
