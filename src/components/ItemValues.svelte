<!--
  What an item does to the bars: the icon the bar has, its name and the number,
  green for what helps and red for what it costs (8.1). A band under the picture
  on the sheet (ItemFacts), or `small` in the line under an answer (Markus'
  cupboard). Only a third of the things move a bar, and only they have one: with
  a band on every sheet nothing would stand out any more.

  Spans alone, because an answer is a button.
-->
<script>
    import { state as game } from '../engine/engine_state.svelte.js';
    import { t } from '../i18n/i18n.svelte.js';
    import { valuesOf, signed } from '../engine/item_values.js';

    let { item, small = false } = $props();
    const values = $derived(valuesOf(item));
</script>

{#if values.length}
    <span class={['values', small ? 'small' : 'band', game.stageLive ? 'px' : 'classic']}>
        {#each values as { key, name, img, v } (key)}
            <span class={['value', v < 0 ? 'helps' : 'costs']}><img src={img} alt=""><span>{t(name)}</span> <b>{signed(v)}</b></span>
        {/each}
    </span>
{/if}

<style>
    .value { display: flex; align-items: center; white-space: nowrap; color: #dfe5f0; line-height: 1; }
    .value img { flex: none; object-fit: contain; }
    .helps b { color: #7ee29a; }
    .costs b { color: #ff9a8c; }
    /* Two side by side, or one below the other where the names are long and the
       window narrow: a cell never shrinks below its line. It hangs on the
       picture, so it takes back the sheet's distance between two things. */
    .band { flex: none; display: flex; flex-wrap: wrap; gap: 1px; margin-top: calc(var(--gap, 0px) * -1); background: #46506b; }
    .band .value { flex: 1 1 40%; justify-content: center; gap: 0.5rem; padding: 0.5rem 0.375rem 0.5625rem; background: #232a3d; font-size: 0.9375rem; }
    .band img { width: 1.625rem; height: 1.625rem; }
    .band b { font-size: 1.1875rem; }
    .band.px { gap: 4px; margin: calc(4px - var(--gap, 0px)) 4px 0; font-family: var(--px-font); background: #14141f; box-shadow: 0 0 0 4px #14141f; }
    .band.px b { font-size: 1.375rem; }
    .band.classic { border-radius: 0 0 6px 6px; overflow: hidden; }

    .small { display: inline-flex; flex-wrap: wrap; gap: 0.125rem 0.75rem; margin: 0.125rem 0.5rem 0.125rem 0; vertical-align: middle; }
    .small .value { gap: 0.3125rem; font-size: 0.875rem; }
    .small img { width: 1.125rem; height: 1.125rem; }
</style>
