<!-- @component `<Search>`

A search bar which can expand to show search filters.
-->

<script lang="ts">

import { FrozenWeightedList } from "@sup2.0/weighted-list";

import type { SearchFilter } from "#scripts/search-filter.svelte.ts";

import { onMount } from "svelte";
import { slide } from "svelte/transition";
import { expoInOut } from "svelte/easing";


interface Props {
  filters: SearchFilter
  open?: boolean
  placeholder?: string
}

let {
	filters = $bindable(),
	open = $bindable(false),
	placeholder = "Search",
}: Props = $props();


let self: HTMLInputElement;

const PLACEHOLDERS = new FrozenWeightedList(
	[20, "Search"],
	[5,  "Where to today?"],
	[5,  "Where to next?"],
	[1,  "Deeper into the wormhole we go..."],
);

onMount(() => {
	placeholder = PLACEHOLDERS.sample_value() ?? "Search";
	self?.focus();
})

</script>


<search>
	<div class="upper">
		<input type="search"
			bind:this={self}
			bind:value={filters.query}
			{placeholder}
		/>

		<button class:current={open} onclick={() => open = !open}> Filters </button>
	</div>

	{#if open}
		<aside transition:slide={{ duration: 1000, easing: expoInOut }}>
			<table><tbody>
				<tr>
					<th> Layout </th>
					<td>
						<button class:enabled={filters.view === "list"}
							onclick={() => filters.view = "list"}
						> List </button>

						<button class:enabled={filters.view === "grid"}
							onclick={() => filters.view = "grid"}
						> Grid </button>
					</td>
				</tr>
				<tr>
					<th> Show </th>
					<td>
						<button class:enabled={filters.show_descriptions}
							onclick={() => filters.show_descriptions = !filters.show_descriptions}
						> Description </button>

						<button class:enabled={filters.show_tags}
							onclick={() => filters.show_tags = !filters.show_tags}
						> Tags </button>
					</td>
				</tr>
			</tbody></table>
		</aside>
	{/if}
</search>


<style lang="scss">

search {
	position: sticky;
	top: 2rem;
	backdrop-filter: blur(16px);
}

.upper {
	display: flex;
	flex-flow: row nowrap;
	align-items: stretch;
	gap: 0.5rem;

	input[type='search'] {
		appearance: none;
		width: 60vw;
		min-width: 30rem;
		max-width: 80rem;
		padding: 0.5rem 1rem;

		@include font-body;
		color: white;
		font-size: 100%;
		background: rgb(white, 20%);
		border: none;
		border-radius: $border-radius;
		outline: none;
		transition: all 0.16s ease-out;

		&::placeholder {
			color: rgb(white, 50%);
			transition: all 0.16s ease-out;
		}

		&:hover, &:focus-visible {
			background: rgb(white, 30%);
		}
		&:hover::placeholder {
			color: rgb(white, 80%);
		}

		&::-webkit-search-cancel-button {
			display: none;
		}
	}

	button {
		padding: 0.5rem 1rem;
		@include font-ui;
		color: white;
		@include card("light");
		font-size: 100%;
		@include outline-when-focused;
		outline: none;

		&.current {
			background: rgb(white, 40%);
		}

		&:hover, &:focus-visible {
			cursor: pointer;
		}
	}
}

aside {
	padding-top: 1rem;
	padding-bottom: 0.5rem;

	tr th, tr td {
		padding-top: 0.25rem;
		padding-bottom: 0.25rem;
	}

	th {
		padding-left: 1rem;
		padding-right: 1rem;
		@include font-head;
		font-weight: normal;
		text-align: start;
	}

	button {
		margin: 0 0.15rem;
		padding: 0.5rem 1rem;
		@include font-ui;
		color: white;
		@include card("light");
		font-size: 100%;
		@include outline-when-focused;

		&.enabled {
			background: rgb(white, 40%);
		}

		&:hover, &:focus-visible {
			cursor: pointer;
		}
	}
}

</style>
