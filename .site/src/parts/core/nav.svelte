<!-- @component `<Nav>`

-->

<script lang="ts">

import { BASE } from "#src/site";

import NavLink from "./nav.link.svelte";

</script>


<nav>
	<section id="top">
		<a class="assort" href="{BASE}/">
			Assort
		</a>
		<a class="sup" href="https://sup2point0.github.io">
			by <span>Sup#2.0</span>
		</a>
	</section>

	<section>
		<h2> Explore </h2>
		<NavLink text="home"     intern=""         hover="Where it all begins" />
		<NavLink text="recent"   intern="recent"   hover="Explore newly released pages" />
		<NavLink text="featured" intern="featured" hover="Explore my favourite pages" />
		<NavLink text="contents" intern="contents" hover="Explore all the pages" />
		<NavLink text="FAQ"      intern="info/faq" hover="Fervently Acquired Questions" />
	</section>

	<section>
		<h2> Creatives </h2>
		<NavLink text="dev"      intern="dev"      hover="Software Development" />
		<NavLink text="writing"  intern="writing"  hover="Writing Pieces" />
		<NavLink text="poetry"   intern="poetry"/>
		<NavLink text="graphics" intern="graphics" hover="Graphic Design" />
		<NavLink text="lists"    intern="lists" />
	</section>

	<section>
		<h2> Realms </h2>
		<NavLink text="affine" intern="affine" hover="Magic">
			<NavLink text="affinities" intern="affine/affinities" />
			<NavLink text="spells"     intern="affine/spells" />
		</NavLink>
		<NavLink text="Ascense" intern="ascense" hover="Fictional Elements">
			<NavLink text="elements"  intern="ascense/elements" />
			<NavLink text="compounds" intern="ascense/compounds" />
		</NavLink>
		<NavLink text="kenzokinetics" intern="kenzokinetics" />
		<NavLink text="xeriqui" intern="xeriqui" />
	</section>

	<section>
		<h2> Franchises </h2>
		<NavLink text="Yu-Gi-Oh!" intern="yugioh">
			<NavLink text="archetypes" intern="yugioh/archetypes" />
			<NavLink text="decks" intern="yugioh/decks" />
			<NavLink text="cards" intern="yugioh/cards" />
			<NavLink text="lore" intern="yugioh/lore" />
			<NavLink text="thoughts" intern="yugioh/thoughts" />
		</NavLink>
		<NavLink text="Blood on the Clocktower" intern="botc">
			<NavLink text="homebrew characters" intern="botc/characters">
				<NavLink text="townsfolk" intern="botc/townsfolk" />
				<NavLink text="outsiders" intern="botc/outsiders" />
				<NavLink text="minions" intern="botc/minions" />
				<NavLink text="demons" intern="botc/demons" />
				<NavLink text="travellers" intern="botc/travellers" />
			</NavLink>
			<NavLink text="scripts" intern="botc/scripts" />
		</NavLink>
		<NavLink text="AirAttack 3" intern="air-attack-3">
			<NavLink text="planes" intern="air-attack-3/planes" />
		</NavLink>
		<NavLink text="Asphalt Fantasy" intern="games/asphalt-fantasy" />
		<NavLink text="Plants vs Zombies 2" intern="games/pvz2" />
		<!-- <NavLink text="Soul Knight" intern="games/soul-knight" /> -->
		<NavLink text="Ultraman" intern="ultraman" />
		<!-- <NavLink text="diep.2.io" intern="diep2io" /> -->
	</section>

	<!-- <section>
		<h2> Archives </h2>
		<NavLink text="Monkeyopolis Times" intern="mkt">
			<NavLink text="editions" intern="mkt/editions" />
			<NavLink text="articles" intern="mkt/articles" />
			<NavLink text="ads" intern="mkt/ads" />
		</NavLink>
		<NavLink text="corporations" intern="corps" />
	</section> -->
	
	<section>
		<h2> Meta </h2>
		<NavLink text="synopsis" intern="info/synopsis" hover="What is Assort?" />
		<!-- <NavLink text="decoded"  intern="info/decoded" hover="Lessons and learnings from Assort" /> -->
		<NavLink text="genAI"    intern="info/ai" hover="Generative AI statement" />
		<NavLink text="licence"  intern="info/licence" hover="CC BY-SA 4.0" />
		<NavLink text="stats"    intern="info/stats" hover="Stats for nerds" />
		<NavLink text="sup"      intern="sup" hover="??" debug />
	</section>
</nav>


<style lang="scss">

nav {
	width: 16vw;
	min-width: 12em;
	max-width: 20em;
	min-height: 80vh;
	max-height: max-content;
	padding: 1rem 0.5rem;
	background: rgb(white, 20%);
}

section {
	margin-bottom: 1.5rem;
	display: flex;
	flex-flow: column nowrap;

	h2 {
		margin-left: 0.6rem;
		margin-bottom: 0.25rem;
		@include font-head;
		color: $yellow;
		font-size: 120%;
		font-weight: 300;
	}
}

section#top {
	text-align: center;

	a.assort {
		@include font-fun;
		color: $col-assort-light;
		font-size: 250%;
		text-decoration: none;
	}

	a.sup {
		margin-top: -0.25rem;
		@include font-fun;
		color: rgb(white, 50%);
		font-size: 100%;
		text-decoration: none;

		span {
			color: white;
		}
	}
}

</style>
