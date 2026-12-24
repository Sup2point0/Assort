import { partial_ratio } from "fuzzball";


export class SearchFilter
{
	query = $state("")
	
	view: "list" | "grid" = $state("grid")

	show_descriptions = $state(true)
	show_tags = $state(true)


	/** Apply the search filters to the given `pages`. Returns `null` if no filtering needs to be applied. */
	public apply(pages: App.PageData[]): App.PageData[] | null
	{
		if (this.query === "") {
			return null;
		}

		return pages
			.filter(page => !page.flags?.includes("woozy"))
			.map(page =>
				[
					Math.max(
						partial_ratio(this.query, page.title ?? ""),
						partial_ratio(this.query, page.heading ?? ""),
						partial_ratio(this.query, page.description ?? ""),
						partial_ratio(this.query, page.shard ?? ""),
					),
					page,
				] as [number, App.PageData]
			)
			.toSorted(([score1, _], [score2, __]) => score2 - score1)
			.filter(([score, _page]) => score > Math.min(69, 42 + this.query.length * 3))
			.map(([_score, page]) => page)
	}
}
