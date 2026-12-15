<script lang="ts">
	import InputCheckbox from "#lib/components/InputCheckbox.svelte";

	/*
	Terms used:

		noteSpelling
		   ┌┴─┐
			F#
	noteName┘└accidental
	
	pitch = number of half steps from middle C
	*/

	const pianoKeys = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
	const noteNames = ["C", "D", "E", "F", "G", "A", "B"];
	const accidentals = ["𝄫", "♭", "♮", "♯", "𝄪"];
	const qualities = {
		// 5th
		6: "diminished",
		7: "perfect",
		8: "augmented",
		// 7th
		9: "diminished",
		10: "minor",
		11: "major",
		12: "augmented",
	};
	const chordNames = {
		// R = root note
		"33": "R diminished (R°)",
		"34": "R minor (Rm)",
		"43": "R major (R)",
		"44": "R augmented (R+)",
		"333": "R fully-diminished 7th (R°7)",
		"334": "R half-diminished 7th (Rø7)",
		"343": "R minor 7th (Rm7)",
		"344": "R minor major 7th (RmM7)",
		"433": "R dominant 7th (R7)",
		"434": "R major 7th (RM7)",
		"443": "R augmented major 7th (R+M7)",
		"444": "R augmented (R+)",
	};

	const whiteKeyPitches = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23];
	const blackKeyPitches = [1, 3, 6, 8, 10, 13, 15, 18, 20, 22];
	const blackKeyPositions = [1, 2, 4, 5, 6, 8, 9, 11, 12, 13];
	const whiteKeyW = 50;
	const whiteKeyH = 200;
	const blackKeyW = 33;
	const blackKeyH = 125;

	let root = $state("C♮");
	let rootPitch = $derived(getPitch(root));
	// half steps between root and three
	let third1Quality = $state(4);
	let threePitch = $derived(rootPitch + third1Quality);
	let three = $derived(getNoteSpelling(traverseNoteNames(root.charAt(0), 2), threePitch));
	// half steps between third and fifth
	let third2Quality = $state(3);
	let fivePitch = $derived(threePitch + third2Quality);
	let five = $derived(getNoteSpelling(traverseNoteNames(root.charAt(0), 4), fivePitch));
	// half steps between fifth and seventh
	let third3Quality = $state(3);
	let sevenPitch = $derived(fivePitch + third3Quality);
	let seven = $derived(getNoteSpelling(traverseNoteNames(root.charAt(0), 6), sevenPitch));
	let useSeventh = $state(true);
	let chordStack = $derived(
		third1Quality.toString() + third2Quality.toString() + (useSeventh ? third3Quality : ""),
	);
	let pitches = $derived([rootPitch, threePitch, fivePitch, useSeventh ? sevenPitch : -1]);

	function getPitch(noteSpelling: string) {
		let naturalPitch = pianoKeys.indexOf(noteSpelling.charAt(0));
		let offset = accidentals.indexOf(noteSpelling.substring(1)) - 2;
		return naturalPitch + offset;
	}

	function wrapPitch(pitch: number) {
		return ((pitch % 12) + 12) % 12;
	}

	function getNoteSpelling(noteName: string, pitch: number) {
		let diff = pitch - getPitch(noteName + "♮");

		// if more than half an octave away, wrap
		if (diff > 6) {
			diff -= 12;
		} else if (diff < -6) {
			diff += 12;
		}

		if (diff < -2 || diff > 2) {
			return noteName + "?";
		}
		return noteName + accidentals[diff + 2];
	}

	function traverseNoteNames(start: string, move: number) {
		let startIndex = noteNames.indexOf(start);
		let newIndex =
			(((startIndex + move) % noteNames.length) + noteNames.length) % noteNames.length;
		return noteNames[newIndex];
	}
</script>

