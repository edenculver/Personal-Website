<script lang="ts">
	import BigGrid from "#lib/components/BigGrid.svelte";
	import LinkCard from "#lib/components/LinkCard.svelte";

	const greetingCount = 4;
	let greetingIndex = $state(0);

	function randomGreeting() {
		let candidate = greetingIndex;

		while (candidate === greetingIndex) {
			candidate = Math.floor(Math.random() * greetingCount);
		}

		greetingIndex = candidate;
	}
</script>

<div class="m-10">
	<h2 class="text-lg lg:text-xl font-bold">About</h2>

	<button class="mt-3 text-left" onclick={() => randomGreeting()}>
		{#if greetingIndex == 0}
			<p>Hi! I'm Eden (she/her).</p>
		{:else if greetingIndex == 1}
			<p title="Spanish">¡Hola! Me llamo Eden (ella).</p>
		{:else if greetingIndex == 2}
			<p title="Japanese">はじめまして。私はイデンです。</p>
		{:else if greetingIndex == 3}
			<p title="toki pona">toki! mi jan Iten.</p>
		{/if}
	</button>

	<p class="mt-1">Welcome to my website! I make things that I think are neat.</p>

	<h2 class="mt-10 mb-4 text-lg lg:text-xl font-bold">Links</h2>

	<BigGrid>
		<LinkCard
			title="GitHub"
			description="You can read the source code of this website!"
			href="https://github.com/edenculver"
			src="https://icon.horse/icon/github.com"
			alt="Favicon of github.com."
		/>
		<LinkCard
			title="LEGO MOCs @Avarice_Machine"
			description="I post LEGO MOCs (My Own Creations) here."
			href="https://www.instagram.com/avarice_machine/"
			src="https://icon.horse/icon/www.instagram.com"
			alt="Favicon of instragram.com."
		/>
		<LinkCard
			title="Email me!"
			description="Have feedback or found an issue with this website? Contact me here!"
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
