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
    import Sheet from '../Sheet.svelte';
    import ItemFacts from '../ItemFacts.svelte';
    import Stars from './Stars.svelte';

    let { find = null, badge = null, finds, badges, atWork, onstep, onclose } = $props();

    let broken = $state({});
    const picture = (of) => (of?.img && !broken[of.img] ? of.img : null);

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

<Sheet {onclose}>
    {#if find}
        <header><p class="kick">{tf('archive.exhibit', { no: String(find.no).padStart(2, '0') })}</p><h3>{find.have ? label(find.item.name) : t('item.notFound')}</h3></header>
        {#if find.have}<ItemFacts item={find.item} />
        {:else}
            <div class={['show item-ground', { trophy: find.item.quest }]}><span class="icon none">?</span></div>
            <p class="flavor">{t(find.item.quest ? 'archive.reserved.trophy' : 'archive.reserved.gear')}</p>
        {/if}
    {:else if badge}
        <header><p class="kick">{tf('archive.nth', { no: badge.no, all: badges.length })}</p><h3>{label(badge.ach.title)}</h3></header>
        <div class={['show lined', { off: !badge.have }]}>{@render print(badge.ach, badge.ach.icon)}</div>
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
    {#snippet foot()}
        {#if piece}<button type="button" class="go page" onclick={() => onstep(-1)} aria-label={t('archive.prev')} title={t('archive.prev')}>‹</button>
        {:else if platform.isDesktop}<button type="button" class="go" onclick={() => engine.openGlobalStats()}>{t('archive.world.open')}</button>{/if}
        <button type="button" class="back" onclick={onclose}><span class="wide">{t(atWork ? 'team.close' : 'stats.back')}</span><span class="small">{t('stats.back')}</span></button>
        {#if piece}<button type="button" class="go page" onclick={() => onstep(1)} aria-label={t('archive.next')} title={t('archive.next')}>›</button>{/if}
    {/snippet}
</Sheet>

<style>
    /* the paper, its headings and its buttons: Sheet.svelte */
    .graded { display: flex; align-items: center; gap: 0.75rem; }
    .graded :global(.stars) { color: #c08a10; font-size: 1.5rem; }

    /* what the achievement lies on in its case (ArchiveView.svelte) */
    .show.lined { background: radial-gradient(#318a9e, #2b7c8f); }
    :global(.sheet-px) .show.lined { background: var(--weave) #2f8699; }
    .show.off img { filter: grayscale(1); opacity: 0.7; }
    .show.face { background: #38506f; overflow: hidden; }
    .show.face img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 18%; }
    .none { color: #dfe5f0; font-weight: 700; }
    :global(.sheet-px) :is(.none, .sums b) { font-family: var(--px-font); }

    .sums { display: grid; gap: 0.5rem; }
    .sums li { display: grid; grid-template-columns: 1fr auto; gap: 0.3125rem 0.5rem; align-items: baseline; }
    .bar { grid-column: 1 / -1; height: 0.875rem; margin: 0 3px 3px; background: #cdbf9c; box-shadow: 0 0 0 3px #14141f; }
    .bar i { display: block; height: 100%; }
    :global(.sheet-classic) .bar { height: 0.625rem; margin: 0; border-radius: 999px; overflow: hidden; box-shadow: inset 0 1px 3px rgb(60 40 20 / 0.45); }

    .page { flex: none; width: 2.875rem; font-size: 1.125rem; line-height: 1; }
    .small { display: none; }

    @media (max-width: 1024px) {
        .show.face { height: 14rem; }
        .wide { display: none; }
        .small { display: inline; }
    }
    @media (min-width: 1025px) and (max-height: 820px) { .bar { height: 0.625rem; } }
</style>
