<!--
  The sheet beside the archive (ArchiveView.svelte): the piece that was picked,
  large, with everything there is to know about it - or, beside the time cards,
  Müller's own personnel file. On a phone it comes up from below.
-->
<script>
    // Renamed so the $state rune stays usable in this file.
    import { state as game } from '../../engine/engine_state.svelte.js';
    import { engine } from '../../engine.js';
    import { platform } from '../../platform.js';
    import { t, tf, tree } from '../../i18n/i18n.svelte.js';
    import { LEVELS } from '../../engine/standing.js';
    import { label } from './names.js';
    import Stars from './Stars.svelte';

    let { find = null, badge = null, finds, badges, atWork, onstep, onclose } = $props();

    let broken = $state({});
    const picture = (of) => (of?.img && !broken[of.img] ? of.img : null);

    // Not for what works on its own: its effect says so already.
    // i18n-uses: item.kind.trophy, item.kind.reusable, item.kind.consumed
    const kindOf = (item) => t(`item.kind.${item.quest ? 'trophy' : item.keep ? 'reusable' : 'consumed'}`);
    // i18n-uses: stat.lazy, stat.aggro, stat.boss.short
    const NAMES = { l: 'stat.lazy', a: 'stat.aggro', b: 'stat.boss.short' };
    const signed = (v) => (v > 0 ? '+' : '−') + Math.abs(v);
    const effectOf = (item) => item.quest ? null : item.use ? item.use.desc
        : item.passive ? tf('archive.effect.passive', { who: item.passive.onChar, what: Object.keys(NAMES).filter(k => item.passive[k]).map(k => `${t(NAMES[k])} ${signed(item.passive[k])}`).join(', ') })
        : t('archive.effect.event');

    // What the star on top of the one it has would take.
    // i18n-uses: archive.badge.easy, archive.badge.normal, archive.badge.hard, archive.badge.once
    // i18n-uses: archive.next.normal, archive.next.hard, archive.next.none, archive.next.once
    const grade = $derived(!badge ? null : badge.of === 1 ? 'once' : ['easy', 'normal', 'hard'][badge.grade - 1]);
    const nextStar = $derived(grade && t(`archive.next.${{ once: 'once', easy: 'normal', normal: 'hard', hard: 'none' }[grade]}`));

    const mueller = $derived(tree().chars.find(c => c.player === true));
    const have = (list) => list.filter(e => e.have);
    const friendly = LEVELS.find(l => l.key === 'friendly').min;
    // i18n-uses: archive.file.stars, archive.file.allies
    const file = $derived([
        { label: 'archive.tab.finds',   n: have(finds).length, all: finds.length, color: '#c08a10' },
        { label: 'archive.tab.badges',  n: have(badges).length, all: badges.length, color: '#7b4bb8' },
        { label: 'archive.file.stars',  n: have(badges).reduce((sum, b) => sum + b.grade, 0), all: badges.reduce((sum, b) => sum + b.of, 0), color: '#c08a10' },
        { label: 'archive.file.allies', n: tree().chars.filter(c => c.player !== true && (game.reputation[c.name] ?? 0) >= friendly).length, all: tree().chars.filter(c => c.player !== true).length, color: '#2f9d55' }
    ]);
    const piece = $derived(find ?? badge);
</script>

