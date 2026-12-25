<!--
  The faces at the team button and at the backpack: Gabi, Markus, and Egon
  while he takes stock. In the classic look a line of the side panel between
  the two of them; in the pixel look one hangs from the tool at the top right
  and the other stands on the strip at the foot, each where its thing is.
-->
<script>
    import { state as game } from '../engine/engine_state.svelte.js';
    import { facesAt } from '../engine/favour_view.js';
    import FavourFaces from './FavourFaces.svelte';
    import FavourFace from './FavourFace.svelte';

    const team = $derived(facesAt('team'));
    const bag = $derived(facesAt('backpack'));
    // The phone comes in at the side when it has something to say, over both
    // places.
    const free = $derived(!game.phone.open && !game.phone.notification);

    // Under the team button, wherever the tools put it: a found window or the
    // radio moves it along.
    let x = $state(0);
    const under = () => {
        const button = document.getElementById('btn-team'), tools = document.getElementById('panel-tools');
        const measure = () => { const r = button.getBoundingClientRect(); x = r.left + r.width / 2; };
        const watch = new ResizeObserver(measure);
        watch.observe(tools);
        addEventListener('resize', measure);
        measure();
        return () => { watch.disconnect(); removeEventListener('resize', measure); };
    };
</script>

{#if game.stageLive}
    {#if team.length && free}<div id="px-team-face" {@attach under} style="left: {x}px"><FavourFaces spot="team" /></div>{/if}
    {#if bag.length && free}<div id="px-bag-face"><FavourFaces spot="backpack" /></div>{/if}
{:else if team.length || bag.length}
    <div class="hidden lg:flex flex-wrap gap-2 mb-2 shrink-0">
        {#each [...team, ...bag] as face (face.key)}<FavourFace {face} />{/each}
    </div>
{/if}
