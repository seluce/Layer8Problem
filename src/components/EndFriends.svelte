<!--
  Who did him a favour in the run that is over, and who settled an account:
  side by side under the figures, with their faces. Ids in, names out, so it
  follows a language switch. The week's film says the same in its credits;
  the classic look has no film, and a day no credits.
-->
<script>
    import { personOf } from '../engine/favour_view.js';
    import { tf } from '../i18n/i18n.svelte.js';

    /** @type {{ friends: { helped: string[], hurt: string[] } | null }} */
    let { friends } = $props();

    // i18n-uses: end.helped, end.helpedMany, end.hurt, end.hurtMany
    const rows = $derived(['helped', 'hurt'].map(kind => ({ kind, ids: friends?.[kind] ?? [] })).filter(r => r.ids.length));
    // two of a kind have room beside the others, more need the whole line
    const beside = $derived(rows.length > 1 && rows.every(r => r.ids.length < 3));
    const says = ({ kind, ids }) => tf(`end.${kind}${ids.length > 1 ? 'Many' : ''}`, { names: ids.map(id => personOf(id)?.name).join(', ') });
</script>

{#if rows.length}
    <div class={['my-3 grid gap-x-4 gap-y-2 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-left text-xs', { 'sm:grid-cols-2': beside }]}>
        {#each rows as row (row.kind)}
            <div class="flex min-w-0 items-center gap-2">
                <span class="flex shrink-0 gap-1">
                    {#each row.ids as id (id)}<img src={personOf(id)?.img} alt="" class="h-7 w-7 rounded-full bg-slate-700 object-cover">{/each}
                </span>
                <span class="min-w-0 leading-snug {row.kind === 'helped' ? 'text-emerald-300' : 'text-red-300'}">{says(row)}</span>
            </div>
        {/each}
    </div>
{/if}