{#snippet print(of, icon)}
    {#if picture(of)}<img src={picture(of)} alt="" loading="eager" decoding="async" onerror={() => (broken = { ...broken, [of.img]: true })}>{:else}<span class="icon">{icon}</span>{/if}
{/snippet}

<article class={['sheet', game.stageLive ? 'sheet-px' : 'sheet-classic']}>
    <button type="button" class="shut" onclick={onclose} aria-label={t('common.close')} title={t('common.close')}>✕</button>
    <div class="pages" aria-live="polite">
        {#if find}
            <header><p class="kick">{tf('archive.exhibit', { no: String(find.no).padStart(2, '0') })}</p><h3>{find.have ? label(find.item.name) : t('item.notFound')}</h3></header>
            <div class={['show item-ground', { gold: find.item.quest }]}>{#if find.have}{@render print(find.item, find.item.icon)}{:else}<span class="icon none">?</span>{/if}</div>
            {#if find.have}
                <p class="flavor">{find.item.flavor ?? t('item.noInfo')}</p>
                {#if effectOf(find.item)}<section><h4>{t('item.confirm.effect')}</h4><p>{effectOf(find.item)}</p></section>{/if}
                {#if !find.item.passive}<section><h4>{t('archive.kind')}</h4><p>{kindOf(find.item)}</p></section>{/if}
            {:else}
                <p class="flavor">{t(find.item.quest ? 'archive.reserved.trophy' : 'archive.reserved.gear')}</p>
            {/if}
        {:else if badge}
            <header><p class="kick">{tf('archive.nth', { no: badge.no, all: badges.length })}</p><h3>{label(badge.ach.title)}</h3></header>
            <div class={['show velvet', { off: !badge.have }]}>{@render print(badge.ach, badge.ach.icon)}</div>
            {#if badge.have}
                <p>{badge.ach.desc}</p>
                <section><h4 class="graded"><Stars n={badge.grade} all={badge.of} />{t(`archive.badge.${grade}`)}</h4><p>{nextStar}</p></section>
            {:else}
                <section><h4>{t('archive.open')}</h4><p>{badge.ach.hint || '???'}</p></section>
            {/if}
        {:else}
            <header><p class="kick">{t('archive.file')}</p><h3>{t('archive.file.name')}</h3></header>
            <div class="show face">{@render print(mueller, mueller.icon)}</div>
            <ul class="sums">
                {#each file as row (row.label)}<li><span>{t(row.label)}</span><b>{row.n}/{row.all}</b><span class="bar" aria-hidden="true"><i style="width: {row.n / row.all * 100}%; background: {row.color}"></i></span></li>{/each}
            </ul>
            {#if platform.isDesktop}<section><h4>{t('archive.world')}</h4><p>{t('archive.world.text')}</p></section>{/if}
        {/if}
    </div>
    <footer>
        {#if piece}<button type="button" class="go page" onclick={() => onstep(-1)} aria-label={t('archive.prev')} title={t('archive.prev')}>‹</button>
        {:else if platform.isDesktop}<button type="button" class="go" onclick={() => engine.openGlobalStats()}>{t('archive.world.open')}</button>{/if}
        <button type="button" class="back" onclick={onclose}><span class="wide">{t(atWork ? 'team.close' : 'stats.back')}</span><span class="small">{t('stats.back')}</span></button>
        {#if piece}<button type="button" class="go page" onclick={() => onstep(1)} aria-label={t('archive.next')} title={t('archive.next')}>›</button>{/if}
    </footer>
</article>

<style>
    .sheet { position: relative; display: flex; flex-direction: column; width: 100%; min-height: 0; background: #efe6cf; color: #2b2430; font-size: 0.9375rem; line-height: 1.42; }
    .sheet-px { box-shadow: 0 0 0 4px #14141f, inset 0 -5px 0 0 #cdbf9c; }
    .sheet-classic { border-radius: 4px; background: linear-gradient(#f5eeda, #ebe1c6); box-shadow: 0 18px 40px rgb(0 0 0 / 0.55), 0 1px 0 #fff inset; }
    .pages { flex: 1 1 auto; min-height: 0; overflow-y: auto; scrollbar-width: thin; scrollbar-color: #b9a97c transparent; padding: 1.25rem 1.375rem 0.5rem; display: flex; flex-direction: column; gap: 0.8125rem; }
    .sheet-px :is(h3, h4, .kick, .go, .back, .sums b) { font-family: var(--px-font); }
    .kick { color: #5f5560; font-size: 0.875rem; line-height: 1.2; }
    h3 { margin-top: 0.25rem; padding-right: 2.25rem; color: #8f3f2a; font-weight: 700; font-size: 1.375rem; line-height: 1.12; text-transform: uppercase; overflow-wrap: break-word; }
    .sheet-px h3 { font-size: 1.5625rem; }
    h4 { margin-bottom: 0.25rem; font-weight: 700; font-size: 1rem; line-height: 1.15; }
    section { padding-top: 0.625rem; border-top: 4px solid #d5c8a5; }
    .sheet-classic section { border-top: 1px solid #c9bb95; }
    .flavor { color: #4d4450; font-style: italic; }
    .graded { display: flex; align-items: center; gap: 0.75rem; }
    .graded :global(.stars) { color: #c08a10; font-size: 1.5rem; }

    .show { flex: 0 1 15.5rem; min-height: 7rem; display: flex; align-items: center; justify-content: center; margin: 0 4px; }
    .sheet-px .show { box-shadow: 0 0 0 4px #14141f; }
    .sheet-classic .show { margin: 0; border-radius: 6px; }
    .show img { height: 88%; width: 88%; object-fit: contain; }
    .show.gold { background: linear-gradient(#a27f3a, #6d5426); }
    .show.velvet { background: radial-gradient(#74293b, #4d1724); }
    .show.off img { filter: grayscale(1); opacity: 0.7; }
    .show.face { background: #38506f; overflow: hidden; }
    .show.face img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 18%; }
    .icon { font-size: 5rem; line-height: 1; }
    .none { color: #dfe5f0; font-weight: 700; }
    .sheet-px .none { font-family: var(--px-font); }

    .sums { display: grid; gap: 0.5rem; }
    .sums li { display: grid; grid-template-columns: 1fr auto; gap: 0.3125rem 0.5rem; align-items: baseline; }
    .bar { grid-column: 1 / -1; height: 0.875rem; margin: 0 3px 3px; background: #cdbf9c; box-shadow: 0 0 0 3px #14141f; }
    .bar i { display: block; height: 100%; }
    .sheet-classic .bar { height: 0.625rem; margin: 0; border-radius: 999px; overflow: hidden; box-shadow: inset 0 1px 3px rgb(60 40 20 / 0.45); }

    .shut { position: absolute; right: 0.75rem; top: 0.75rem; z-index: 1; width: 2.25rem; height: 2.25rem; display: flex; align-items: center; justify-content: center; color: #5f5560; font-size: 1.125rem; line-height: 1; }
    .shut:is(:hover, :focus-visible) { background: #d5c8a5; color: #14141f; }
    footer { flex: none; display: flex; align-items: center; gap: 0.75rem; padding: 0.625rem 1.375rem 1rem; }
    .go, .back { flex: 1 1 auto; padding: 0.5625rem 0.75rem 0.625rem; font-weight: 700; font-size: 0.9375rem; line-height: 1.2; }
    .go { background: #2f3b63; color: #f3ead2; }
    .go:is(:hover, :focus-visible) { background: #3d4d80; }
    .page { flex: none; width: 2.875rem; font-size: 1.125rem; line-height: 1; }
    .back { color: #5f5560; font-size: 0.875rem; text-wrap: balance; }
    .back:is(:hover, :focus-visible) { background: #d5c8a5; color: #14141f; }
    .small { display: none; }
    .sheet-px .go { box-shadow: 0 0 0 3px #14141f, inset 0 4px 0 0 #54659b, inset 0 -4px 0 0 #1f2947; }
    .sheet-classic :is(.go, .back) { border-radius: 4px; }
    :is(.go, .back, .shut):focus-visible { outline: 3px solid #b45309; outline-offset: 2px; }

    @media (max-width: 1024px) {
        .show { flex: none; height: 7.75rem; }
        .show.face { height: 14rem; }
        .wide { display: none; }
        .small { display: inline; }
    }
    /* a low window: closer lines before anybody has to scroll */
    @media (min-width: 1025px) and (max-height: 820px) {
        .sheet { font-size: 0.875rem; line-height: 1.35; }
        .pages { gap: 0.5625rem; padding-block: 0.875rem 0.25rem; }
        section { padding-top: 0.4375rem; border-top-width: 3px; }
        footer { padding-block: 0.4375rem 0.75rem; }
        .bar { height: 0.625rem; }
    }
</style>
