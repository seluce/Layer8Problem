<!--
  The evening of the gala, on the page beside the time card. Three parts, and
  each is an identity rather than a sentence: how it ended is a reference into
  the data tree, the two figures are numbers, and the achievements are the ids
  the state collected.
-->
<script>
    import { state as game } from '../engine/engine_state.svelte.js';
    import { renderRecipe } from '../engine/recipe.js';
    import { tree, t } from '../i18n/i18n.svelte.js';

    /** @type {{ report: { subtitle: any, l: number, a: number, achievements: string[] } }} */
    let { report } = $props();

    // "LEGENDE" / "LEGEND" - prose from the data tree, so it arrives as a
    // reference to the option that produced it. A direct call (the test
    // harness) hands the word itself, and then the word is all there is.
    const subtitle = $derived(typeof report.subtitle === 'string' ? report.subtitle : renderRecipe(report.subtitle) ?? '');

    // i18n-uses: party.report.chill, party.report.cringe
    const BARS = [{ key: 'l', label: 'party.report.chill', color: '#2f9d55' }, { key: 'a', label: 'party.report.cringe', color: '#d0609a' }];

    // Read through tree(), never off DB: the language rune has to be read on the
    // way past or this list keeps yesterday's language (see CLAUDE.md).
    const earned = $derived((report.achievements ?? []).map(id => (tree()?.achievements ?? []).find(a => a.id === id)).filter(Boolean));
</script>

<div class={['gala', { px: game.stageLive }]}>
    <h3>{t('end.toggle.party')}</h3>
    <p class="how">{subtitle}</p>
    <ul class="bars">
        {#each BARS as b (b.key)}
            <li><span>{t(b.label)}</span><span class="bar" aria-hidden="true"><i style="width: {Math.min(100, report[b.key])}%; background: {b.color}"></i></span><b>{report[b.key]}%</b></li>
        {/each}
    </ul>
    {#if earned.length}
        <h4>{t('achievement.today')}</h4>
        <ul class="earned">
            {#each earned as a (a.id)}<li><img src={a.img} alt=""><span><b>{a.title}</b><br>{a.desc}</span></li>{/each}
        </ul>
    {/if}
</div>

<style>
    .gala { display: flex; flex-direction: column; gap: 1rem; }
    .px :is(.how, .bars, h4, .earned b) { font-family: var(--px-font); }
    .how { align-self: center; padding: 0.625rem 1.5rem 0.75rem; background: #a3266e; color: #fff3f9; font-weight: 700; font-size: 1.5rem; line-height: 1.15; text-align: center; text-wrap: balance; }
    .px .how { font-size: 1.875rem; box-shadow: 0 0 0 4px #14141f, inset 0 5px 0 0 #cf5a9c, inset 0 -5px 0 0 #6d1548; }
    .bars { display: grid; gap: 0.75rem; }
    .bars li { display: grid; grid-template-columns: 8.5rem minmax(0, 1fr) 4rem; gap: 0.75rem; align-items: center; line-height: 1.2; }
    .bars b { text-align: right; font-size: 1.25rem; }
    .px .bars b { font-size: 1.5rem; }
    .bar { display: block; height: 0.875rem; background: #ddd2ba; border-radius: 999px; overflow: hidden; }
    .px .bar { height: 1.25rem; border-radius: 0; box-shadow: 0 0 0 3px #14141f; }
    .bar i { display: block; height: 100%; }
    h4 { padding-top: 0.875rem; border-top: 1px solid #d5c8a5; color: #8f3f2a; font-weight: 700; font-size: 1.0625rem; line-height: 1.2; }
    .px h4 { border-top-width: 4px; font-size: 1.1875rem; }
    .earned { display: grid; gap: 0.75rem; font-size: 0.875rem; line-height: 1.35; }
    .earned li { display: grid; grid-template-columns: 3rem minmax(0, 1fr); gap: 0.75rem; align-items: center; }
    .earned img { width: 3rem; height: 3rem; }
    .earned b { font-size: 1rem; }
    @media (max-width: 1024px) { .bars li { grid-template-columns: 6.5rem minmax(0, 1fr) 3.25rem; } }
</style>
