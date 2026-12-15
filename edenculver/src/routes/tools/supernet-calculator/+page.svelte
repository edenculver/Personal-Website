<script lang="ts">
	import { browser } from "$app/environment";
	import Button from "$lib/components/Button.svelte";
	import InputCheckbox from "$lib/components/InputCheckbox.svelte";
	import IpAddress from "$lib/IpAddress";

	const strictExplanation =
		"Strict: Summarize without including address space that isn't included in the input addresses. This usually results in multiple supernets.\nLoose: Summarize to one supernet.";

	// load from sessionStorage (client-side only)
	let savedInput: string = $state(
		(browser ? (window.sessionStorage.getItem("supernetInput") ?? "") : "") ||
			"192.168.1.0/24\n192.168.2.0/24\n192.168.3.0 255.255.255.0",
	);
	let strict: boolean = $state(
		browser ? window.sessionStorage.getItem("supernetStrict") === "true" : true,
	);

	let inputAddresses: string = $state(savedInput);
	let invalidInput: boolean = $state(false);

	// output fields
	let summaryPrefixes: string = $state("");
	let networkPrefixes: string[] = $state([]);
	let addressRanges: string[] = $state([]);
	let broadcastAddresses: string[] = $state([]);
	let totalAddresses: string[] = $state([]);
	let subnetMasks: string[] = $state([]);
	let wildcardMasks: string[] = $state([]);
	let addressSpaceTypes: string[] = $state([]);

	let tableRows = $derived([
		{ label: "Network prefix", cols: networkPrefixes },
		{ label: "Host address range", cols: addressRanges },
		{ label: "Broadcast address", cols: broadcastAddresses },
		{ label: "Total addresses", cols: totalAddresses },
		{ label: "Subnet mask", cols: subnetMasks },
		{ label: "Wildcard mask", cols: wildcardMasks },
		{ label: "Subnet type", cols: addressSpaceTypes },
	]);

	// save to sessionStorage (client-side only)
	$effect(() => {
		if (browser) {
			window.sessionStorage.setItem("supernetInput", inputAddresses);
			window.sessionStorage.setItem("supernetStrict", strict.toString());
		}
	});

	$effect(() => {
		try {
			let ips = parseAddresses();
			invalidInput = false;

			// output
			summaryPrefixes = ips
				.map((ip) => ip.networkPrefix)
				.toString()
				.replaceAll(",", "\n");
			networkPrefixes = ips.map((ip) => ip.networkPrefix);
			broadcastAddresses = ips.map((ip) => ip.broadcastAddress);
			addressRanges = ips.map((ip) => `${ip.firstHost} - ${ip.lastHost}`);
			totalAddresses = ips.map(
				(ip) =>
					ip.totalAddresses + (ip.usableHosts ? ` (${ip.usableHosts} usable hosts)` : ""),
			);
			subnetMasks = ips.map((ip) => ip.subnetMask);
			wildcardMasks = ips.map((ip) => ip.wildcardMask);
			addressSpaceTypes = ips.map((ip) =>
				ip.addressSpaceType.toString().replaceAll(",", "\n"),
			);
		} catch (error) {
			invalidInput = true;
		}
	});

	function parseAddresses() {
		// build list of IpAddresses
		let inputIps: IpAddress[] = [];
		inputAddresses
			.trim()
			.split("\n")
			.forEach((prefix) => {
				inputIps.push(new IpAddress(prefix));
			});

		// loose mode
		if (!strict) {
			// find first and last addresses
			let firstInt = 2 ** 255;
			let lastInt = 0;
			inputIps.forEach((ip) => {
				if (ip.networkInt < firstInt) {
					firstInt = ip.networkInt;
				}
				if (ip.lastAddressInt > lastInt) {
					lastInt = ip.lastAddressInt;
				}
			});

			// bitwise diff, where 1 means the bits differ in that position
			let diff = firstInt ^ lastInt;

			// fill all bits after the first 1 with 1s
			diff |= diff >> 1;
			diff |= diff >> 2;
			diff |= diff >> 4;
			diff |= diff >> 8;
			diff |= diff >> 16;

			// invert to create subnet mask
			let subnetMask = ~diff;

			return [
				new IpAddress(`${IpAddress.int2addr(firstInt)} ${IpAddress.int2addr(subnetMask)}`),
			];
		}

		// strict mode

		// buid list of ranges
		let ranges = inputIps.map((ip) => [ip.networkInt, ip.lastAddressInt]);
		ranges.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

		// merge contiguous/overlapping ranges
		let rangesMerged: number[][] = [];
		ranges.forEach((range) => {
			if (
				rangesMerged.length === 0 ||
				rangesMerged[rangesMerged.length - 1][1] + 1 < range[0]
			) {
				// if this is the first range, or if the start of this range is more than 1 higher
				// than the end of the last range (meaning they are not contiguous or overlapping),
				// add the new range
				rangesMerged.push(range);
			} else {
				// if the ranges are contiguous or overlapping,
				// set the end of the last range to the end of this range
				rangesMerged[rangesMerged.length - 1][1] = range[1];
			}
		});

		// convert ranges to IpAddresses
		let outputIps: IpAddress[] = [];
		for (let i = 0; i < rangesMerged.length; i++) {
			let first = rangesMerged[i][0];
			let last = rangesMerged[i][1];

			// find shortest possible prefix for this address
			let prefixLength = first ? Math.clz32(first & -first) + 1 : 0;
			let ip = new IpAddress(`${IpAddress.int2addr(first)}/${prefixLength}`);

			// increase prefix length until network fits in the range
			while (ip.lastAddressInt > last) {
				ip.prefixLength++;
			}

			// if we undershot the end of the range,
			// move the start of the range to after the end of our result and do it again
			if (ip.lastAddressInt < last) {
				rangesMerged[i][0] = ip.lastAddressInt + 1;
				i--;
			}

			outputIps.push(ip);
		}

		return outputIps;
	}
</script>

<div class="m-10 min-w-0 flex flex-col gap-10 lg:items-start">
	<div>
		<label>
			<p>IP addresses with CIDR or mask:</p>
			<textarea
				id="inputAddresses"
				class="mt-2 border rounded-md w-full lg:w-100 bg-graylight2 dark:bg-graydark2 hover:bg-graylight dark:hover:bg-graydark p-3 font-mono duration-100 {invalidInput
					? 'border-error text-error'
					: 'border-graylight dark:border-graydark'}"
				rows="4"
				bind:value={inputAddresses}></textarea>
		</label>

		<label class="mt-6 flex gap-2" title={strictExplanation}>
			<p>Strict?</p>
			<InputCheckbox bind:checked={strict} />
		</label>

		<p class="mt-6">Summary prefix{networkPrefixes.length > 1 ? "es" : undefined}:</p>

		<div class="mt-2 ml-3 text-primary font-mono whitespace-pre-line">
			{summaryPrefixes}
		</div>
	</div>

	<div class="min-w-0 w-full overflow-x-auto">
		<table>
			<tbody>
				{#each tableRows as row}
					<tr>
						<td
							class="border border-graylight dark:border-graydark bg-graylight2 dark:bg-graydark2 px-4 py-3"
						>
							{row.label}
						</td>
						{#each row.cols as col}
							<td
								class="border border-graylight dark:border-graydark px-4 py-3 font-mono whitespace-pre-line"
							>
								{col}
							</td>
						{/each}
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</div>
