<!--
  The Wall of Deals. On top what Markus sold last night and wants a word on,
  once a day (engine/sales.js); under it the deals of the days before with what
  became of them, by the answer Müller gave, and the old successes. One entry
  follows Markus' standing with Müller, another one today's story flag.

  In the week of the audit the wall is blacked out, badly: the text is still
  there, in ink on ink, and shows as soon as somebody marks it.

  The data says which tone and which drawing, the component what that looks like.
-->
<script>
    import { intranetPages } from '../../engine/intranet_pages.js';
    import { portalPicture } from '../../engine/portal.js';
    import { CLEARANCES, CLEAR_GIVES } from '../../engine/sales.js';
    import { engine } from '../../engine.js';
    import ItemValues from '../ItemValues.svelte';

    const sales = $derived(intranetPages()?.sales ?? null);
    const page  = $derived(sales?.page ?? null);
    const today = $derived(sales?.today ?? null);
    const deals = $derived([sales?.extra, sales?.phoenix].filter(Boolean)
        .map(d => ({ key: d.customer, ...d, rows: d.rows.map((r, n) => ({ ...r, secret: n === 0 })) })).concat(sales?.wall ?? []));
    const blot  = $derived({ 'gc-blot': sales?.blots });

    // Whole class names, mapped from a key.
    const TONES = { signed: 'gc-warn', good: 'gc-good', pilot: 'gc-who', bad: 'gc-bad', dead: 'gc-neutral' };
</script>

{#if page}
<h1 class="gc-title">{page.title}</h1>
<p class="gc-lead">{page.subtitle} <b>{page.leaderLabel}: {page.leader}</b></p>

<section class="gc-box gc-amber" style="margin-bottom: 0.75rem">
    <h2>{page.signTitle}</h2>
    <div class="gc-in">
        <p class="gc-small">{page.signText}</p>
        <div class="gc-row">
            <img class="gc-pic" src={portalPicture(today.pic)} alt="">
            <div class="gc-lines">
                <h3>{today.product}</h3>
                <p>{page.customerLabel} {today.customer}</p>
                <p><b>{page.promiseLabel}</b> {today.promise}</p>
                <p><b>{page.noteLabel}</b> "{today.note}"</p>
            </div>
        </div>
        {#if today.said}
            <p class="gc-mine">{today.ask} – {page.clear[today.said]}.</p>
            <p class="gc-reply"><b>{page.replyLabel}</b> "{today.reply}"</p>
            <div class="gc-gives"><ItemValues item={{ use: CLEAR_GIVES[today.said] }} small /></div>
        {:else}
            <p><b>{today.ask}</b></p>
            <div class="gc-row" style="flex-wrap: wrap">
                {#each CLEARANCES as answer (answer)}
                    <button type="button" class="gc-btn" disabled={!engine.portalClears(answer)} onclick={() => engine.portalClear(answer)}>{page.clear[answer]}</button>
                {/each}
            </div>
            <p class="gc-note">{page.signNone}</p>
        {/if}
    </div>
</section>

<ul class="gc-cards" style="grid-template-columns: repeat(auto-fill, minmax(min(100%, 25rem), 1fr))">
    {#each deals as deal (deal.key)}
        <li class="gc-card">
            <div class="gc-row">
                <img class="gc-pic" src={portalPicture(deal.pic)} alt="">
                <div>
                    <h3>{page.customerLabel} <span class={blot}>{deal.customer}</span></h3>
                    <p>{page.productLabel} "{deal.product}"</p>
                    <span class="gc-badge {TONES[deal.tone] ?? TONES.dead}">{deal.badge}</span>
                </div>
            </div>
            {#each deal.rows as row (row.label)}<p><b>{row.label}</b> <span class={[row.secret && blot]}>{row.text}</span></p>{/each}
        </li>
    {/each}
</ul>
{/if}
