<script lang="ts">
	import BigGrid from "#lib/components/BigGrid.svelte";
	import emerald from "#lib/assets/emerald.png";
	import interco from "#lib/assets/interco.png";
	import legoStarWars from "#lib/assets/legostarwars.png";
	import LinkCard from "#lib/components/LinkCard.svelte";
	import router from "#lib/assets/router.svg";
	import soul from "#lib/assets/soul.png";
	import steamEngine from "#lib/assets/steam_engine.png";
	import triad from "#lib/assets/triad.svg";

	const allGreetings = [
		"Hi! I'm Eden (she/her).",
		"¡Hola! Me llamo Eden (ella).",
		"はじめまして。私はイデンです。",
		"toki! mi jan Iten.",
	];

	let selectedGreetingIndex = $state(0);
	let greeting = $derived(allGreetings[selectedGreetingIndex]);

	function randomGreeting() {
		if (allGreetings.length > 1) {
			let candidateIndex = selectedGreetingIndex;

			while (candidateIndex === selectedGreetingIndex) {
				candidateIndex = Math.floor(Math.random() * allGreetings.length);
			}

			selectedGreetingIndex = candidateIndex;
		}
	}
</script>

<div class="m-10">
	<h2 class="text-lg lg:text-xl font-bold">About</h2>

	<button class="mt-3 text-left" onclick={() => randomGreeting()}>
		{greeting}
	</button>

	<p class="mt-1">Welcome to my website! I make things that I think are neat.</p>

	<h2 class="mt-10 mb-4 text-lg lg:text-xl font-bold">Tools</h2>

	<BigGrid>
		<LinkCard
			title="Subnet Calculator"
			description="A handy calculator for IPv4 subnet math."
			href="/tools/subnet-calculator"
			src={router}
			alt="Icon of a short blue cylinder with four white arrows on the top, representing a router."
		/>
		<LinkCard
			title="Supernet Calculator"
			description="A handy calculator for IPv4 supernet math."
			href="/tools/supernet-calculator"
			src={router}
			alt="Icon of a short blue cylinder with four white arrows on the top, representing a router."
		/>
		<LinkCard
			title="Vintage Story Alloy Calculator"
			description="Calculate how much of each metal you need to make the alloy you want in Vintage Story."
			href="/tools/vs-alloy-calculator"
			src="/images/vs-alloy-calculator/Brass ingot.png"
			alt="Brass ingot item from Vintage Story."
			pixelated={true}
		/>
		<LinkCard
			title="Signal Flags Translator"
			description="Translate messages into International Code of Signals (INTERCO) flags."
			href="/tools/signal-flags"
			src={interco}
			alt="Four square signal flags: A yellow square with a black circle in the center; a 4x4 blue and white checkerboard; five horizontal stripes of blue, white, red, white, blue; and a square divided diagonally from top left to bottom right, with the top right half red and the bottom left half yellow. The message translates to IN CO."
		/>
		<LinkCard
			title="Chord Builder"
			description="Construct triads and 7th chords from a root note and stacked intervals."
			href="/tools/chord-builder"
			src={triad}
			alt="A whole note triad."
		/>
		<LinkCard
			title="Minecraft Create Mod Steam Engine Simulator"
			description="Simulate steam engines from the Minecraft Create mod to test optimal size/water/heat ratios."
			href="/tools/create-steam-engine"
			src={steamEngine}
			alt="A stylized piston made of copper and brass."
		/>
	</BigGrid>

	<h2 class="mt-10 mb-4 text-lg lg:text-xl font-bold">Reference</h2>

	<BigGrid>
		<LinkCard
			title="Undertale/Deltarune Leitmotifs Graph"
			description="An interactive node graph of how the Undertale and Deltarune's soundtracks are connected through leitmotifs."
			href="/reference/leitmotifs"
			src={soul}
			alt="Pixel art of a red heart."
			pixelated={true}
		/>
		<LinkCard
			title="LEGO Star Wars Battle Packs Catalog"
			description="A complete catalog of every LEGO Star Wars Battle Pack."
			href="/reference/battle-packs"
			src={legoStarWars}
			alt="LEGO Star Wars logo."
		/>
	</BigGrid>

	<h2 class="mt-10 mb-4 text-lg lg:text-xl font-bold">Fun</h2>

	<BigGrid>
		<LinkCard
			title="Which Minecraft Villager Are You?"
			description="Take this personality quiz to find out which Minecraft villager you are!"
			href="/fun/villager-quiz"
			src={emerald}
			alt="Pixel art of a bright green emerald."
			pixelated={true}
		/>
	</BigGrid>

	<h2 class="mt-10 mb-4 text-lg lg:text-xl font-bold">Links</h2>

	<BigGrid>
		<LinkCard
			title="GitHub"
			href="https://github.com/edenculver"
			src="https://icon.horse/icon/github.com"
			alt="Favicon of github.com."
		/>
		<LinkCard
			title="LEGO MOCs @Avarice_Machine"
			href="https://www.instagram.com/avarice_machine/"
			src="https://icon.horse/icon/www.instagram.com"
			alt="Favicon of instragram.com."
		/>
		<LinkCard
			title="Email me!"
			href="mailto:edenculver27@gmail.com"
			src="https://icon.horse/icon/mail.google.com"
			alt="Favicon of gmail.com."
		/>
	</BigGrid>

	<h2 class="mt-10 mb-4 text-lg lg:text-xl font-bold">Cool stuff other people have made</h2>

	<BigGrid>
		<LinkCard
			title="Flag Color Codes"
			description="A really cool site detailing the colors used in all sorts of official flags."
			href="https://www.flagcolorcodes.com/"
			src="https://icon.horse/icon/www.flagcolorcodes.com"
			alt="Favicon of flagcolorcodes.com."
		/>
		<LinkCard
			title="IPinfo"
			description="My go-to ASN and public IP address lookup resource."
			href="https://ipinfo.io/"
			src="https://icon.horse/icon/ipinfo.io"
			alt="Favicon of ipinfo.io."
		/>
		<LinkCard
			title="LEGO Color List"
			description="A spreadsheet of all LEGO colors."
			href="https://brickcolor.net/"
			src="https://icon.horse/icon/brickcolor.net"
			alt="Favicon of brickcolor.net."
		/>
		<LinkCard
			title="Regex101"
			description="This site is essential for writing and testing complex regular expressions."
			href="https://regex101.com/"
			src="https://icon.horse/icon/regex101.com"
			alt="Favicon of regex101.com."
		/>
		<LinkCard
			title="Toki Pona Dictionary"
			description="A dictionary of Toki Pona, a popular conlang."
			href="https://linku.la/"
			src="https://icon.horse/icon/linku.la"
			alt="Favicon of linku.la."
		/>
		<LinkCard
			title="US Flags Design Guide"
			description="Interesting information about every US state flag."
			href="https://usflags.design/"
			src="https://icon.horse/icon/usflags.design"
			alt="Favicon of usflags.design."
		/>
	</BigGrid>
</div>
