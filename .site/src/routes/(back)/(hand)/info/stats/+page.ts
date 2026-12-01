import type { PageData } from "stranger-quarkdown";


export function load(): PageData<"long">
{
	return {
		destination: "info/stats",
		title: "Stats",
		heading: "Stats",
		tags: ["explore"],
	};
}
