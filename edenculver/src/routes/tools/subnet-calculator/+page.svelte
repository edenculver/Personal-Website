<script lang="ts">
	import { browser } from "$app/environment";
	import Button from "$lib/components/Button.svelte";
	import IpAddress from "$lib/IpAddress";

	// load from sessionStorage (client-side only)
	let savedInput: string = $state(
		(browser ? (window.sessionStorage.getItem("subnetInput") ?? "") : "") || "192.168.0.1/24",
	);

	let inputAddress: string = $state(savedInput);
	let invalidInput: boolean = $state(false);
	let ip = new IpAddress("192.168.0.1/24");

	// output fields
	let address: string = $state("");
	let networkPrefix: string = $state("");
	let addressRange: string = $state("");
	let broadcastAddress: string = $state("");
	let totalAddresses: string = $state("");
	let subnetMask: string = $state("");
	let wildcardMask: string = $state("");
	let addressSpaceType: string = $state("");

	let tableRows = $derived([
		{ label: "IP address", text: networkPrefix },
		{ label: "Network prefix", text: networkPrefix },
		{ label: "Host address range", text: addressRange },
		{ label: "Broadcast address", text: broadcastAddress },
		{ label: "Total addresses", text: totalAddresses },
		{ label: "Subnet mask", text: subnetMask },
		{ label: "Wildcard mask", text: wildcardMask },
		{ label: "Subnet type", text: addressSpaceType },
	]);

	// save to sessionStorage (client-side only)
	$effect(() => {
		if (browser) {
			window.sessionStorage.setItem("subnetInput", inputAddress);
		}
	});

	$effect(() => {
		try {
			ip.address = inputAddress;
			invalidInput = false;

			// output
			address = ip.address;
			networkPrefix = ip.networkPrefix;
			broadcastAddress = ip.broadcastAddress;
			addressRange = `${ip.firstHost} - ${ip.lastHost}`;
			totalAddresses =
				ip.totalAddresses + (ip.usableHosts ? ` (${ip.usableHosts} usable hosts)` : "");
			subnetMask = ip.subnetMask;
			wildcardMask = ip.wildcardMask;
			addressSpaceType = ip.addressSpaceType.toString().replaceAll(",", "\n");
		} catch (error) {
			invalidInput = true;
		}
	});

	function nextSubnet() {
		let newNetworkInt = ip.networkInt + (1 << (32 - ip.prefixLength));
		inputAddress = `${IpAddress.int2addr(newNetworkInt | ip.hostInt)}/${ip.prefixLength}`;
	}

	function previousSubnet() {
		let newNetworkInt = ip.networkInt - (1 << (32 - ip.prefixLength));
		inputAddress = `${IpAddress.int2addr(newNetworkInt | ip.hostInt)}/${ip.prefixLength}`;
	}

	function incrementCidr() {
		if (ip.prefixLength < 32) {
			ip.prefixLength++;
			inputAddress = `${ip.address}/${ip.prefixLength}`;
		}
	}

	function decrementCidr() {
		if (ip.prefixLength > 0) {
			ip.prefixLength--;
			inputAddress = `${ip.address}/${ip.prefixLength}`;
		}
	}
</script>

<div class="m-10 flex flex-col gap-10 lg:items-start">
	<label>
		<p>IP address with CIDR or mask:</p>
		<input
			type="text"
			maxlength="100"
			class="mt-2 border rounded-md w-full lg:w-100 bg-graylight2 dark:bg-graydark2 hover:bg-graylight dark:hover:bg-graydark p-3 font-mono duration-100 {invalidInput
				? 'border-error text-error'
				: 'border-graylight dark:border-graydark'}"
			bind:value={inputAddress}
		/>
	</label>

	<div class="grid grid-cols-[auto_auto] gap-3">
		<Button onclick={nextSubnet} variant="primary">Next Subnet</Button>
		<Button onclick={incrementCidr} variant="primary">CIDR +</Button>
		<Button onclick={previousSubnet} variant="primary">Previous Subnet</Button>
		<Button onclick={decrementCidr} variant="primary">CIDR -</Button>
	</div>

	<table>
		<tbody>
			{#each tableRows as row}
				<tr>
					<td
						class="border border-graylight dark:border-graydark bg-graylight2 dark:bg-graydark2 px-4 py-3"
					>
						{row.label}
					</td>
					<td
						class="border border-graylight dark:border-graydark px-4 py-3 font-mono whitespace-pre-line"
					>
						{row.text}
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>
