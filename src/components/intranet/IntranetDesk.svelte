<!--
  Self-service: a room for half an hour, a ticket to himself, and the vote for
  the employee of the month. What each does is engine/portal.js, what it costs
  stands beside it.
-->
<script>
    import { intranetPages } from '../../engine/intranet_pages.js';
    import { TICKET_GIVES } from '../../engine/portal.js';
    import { engine } from '../../engine.js';
    import { t, tf, tree, language } from '../../i18n/i18n.svelte.js';
    import ItemValues from '../ItemValues.svelte';

    let { about } = $props();

    const data  = $derived(intranetPages());
    const words = $derived(data?.words.page ?? null);
    const serves = $derived(!!data && engine.portalServes());
    const takes  = $derived(!!data && engine.portalTakes());
    // What he agreed to in the last development talk, and how it stands.
    const goal   = $derived.by(() => {
        const stand = engine.talkGoal();
        if (!stand) return null;
        const v = (stand.of === 'sum' ? stand.n : stand.a).toLocaleString(language(), { maximumFractionDigits: 1 });
        // i18n-uses: talk.desk.mean, talk.desk.sum, talk.desk.bar
        return { ...stand, name: tree().talk?.goals[stand.id].name, said: tf(`talk.desk.${stand.of}`, { n: v, d: stand.d }) };
    });
    const shut   = $derived(!serves ? words?.locked : !takes ? words?.full : null);
</script>

{#if data}
<h1 class="gc-title">{words.deskTitle}</h1>
<p class="gc-lead">{words.deskIntro}</p>
<div class="gc-cols" style="grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr))">
    <section class="gc-box">
        <h2>{words.roomTitle}</h2>
        <div class="gc-in">
            <p>{words.roomText}</p>
            {#if data.room}
                <p class="gc-reply">{data.room.over ? words.roomOver : words.roomDone.replace('{time}', data.room.until)}</p>
                <p>{data.room.done}</p>
            {:else}
                <p class="gc-small">{shut ?? `${words.costs.ticket}. ${words.once}`}</p>
            <table class="gc-table"><tbody>
                {#each data.rooms as r (r.id)}
                    <tr class={[{ 'gc-mine': r.id === about }]}>
                        <th scope="row">{r.name}<br><span class="gc-small" style="font-weight: 400">{r.note}</span></th>
                        <td style="text-align: right">
                            {#if r.taken}<span class="gc-bad">{words.roomBusy}</span>
                            {:else}<button type="button" class="gc-btn" disabled={!!shut} onclick={() => engine.portalRoom(r.id)}>{words.roomBook}</button>{/if}
                        </td>
                    </tr>
                {/each}
            </tbody></table>
            {/if}
        </div>
    </section>

    <div>
    <section class="gc-box gc-amber">
        <h2>{words.ticketTitle}</h2>
        <div class="gc-in">
            <p>{words.ticketText}</p>
            {#if data.ticket}
                <p class="gc-reply">{words.ticketDone}</p>
                <p>{data.ticket.r}</p>
                <div class="gc-gives"><span>{words.costs.ticket}</span><ItemValues item={{ use: { b: TICKET_GIVES.b } }} small /></div>
            {:else}
                <p class="gc-small">{shut ?? `${words.costs.ticket}. ${words.once}`}</p>
                <div class="gc-answers">
                    {#each data.tickets as x (x.id)}
                        <button type="button" class="gc-btn" disabled={!!shut} onclick={() => engine.portalTicket(x.id)}>{x.t}</button>
                    {/each}
                </div>
            {/if}
        </div>
    </section>

    {#if goal}
    <section class="gc-box">
        <h2>{t('talk.desk.title')}</h2>
        <div class="gc-in">
            <p><b>{goal.name}</b></p>
            {#if goal.d}
                <p class="gc-reply">{t(goal.met ? 'talk.desk.on' : 'talk.desk.off')}</p>
                <p>{goal.said}</p>
            {:else}<p>{t('talk.desk.none')}</p>{/if}
            <p class="gc-small">{t('talk.desk.next')}</p>
        </div>
    </section>
    {/if}
    </div>

    <section class="gc-box gc-green">
        <h2>{words.nomineeTitle}</h2>
        <div class="gc-in">
            <p>{words.nomineeText}</p>
            {#if data.nominee}
                <p class="gc-reply">{words.nomineeDone.replace('{name}', data.nominee)}</p>
            {:else}
                {#each data.nominees as n (n.id)}
                    <div class="gc-row" style="align-items: center">
                        <img class="gc-face gc-tiny" src={n.face} alt="">
                        <div><b>{n.name}</b></div>
                        <button type="button" class="gc-btn" disabled={!serves} aria-label={`${words.nominee}: ${n.name}`} onclick={() => engine.portalNominate(n.id)}>{words.nominee}</button>
                    </div>
                {/each}
            {/if}
        </div>
    </section>
</div>
{/if}
