<!-- @component `<Breadcrumbs>`

Breadcrumbs showing the current navigation hierarchy, at the top of a page.
-->

<script lang="ts">

import { BASE } from "#src/site";

import { AssortIcon } from "#parts/special";

import { page } from "$app/state";
import type { Path } from "$app/types";


let data = $derived(page.data);

interface Breadcrumb {
	title: string
	intern: Path
}

let breadcrumbs = $derived.by(() => {
	let out: Breadcrumb[] = [];
	let current: Path = `${BASE}` as Path;

	let frags = data.destination.split("/");

	for (let frag of frags) {
		current += `/${frag}`;
		out.push({ title: frag, intern: current as Path });
	}

	return out;
});

</script>


<ul class="breadcrumbs">
	<a href="{BASE}/">
		<AssortIcon size={20} colour="#ff0090" />
	</a>

	{#each breadcrumbs as { title, intern }}
		<span class="separator"> › </span>

		<li>
			<a href={intern}>{title}</a>
		</li>
	{/each}
</ul>


<style lang="scss">

ul.breadcrumbs {
	list-style: none;
	display: flex;
	flex-flow: row wrap;

	li {
		@include font-ui;
		
		a {
			@include link;
		}
	}
}

span.separator {
	margin: 0 0.5rem;
	@include font-ui;
	color: rgb(white, 50%);
}

</style>
