import decks from "./data/decks.json";

export type Deck = {
	slug: string;
	title: string;
	description: string;
	event: string;
	eventUrl: string;
	date: string | null;
	tags: string[];
	pages: number;
	aspect: number;
	size: number;
};

export const allDecks = decks as Deck[];

export const formatDate = (d: string | null) =>
	d ? d.replaceAll("-", ".") : "";
