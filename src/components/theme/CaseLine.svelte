<!--
  One case of a theme week (8.3): its picture, what it was and what he said, and
  on the right the stamp or the amount. In the folder each lies on a card of its
  own, on the last sheet they stand as a list; the line itself is the same, and
  the element around it (an li) lays it out.
-->
<script>
    import { state as game } from '../../engine/engine_state.svelte.js';
    import { renderRecipe } from '../../engine/recipe.js';
    import { euros } from '../../engine/theme_folder.js';
    import { tf } from '../../i18n/i18n.svelte.js';

    let { row } = $props();
</script>

<img src={row.pic} alt="" width="52" height="52">
<div class="what">
    <p class="name">{renderRecipe(row.name)}</p>
    {#if row.traits}<p class="said">{row.traits.map(renderRecipe).join(' · ')}</p>{/if}
    {#if row.answer}<p class={['said', row.traits && row.given]}>{#if row.traits && row.given}<i aria-hidden="true"></i>{/if}{renderRecipe(row.answer)}</p>{/if}
</div>
{#if row.stamp}<span class={['stamp', { good: row.good, px: game.stageLive }]}>{renderRecipe(row.stamp)}</span>{/if}
{#if row.amount != null}<span class="amount">{tf('folder.euros', { n: euros(row.amount) })}</span>{/if}

<style>
    img { flex: none; width: 3.25rem; height: 3.25rem; padding: 0.25rem; background: #cfe0e6; }
    /* The words first: where the sheet is narrow, the stamp goes under them. */
    .what { flex: 1 1 7.5rem; min-width: 0; overflow-wrap: break-word; }
    .name { color: #1b2338; font-weight: 800; line-height: 1.25; }
    .said { display: flex; align-items: center; gap: 0.375rem; color: #475069; font-size: 0.875rem; }
    i { flex: none; width: 0.875rem; height: 0.875rem; background: var(--badge); box-shadow: 0 0 0 1px rgb(20 20 31 / 0.6); }
    .gold { --badge: #f2b705; } .blue { --badge: #3f7fd0; } .yellow { --badge: #ffee6b; }
    .stamp { flex: none; margin-left: auto; padding: 0.1875rem 0.5rem 0.25rem; border: 3px solid currentcolor; color: #a3262c; font-size: 0.8125rem; font-weight: 800; line-height: 1.1; rotate: -4deg; }
    .stamp.good { color: #1c6b3c; }
    .stamp.px { font: 700 1rem/1 var(--px-font); }
    .amount { flex: none; font-variant-numeric: tabular-nums; font-weight: 800; color: #1b2338; }
</style>
