import type { PageData as SquarkPageData } from "stranger-quarkdown";


declare global
{
	namespace App
	{
		/** Page metadata parsed by Squarkdown from from a file’s charm squark. */
		interface PageData extends SquarkPageData<"long">
		{}
	}
}