<div class="m-10">
	<div class="grid lg:grid-cols-[auto_auto] gap-10">
		<div class="flex flex-col gap-4">
			<p class="text-lg lg:text-xl font-bold">Root</p>

			<table>
				<tbody>
					{#each accidentals as accidental}
						<tr>
							{#each noteNames as noteName}
								<td class="border border-graylight dark:border-graydark">
									<button
										class="w-full {root === noteName + accidental
											? 'bg-primary hover:bg-primarydark text-white dark:text-black'
											: wrapPitch(getPitch(root)) ===
												  wrapPitch(getPitch(noteName + accidental))
												? 'bg-secondary hover:bg-secondarydark text-white'
												: 'bg-graylight2 dark:bg-graydark2 hover:bg-graylight dark:hover:bg-graydark'} p-3 duration-100 cursor-pointer"
										onclick={() => (root = noteName + accidental)}
									>
										{noteName}{accidental}
									</button>
								</td>
							{/each}
						</tr>
					{/each}
				</tbody>
			</table>
		</div>

		<div>
			<div class="flex flex-col gap-4">
				<p class="text-lg lg:text-xl font-bold">Interval qualities</p>

				<table class="border border-graylight dark:border-graydark">
					<tbody>
						<tr>
							<th class="border border-graylight dark:border-graydark p-3">1</th>
							<th class="border border-graylight dark:border-graydark p-3">
								third
							</th>
							<th class="border border-graylight dark:border-graydark p-3">3</th>
							<th class="border border-graylight dark:border-graydark p-3">
								third
							</th>
							<th class="border border-graylight dark:border-graydark p-3">5</th>
							{#if useSeventh}
								<th class="border border-graylight dark:border-graydark p-3">
									third
								</th>
								<th class="border border-graylight dark:border-graydark p-3">
									7
								</th>
							{/if}
						</tr>
						<tr>
							<td
								class="border border-graylight dark:border-graydark w-20 text-center"
								rowspan="2"
							>
								{root.replace("♮", "")}
							</td>
							<td class="border border-graylight dark:border-graydark">
								<button
									class="w-full {third1Quality === 3
										? 'bg-primary hover:bg-primarydark text-white dark:text-black'
										: 'bg-graylight2 dark:bg-graydark2 hover:bg-graylight dark:hover:bg-graydark'} p-3 duration-100 cursor-pointer"
									onclick={() => (third1Quality = 3)}
								>
									minor
								</button>
							</td>
							<td
								class="border border-graylight dark:border-graydark w-20 text-center {three.includes(
									'?',
								)
									? 'text-error'
									: ''}"
								rowspan="2"
							>
								{three.replace("♮", "")}
							</td>
							<td class="border border-graylight dark:border-graydark">
								<button
									class="w-full {third2Quality === 3
										? 'bg-primary hover:bg-primarydark text-white dark:text-black'
										: 'bg-graylight2 dark:bg-graydark2 hover:bg-graylight dark:hover:bg-graydark'} p-3 duration-100 cursor-pointer"
									onclick={() => (third2Quality = 3)}
								>
									minor
								</button>
							</td>
							<td
								class="border border-graylight dark:border-graydark w-20 text-center {five.includes(
									'?',
								)
									? 'text-error'
									: ''}"
								rowspan="2"
							>
								{five.replace("♮", "")}
							</td>
							{#if useSeventh}
								<td class="border border-graylight dark:border-graydark">
									<button
										class="w-full {third3Quality === 3
											? 'bg-primary hover:bg-primarydark text-white dark:text-black'
											: 'bg-graylight2 dark:bg-graydark2 hover:bg-graylight dark:hover:bg-graydark'} p-3 duration-100 cursor-pointer"
										onclick={() => (third3Quality = 3)}
									>
										minor
									</button>
								</td>
								<td
									class="border border-graylight dark:border-graydark w-20 text-center {seven.includes(
										'?',
									)
										? 'text-error'
										: ''}"
									rowspan="2"
								>
									{seven.replace("♮", "")}
								</td>
							{/if}
						</tr>
						<tr>
							<td class="border border-graylight dark:border-graydark">
								<button
									class="w-full {third1Quality === 4
										? 'bg-primary hover:bg-primarydark text-white dark:text-black'
										: 'bg-graylight2 dark:bg-graydark2 hover:bg-graylight dark:hover:bg-graydark'} p-3 duration-100 cursor-pointer"
									onclick={() => (third1Quality = 4)}
								>
									major
								</button>
							</td>
							<td class="border border-graylight dark:border-graydark">
								<button
									class="w-full {third2Quality === 4
										? 'bg-primary hover:bg-primarydark text-white dark:text-black'
										: 'bg-graylight2 dark:bg-graydark2 hover:bg-graylight dark:hover:bg-graydark'} p-3 duration-100 cursor-pointer"
									onclick={() => (third2Quality = 4)}
								>
									major
								</button>
							</td>
							{#if useSeventh}
								<td class="border border-graylight dark:border-graydark">
									<button
										class="w-full {third3Quality === 4
											? 'bg-primary hover:bg-primarydark text-white dark:text-black'
											: 'bg-graylight2 dark:bg-graydark2 hover:bg-graylight dark:hover:bg-graydark'} p-3 duration-100 cursor-pointer"
										onclick={() => (third3Quality = 4)}
									>
										major
									</button>
								</td>
							{/if}
						</tr>
						<tr>
							<th
								class="border border-graylight dark:border-graydark p-3"
								colspan="5"
							>
								{qualities[(fivePitch - rootPitch) as keyof typeof qualities]} fifth
							</th>
						</tr>
						{#if useSeventh}
							<tr>
								<th class="p-3" colspan="7">
									{qualities[(sevenPitch - rootPitch) as keyof typeof qualities]} seventh
								</th>
							</tr>
						{/if}
					</tbody>
				</table>

				<label class="ml-2 w-fit flex gap-2">
					<InputCheckbox bind:checked={useSeventh} />
					<p>Seventh?</p>
				</label>

				{#if three.includes("?") || five.includes("?") || (useSeventh && seven.includes("?"))}
					<div class="text-error">
						<p>This chord is impossible! The notes in red do not exist.</p>
						<p>Try an enharmonic root note (highlighted).</p>
					</div>
				{/if}
			</div>
		</div>

		<div class="lg:col-span-2">
			<p class="text-lg lg:text-xl font-bold">
				{chordNames[chordStack as keyof typeof chordNames].replaceAll(
					"R",
					root.replace("♮", ""),
				)}
			</p>

			<svg
				class="mt-4 border border-black dark:border-graydark bg-black dark:bg-graydark"
				width={(whiteKeyW + 1) * 14 - 1}
				height={whiteKeyH}
			>
				{#each whiteKeyPitches as p, i}
					<rect
						class={pitches.includes(p) ? "fill-primary" : "fill-white"}
						x={(whiteKeyW + 1) * i}
						y={0}
						width={whiteKeyW}
						height={whiteKeyH}
					></rect>
				{/each}
				{#each blackKeyPitches as p, i}
					<rect
						class={pitches.includes(p) ? "fill-primary" : "fill-black"}
						x={blackKeyPositions[i] * (whiteKeyW + 1) - blackKeyW / 2 - 1}
						y={0}
						width={blackKeyW}
						height={blackKeyH}
					></rect>
				{/each}
			</svg>
		</div>
	</div>
</div>
