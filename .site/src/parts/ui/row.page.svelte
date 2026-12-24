<!-- @component `<PageRow>`

-->

<script lang="ts">

import type { SearchFilter } from "#scripts/search-filter.svelte.ts";
import { SITE, BASE } from "#src/site";

import { slide, fade } from "svelte/transition";
import { expoInOut } from "svelte/easing";


interface Props {
  page: App.PageData
  filters: SearchFilter
}

let { page, filters }: Props = $props();

</script>


<a href="{BASE}/{page.destination}">
	<div class="left">
		<h3> {@html page.heading} </h3>

		{#if !(filters?.show_descriptions === false)}
			<p transition:slide={{ duration: 1000, easing: expoInOut }}>
				{@html page.description}
			</p>
		{/if}
	</div>

	<div class="right">
		{#if !(filters?.show_tags === false)}
			{#each page.tags ?? [] as tag}
				<span class="tag" transition:fade={{ duration: 1000, easing: expoInOut }}>
					{SITE.tags[tag]?.title ?? tag}
				</span>
			{/each}
		{/if}
	</div>
</a>


<style lang="scss">

a {
	max-width: 50rem;
	padding: 0.5rem 1rem;
	display: flex;
	flex-flow: row wrap;
	justify-content: space-between;
	align-items: start;
	gap: 2rem;
	@include card("dark");
	text-decoration: none;
}

.left {
	flex: 2;
	max-width: max-content;

	h3 {
		margin: 0;
		@include font-ui;
		color: white;
		font-size: 125%;
	}

	p {
		margin: 0;
		@include font-body;
		color: rgb(white, 40%);
		font-size: 90%;
		text-shadow: none;
	}
}

.right {
	flex: 1;
	max-width: max-content;
	display: flex;
	flex-flow: row wrap;
	justify-content: end;
	gap: 0.5rem;

	.tag {
		min-width: max-content;
		padding: 0.2rem 0.75rem 0.3rem;
		@include font-ui;
		color: white;
		font-size: 90%;
		text-decoration: none;
		background: $col-line;
		border-radius: $border-radius;
		transition: all 0.12s ease-out;
	}
}

</style>
