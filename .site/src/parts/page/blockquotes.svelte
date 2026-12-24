<!-- @component `<Blockquotes>`

Alert blocks for page flags, placed before the main content of a page.
-->

<script lang="ts">

interface Props {
	data: App.PageData
}

let { data }: Props = $props();

</script>


{#if data.flags?.includes("dev")}
	<blockquote class="gfm-alert dev">
		<h4 class="gfm-alert-indicator"> UNDER DEVELOPMENT </h4>
		<p> This page is <strong>currently unfinished</strong>! Maybe I’ll finish it in future, if I have time... </p>
	</blockquote>
{/if}

{#if data.flags?.includes("depr")}
	<blockquote class="gfm-alert depr">
		<h4 class="gfm-alert-indicator"> DEPRECATED </h4>
		<p> This page is <strong>deprecated</strong>, and is awaiting a renovation! </p>
	</blockquote>
{/if}

{#if data.flags?.includes("archive")}
	<blockquote class="gfm-alert archive">
		<h4 class="gfm-alert-indicator"> ARCHIVED </h4>
		<p> The content in this page is out-of-date, but I’ve left it here for archive purposes. </p>
	</blockquote>
{/if}


<style lang="scss">

blockquote {
	$col: var(--colour, white);
	border-left: 1px solid $col;
	
	h4.gfm-alert-indicator {
		margin: 1rem 0;
		color: $col;
		font-size: 90%;
		font-weight: normal;
	}
}

.dev {
	--colour: #{$cyan};
	background: colour.change($cyan, $alpha: 0.4);
}

.depr {
	--colour: #{$red};
	background: rgb(black, 25%);
}

.archive {
	--colour: #{$col-assort-light};
	background: rgb(grey, 25%);
}

</style>
