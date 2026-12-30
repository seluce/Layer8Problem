<!--
  The Wall of Deals. The extra entry follows Markus' standing with Müller, the
  cancelled recurring meeting today's story flag; then the printed wall.

  The data says which tone and which drawing, the component what that looks like.
-->
<script>
    import { intranetPages } from '../../engine/intranet_pages.js';
    import { portalPicture } from '../../engine/portal.js';

    const pages = $derived(intranetPages());
    const page  = $derived(pages?.sales?.page ?? null);
    const deals = $derived([pages?.sales?.extra, pages?.sales?.phoenix, ...(page?.deals ?? [])].filter(Boolean));

    // Whole class names, mapped from a key.
    const TONES = { signed: 'gc-warn', good: 'gc-good', pilot: 'gc-who', bad: 'gc-bad', dead: 'gc-neutral' };
</script>

{#if page}
<h1 class="gc-title">{page.title}</h1>
<p class="gc-lead">{page.subtitle} <b>{page.leaderLabel}: {page.leader}</b></p>
<ul class="gc-cards" style="grid-template-columns: repeat(auto-fill, minmax(min(100%, 25rem), 1fr))">
    {#each deals as deal (deal.customer)}
        <li class="gc-card">
            <div class="gc-row">
                <img class="gc-pic" src={portalPicture(deal.pic)} alt="">
                <div>
                    <h3>{page.customerLabel} {deal.customer}</h3>
                    <p>{page.productLabel} "{deal.product}"</p>
                    <span class="gc-badge {TONES[deal.tone] ?? TONES.dead}">{deal.badge}</span>
                </div>
            </div>
            {#each deal.rows as row (row.label)}<p><b>{row.label}</b> {row.text}</p>{/each}
        </li>
    {/each}
</ul>
{/if}
