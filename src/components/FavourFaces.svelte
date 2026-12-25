<!--
  The faces at one display, or on a phone all of them in one row under the
  status boxes: there the displays stand a screen away from what is played,
  and a face beside the backpack would never be seen.
-->
<script>
    import { state } from '../engine/engine_state.svelte.js';
    import { facesAt, favourFaces } from '../engine/favour_view.js';
    import FavourFace from './FavourFace.svelte';

    let { spot = null } = $props();
    const faces = $derived(spot ? facesAt(spot) : favourFaces());
</script>

{#if faces.length && state.stageLive && spot}
    <span class="px-hangs">{#each faces as face (face.key)}<FavourFace {face} />{/each}</span>
{:else if faces.length && !state.stageLive && spot}
    {#each faces as face (face.key)}<FavourFace {face} />{/each}
{:else if faces.length && !state.stageLive}
    <div class="lg:hidden flex flex-wrap gap-2 mb-3">{#each faces as face (face.key)}<FavourFace {face} named />{/each}</div>
{/if}
