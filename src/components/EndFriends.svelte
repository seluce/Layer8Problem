<!--
  Who did him a favour in the run that is over, and who settled an account:
  side by side on the time card, with their faces. Ids in, names out, so it
  follows a language switch. The week's film says the same in its credits;
  the classic look has no film, and a day no credits.
-->
<script>
    import { state as game } from '../engine/engine_state.svelte.js';
    import { personOf } from '../engine/favour_view.js';
    import { tf } from '../i18n/i18n.svelte.js';

    /** @type {{ friends: { helped: string[], hurt: string[] } | null }} */
    let { friends } = $props();

    // i18n-uses: end.helped, end.helpedMany, end.hurt, end.hurtMany
    const rows = $derived(['helped', 'hurt'].map(kind => ({ kind, ids: friends?.[kind] ?? [] })).filter(r => r.ids.length));
    const says = ({ kind, ids }) => tf(`end.${kind}${ids.length > 1 ? 'Many' : ''}`, { names: ids.map(id => personOf(id)?.name).join(', ') });
</script>

{#if rows.length}
    <div class={['folk', { px: game.stageLive }]}>
        {#each rows as row (row.kind)}
            <p><span class="faces">{#each row.ids as id (id)}<img src={personOf(id)?.img} alt="">{/each}</span><span class={row.kind}>{says(row)}</span></p>
        {/each}
    </div>
{/if}

<style>
    .folk { flex: none; display: flex; flex-wrap: wrap; gap: 0.625rem 1.5rem; padding-top: 0.875rem; border-top: 1px solid #c9bb95; font-size: 0.875rem; line-height: 1.25; }
    .folk.px { border-top: 4px solid #d5c8a5; }
    p { min-width: 0; display: flex; align-items: center; gap: 0.5625rem; }
    .faces { flex: none; display: flex; gap: 0.375rem; padding: 3px; }
    img { width: 2.25rem; height: 2.25rem; object-fit: cover; border-radius: 999px; background: #38506f; }
    .px img { border-radius: 0; box-shadow: 0 0 0 3px #14141f; }
    .helped, .hurt { min-width: 0; font-weight: 700; }
    .helped { color: #23693a; }
    .hurt { color: #a5211a; }
    @media (min-width: 1025px) and (max-height: 820px) {
        .folk { padding-top: 0.5rem; }
        img { width: 1.875rem; height: 1.875rem; }
    }
</style>
