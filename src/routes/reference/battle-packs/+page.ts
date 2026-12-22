import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ data }) => {
	return {
		title: "LEGO Star Wars Battle Packs Catalog",
		description: "A complete catalog of every LEGO Star Wars battle pack, from 2007 to today.",
		battlePacks: data.battlePacks,
	};
};
