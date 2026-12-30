<!--
  The legal page. The version number climbs with every workday started, while
  the extra clauses replace one another at fixed thresholds: the better joke is
  a document that is amended all the time without anyone learning what changed.
-->
<script>
    import { intranetPages } from '../../engine/intranet_pages.js';

    const legal = $derived(intranetPages()?.impressum ?? null);
    const page  = $derived(legal?.page ?? null);

    // Whole class names, mapped from a key in the data file.
    const TONES = { slate: '', red: 'gc-bad', blue: 'gc-who', amber: 'gc-warn', purple: 'gc-pinkish' };

    const versionLine = $derived((page?.versionLine ?? '')
        .replace('{version}', legal?.version ?? '').replace('{note}', legal?.note ?? ''));
</script>

{#if page}
<div class="gc-sheet gc-narrow">
    <div>
        <h1 class="gc-title">{page.title}</h1>
        <p class="gc-small">{page.subtitle}</p>
    </div>
    {#each page.sections as section (section.title)}
        <section>
            <h2 class={TONES[section.tone] ?? ''}>{section.title}</h2>
            {#if section.block}<p class="gc-mono">{#each section.block as line, i (i)}{line}<br>{/each}</p>{/if}
            {#each section.paragraphs ?? [] as paragraph, i (i)}<p>{paragraph}</p>{/each}
            {#if section.lead}<p>{section.lead}</p>{/if}
            {#if section.items}<ul>{#each section.items as item, i (i)}<li>{item}</li>{/each}</ul>{/if}
        </section>
    {/each}
    {#if legal.clause}<section><h2 class="gc-pinkish">{legal.clause.title}</h2><p>{legal.clause.text}</p></section>{/if}
    <p class="gc-reply"><b>{page.closing.label}</b> {page.closing.text}</p>
    <p class="gc-small">{versionLine}</p>
</div>
{/if}
