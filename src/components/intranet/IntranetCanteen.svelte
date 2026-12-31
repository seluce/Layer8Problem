<!--
  The canteen's page: the plan of the week, today's row marked, the notice from
  Egon, and stars for the meal, of which nothing comes. The dishes are always the
  same, what the kitchen says about them follows the motto of the week.
-->
<script>
    import { intranetPages } from '../../engine/intranet_pages.js';
    import { engine } from '../../engine.js';

    const data    = $derived(intranetPages());
    const canteen = $derived(data?.canteen ?? null);
    const page    = $derived(canteen?.page ?? null);
    const words   = $derived(data?.words.page ?? null);
</script>

{#if page}
<h1 class="gc-title">{page.title}</h1>
<p class="gc-lead"><b>{canteen.service.label}</b> — {canteen.service.note} {canteen.done ?? ''}</p>
{#if canteen.motto}<p class="gc-reply" style="margin-bottom: 0.75rem">{canteen.motto}</p>{/if}

<div class="gc-cols">
    <ul class="gc-menu">
        {#each [...canteen.menu, page.saturday] as row (row.id)}
            <li class={[{ 'gc-today': row.id === canteen.today }]}>
                <div><h3>{row.day}</h3><span class="gc-small">{row.id === canteen.today ? page.todayLabel : row.sub ?? ''}</span></div>
                <p><span class="gc-small">{page.classicLabel}</span><br><b>{row.classic.name}</b><br>{row.classic.note}</p>
                <p><span class="gc-small">{page.veggieLabel}</span><br><b>{row.veggie.name}</b><br>{row.veggie.note}</p>
                {#if row.saved}<p class="gc-saved">{row.saved}</p>{/if}
            </li>
        {/each}
    </ul>

    <div>
        <section class="gc-box gc-amber">
            <h2>{words.rateTitle}</h2>
            <div class="gc-in">
                <div class="gc-stars">
                    {#each [1, 2, 3, 4, 5] as n (n)}
                        <button type="button" class={[{ 'gc-lit': n <= (data.rating?.stars ?? 0) }]} disabled={!!data.rating} aria-label={`${n}/5`} onclick={() => engine.portalRate(n)}>{n <= (data.rating?.stars ?? 0) ? '★' : '☆'}</button>
                    {/each}
                </div>
                {#if data.rating}<p class="gc-reply">{data.rating.text}</p><p class="gc-small">{words.rateDone}</p>{/if}
            </div>
        </section>
        <section class="gc-box gc-red">
            <h2>{page.hygieneTitle}</h2>
            <div class="gc-in gc-row">
                <img class="gc-face" src="assets/img/chars/egon.webp" alt="">
                <div><p>{canteen.hygiene ?? page.hygieneFallback}</p></div>
            </div>
        </section>
    </div>
</div>
{/if}
