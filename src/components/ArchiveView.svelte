<!--
  The archive (8.1): what he has carried off, earned and survived, as the
  evidence room of the house. Up to 8.0 this was one column three screens long,
  with pictures of sixty pixels whose names only a hovering mouse found out.

  Three tabs, none of which scrolls on a desktop: the finds on a steel rack
  with a paper label under each, the achievements in a case with one star per
  difficulty, and two time cards. Whatever is picked lies on the sheet beside
  it (archive/ArchiveSheet.svelte), like a colleague's file beside the board.

  What came in since the last visit wears a mark (engine/archive_news.js). A
  tab counts as looked at once it was open, but the marks stay until the
  window closes, or they would be gone before anybody saw them.

  Rendered while the window is open only, so that nobody fetches sixty
  pictures who does not look. They load at once then, not lazily: scrolling
  into empty boxes on a phone is the slower way.
-->
<script>
    import { untrack } from 'svelte';
    // Renamed so the $state rune stays usable in this file.
    import { state as game } from '../engine/engine_state.svelte.js';
    import { engine } from '../engine.js';
    import { t, tf, tree } from '../i18n/i18n.svelte.js';
    import { gradeOf, newsIn } from '../engine/archive_news.js';
    import { label } from './archive/names.js';
    import { leafTo } from './leafing.js';
    import Stars from './archive/Stars.svelte';
    import { WEAVE, GRAIN } from './archive/lining.js';
    import TimeCard from './archive/TimeCard.svelte';
    import ArchiveSheet from './archive/ArchiveSheet.svelte';

    const finds = $derived(Object.entries(tree().items).map(([id, item], i) => ({ id, item, no: i + 1, have: (game.archive.items ?? []).includes(id) })));
    // The trophies stand on a shelf of their own: they mark the end of a story
    // rather than something to carry around.
    const trophies = $derived(finds.filter(e => e.item.quest)), gear = $derived(finds.filter(e => !e.item.quest));
    // The gala is one evening per career, so its badge has one star and no
    // second one to promise.
    const badges = $derived(tree().achievements.map((ach, i) => ({
        id: ach.id, ach, no: i + 1, have: (game.archive.achievements ?? []).includes(ach.id),
        grade: ach.once ? 1 : gradeOf(game.archive, ach.id), of: ach.once ? 1 : 3
    })));
    const have = (list) => list.filter(e => e.have).length;

    // i18n-uses: archive.tab.finds, archive.tab.badges, archive.tab.record
    const TABS = [
        { key: 'finds',  icon: 'assets/img/ui/ui_items.webp' },
        { key: 'badges', icon: 'assets/img/ui/ui_medal.webp' },
        { key: 'record', icon: 'assets/img/ui/ui_archive.webp' }
    ];
    // in the order they are shown, which is the order one leafs through them
    const listOf = (key) => ({ finds: [...trophies, ...gear], badges, record: [] })[key];
    const count = (key) => (key === 'record' ? '' : `${have(listOf(key))}/${listOf(key).length}`);

    let tab = $state('finds'), picked = $state({ finds: null, badges: null });
    let news = $state([]), been = $state([]), lifted = $state(false), atWork = $state(true), broken = $state({});
    const fresh = (key) => listOf(key).filter(e => news.includes(e.id));
    const chosen = $derived(tab === 'record' ? null : listOf(tab).find(e => e.id === picked[tab]) ?? listOf(tab).find(e => e.have) ?? listOf(tab)[0]);

    function show(key) {
        tab = key;
        lifted = false;
        if (!been.includes(key)) been = [...been, key];
        engine.markArchiveViewed(fresh(key).map(e => e.id));
    }
    // Opens where something new lies, and with that on the sheet.
    $effect(() => {
        if (!game.archiveOpen) return;
        untrack(() => {
            news = newsIn(game.archive);
            been = [];
            atWork = !engine.isStartupOverlayOpen();
            for (const key of ['finds', 'badges']) picked[key] = fresh(key)[0]?.id ?? picked[key];
            show(TABS.find(x => fresh(x.key).length)?.key ?? tab);
        });
    });

    let frame = $state(null);
    function pick(id, focus = false) {
        picked[tab] = id;
        news = news.filter(x => x !== id);
        engine.playAudio('ui');
        if (focus) frame?.querySelector(`[data-slot="${id}"]`)?.focus();
        else lifted = true;
    }
    function step(by) {
        const list = listOf(tab), at = list.findIndex(e => e.id === chosen.id);
        pick(list[(at + by + list.length) % list.length].id);
    }
    function onkeydown(event) {
        const next = chosen && leafTo(event.key, frame, listOf(tab).map(e => e.id), chosen.id);
        if (!event.key.startsWith('Arrow') || !chosen) return;
        event.preventDefault();
        event.stopPropagation();
        if (next) pick(next, true);
    }
    // On a phone the sheet lies over the rack and closes on its own.
    function shut() {
        if (tab !== 'record' && engine.phoneLayout()) lifted = false;
        else engine.closeArchive();
    }
</script>

{#snippet picture(of)}
    {#if of.img && !broken[of.img]}<img src={of.img} alt="" loading="eager" decoding="async" onerror={() => (broken = { ...broken, [of.img]: true })}>{:else}{of.icon}{/if}
{/snippet}

{#snippet slot(e)}
    <button type="button" data-slot={e.id} tabindex={chosen?.id === e.id ? 0 : -1} aria-pressed={chosen?.id === e.id} onclick={() => pick(e.id)}
            class={['slot', { miss: !e.have, picked: chosen?.id === e.id }]}>
        {#if news.includes(e.id)}<span class="new">{t('archive.new')}</span>{/if}
        {#if e.item}
            <span class="thing">{#if e.have}{@render picture(e.item)}{:else}?{/if}</span>
            <span class={['label', { long: e.have && e.item.name.length > 18, longest: e.have && e.item.name.length > 22 }]}>{e.have ? label(e.item.name) : t('archive.missing')}</span>
        {:else}
            <span class="thing">{@render picture(e.ach)}</span>
            <span class="plate">{label(e.ach.title)}</span>
            <span class="grade">{#if e.have}<Stars n={e.grade} all={e.of} />{/if}</span>
        {/if}
    </button>
{/snippet}

{#snippet shelf(list, columns, name)}
    <section class={['unit', { trophies: list[0]?.item.quest }]} style="--rows: {Math.ceil(list.length / columns)}; --columns: {columns}">
        <h3 class="dymo">{tf(name, { n: have(list), all: list.length })}</h3>
        <div class="shelf">{#each list as e (e.id)}{@render slot(e)}{/each}</div>
    </section>
{/snippet}

{#if game.archiveOpen}
    <div class={['archive', game.stageLive ? 'archive-px' : 'archive-classic']} style:--weave={WEAVE} style:--grain={GRAIN}>
        <div class="left">
            <div class="tabs">
                {#each TABS as x (x.key)}
                    <button type="button" class={['tab', { on: tab === x.key }]} aria-pressed={tab === x.key} onclick={() => { engine.playAudio('ui'); show(x.key); }}>
                        <img src={x.icon} alt=""><span>{t(`archive.tab.${x.key}`)}</span><small>{count(x.key)}</small>
                        {#if !been.includes(x.key) && fresh(x.key).length}<i class="dot" role="img" aria-label={t('archive.new')}></i>{/if}
                    </button>
                {/each}
                <button type="button" class="out" data-action="closeArchive" aria-label={t('common.close')} title={t('common.close')}>✕</button>
            </div>
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div class={['case', { wood: tab === 'badges' }]} bind:this={frame} {onkeydown}>
                {#if tab === 'finds'}
                    <div class="rack">
                        {@render shelf(trophies, trophies.length, 'archive.shelf.trophies')}
                        {@render shelf(gear, 8, 'archive.shelf.gear')}
                    </div>
                {:else if tab === 'badges'}
                    <div class="felt">{#each badges as e (e.id)}{@render slot(e)}{/each}</div>
                {:else}
                    <div class="cards"><TimeCard mode="day" /><TimeCard mode="week" /></div>
                {/if}
            </div>
        </div>
        <div class={['side', { lifted, flat: tab === 'record' }]}>
            <ArchiveSheet find={tab === 'finds' ? chosen : null} badge={tab === 'badges' ? chosen : null} {finds} {badges} {atWork} onstep={step} onclose={shut} />
        </div>
    </div>
{/if}

<style>
    /* i18n-uses: archive.shelf.trophies, archive.shelf.gear */
    .archive {
        --ink: #14141f;
        display: grid; grid-template-columns: minmax(0, 1fr) clamp(19rem, 30vw, 26.5rem); gap: 1.5rem; width: min(88rem, 100%); height: min(50rem, 100dvh - 3rem); min-height: 0;
    }
    .left { min-width: 0; min-height: 0; display: flex; flex-direction: column; }
    .side { min-width: 0; min-height: 0; display: flex; }
    .archive-px :is(.tab, .dymo, .new, .miss .thing) { font-family: var(--px-font); }

    .tabs { flex: none; display: flex; align-items: flex-end; gap: 0.625rem; height: 3.25rem; padding: 0 1.125rem; }
    .tab { position: relative; display: flex; align-items: center; gap: 0.5rem; height: 2.75rem; padding: 0 min(1.125rem, 1.3vw) 0.25rem; background: #4d5670; color: #e2e6f1; font-weight: 700; font-size: 1rem; line-height: 1; white-space: nowrap; }
    .tab img { width: 1.5rem; height: 1.5rem; object-fit: contain; }
    .tab small { font-size: 0.8125em; opacity: 0.85; }
    .tab.on { height: 3.25rem; z-index: 2; background: #efe6cf; color: #8f3f2a; }
    .tab:is(:hover, :focus-visible):not(.on) { background: #5d6784; }
    .archive-px .tab { font-size: min(1.25rem, 1.56vw); box-shadow: 0 0 0 4px var(--ink), inset 0 4px 0 0 #6f7a97; }
    .archive-px .tab.on { box-shadow: 0 0 0 4px var(--ink), inset 0 4px 0 0 #fff8e4; }
    .archive-classic .tab { border-radius: 7px 7px 0 0; background: linear-gradient(#56607c, #434c65); }
    .archive-classic .tab.on { background: linear-gradient(#f8f1de, #ebe1c6); }
    .dot { width: 0.625rem; height: 0.625rem; background: #e23c34; box-shadow: 0 0 0 2px var(--ink); }
    .archive-classic .dot { border-radius: 50%; box-shadow: none; }
    .out { display: none; }
    :is(.tab, .out):focus-visible { outline: 3px solid #ffd166; outline-offset: 3px; }

    /* One length for everything in the case: --c is a pixel of the drawing at
       full size, and shrinks with the window. */
    .case { position: relative; flex: 1 1 auto; min-height: 0; padding: 1rem 1.25rem; container-type: size; background: #6c7690; }
    .rack, .felt, .cards { --c: min(100cqw / 920, 100cqh / 716); height: 100%; }
    .archive-px .case { box-shadow: 0 0 0 4px var(--ink), inset 0 4px 0 0 #a3aec6, inset 4px 0 0 0 #8b96b0, inset -4px -4px 0 0 #454e66; }
    .archive-classic .case { border-radius: 6px; background: linear-gradient(90deg, #7b86a1, #5d6780 3%, #6c7690 50%, #5a647c 97%, #4b546b); box-shadow: 0 22px 50px rgb(0 0 0 / 0.65); }
    /* the holes in the uprights */
    .case::before, .case::after { content: ''; position: absolute; top: 1.375rem; bottom: 1.375rem; width: 0.375rem; background: repeating-linear-gradient(#2a3042 0 10px, transparent 10px 24px); }
    .case::before { left: 0.5rem; }
    .case::after { right: 0.5rem; }

    /* The rack. A shelf is its background, repeated once per row: under the
       board, the board, the wall. */
    .rack { display: flex; flex-direction: column; gap: 8px; }
    .unit { position: relative; flex: var(--rows) 1 0; min-height: 0; }
    .shelf {
        --label: max(var(--c) * 40, 2.15rem); --under: calc(var(--label) - var(--c) * 4); --board: calc(var(--c) * 14);
        display: grid; grid-template-columns: repeat(var(--columns), minmax(0, 1fr)); grid-auto-rows: minmax(0, 1fr); height: 100%; padding: 0 calc(var(--c) * 6);
        background: linear-gradient(to top, #2c3347 var(--under), #8b96ae 0 calc(var(--under) + var(--board)), var(--wall)) 0 0 / 100% calc(100% / var(--rows));
    }
    .unit { --wall: #5f6c86 0, #4a556e; }
    .unit.trophies { --wall: #3189a0 0, #246b7d; }
    .archive-px .unit { --wall: #5f6c86 0 45%, #525e77 0 calc(100% - 16px), #48536c 0; }
    .archive-px .unit.trophies { --wall: #2f8699 0 45%, #2a788a 0 calc(100% - 16px), #226676 0; }
    .archive-px .shelf {
        box-shadow: 0 0 0 4px var(--ink);
        background-image: linear-gradient(to top, var(--ink) 4px, #2c3347 0 calc(var(--under) - 4px), var(--ink) 0 var(--under), #6d7791 0 calc(var(--under) + 4px), #9aa5bd 0 calc(var(--under) + var(--board) - 4px), #cdd5e4 0 calc(var(--under) + var(--board)), var(--ink) 0 calc(var(--under) + var(--board) + 4px), var(--wall));
    }
    .archive-classic .shelf { border-radius: 2px; box-shadow: inset 0 0 14px rgb(0 0 0 / 0.35); }
    .dymo { position: absolute; z-index: 2; left: 50%; top: calc(var(--c) * 5); translate: -50% 0; padding: 0.1875rem 0.625rem 0.3125rem; background: #1c1c26; color: #f2f2f2; white-space: nowrap; font-weight: 700; font-size: max(0.6875rem, calc(var(--c) * 14)); line-height: 1.1; letter-spacing: 0.06em; text-transform: uppercase; }
    .archive-classic .dymo { border-radius: 2px; font-size: max(0.625rem, calc(var(--c) * 11)); letter-spacing: 0.14em; }

    .slot { position: relative; min-width: 0; min-height: 0; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; text-align: center; cursor: pointer; }
    .slot:focus-visible { outline: none; }
    .thing { flex: none; display: flex; align-items: center; justify-content: center; width: calc(var(--c) * 92); max-width: 94%; height: calc(var(--c) * 92); font-size: calc(var(--c) * 54); line-height: 1; }
    .thing img { width: 100%; height: 100%; object-fit: contain; }
    .new { position: absolute; z-index: 3; right: 2%; top: calc(var(--c) * 14); padding: 0.125rem 0.375rem 0.1875rem; background: #d8352f; color: #fff; font-weight: 700; font-size: max(0.6875rem, calc(var(--c) * 13)); line-height: 1; rotate: 6deg; }
    .archive-px .new { box-shadow: 0 0 0 2px var(--ink); }
    .archive-classic .new { border-radius: 3px; box-shadow: 0 1px 4px rgb(0 0 0 / 0.5); }

    .shelf .slot { padding-bottom: calc(var(--c) * 4); }
    .shelf .thing { margin-bottom: calc(var(--c) * 9); }
    .label { flex: none; z-index: 1; display: flex; align-items: center; justify-content: center; width: calc(100% - 0.5rem); height: var(--label); padding: 0 0.125rem; background: #efe6cf; color: #2b2430; font: 400 max(0.6875rem, calc(var(--c) * 15))/1.02 Kalam, cursive; overflow-wrap: anywhere; }
    .label.longest { font-size: max(0.6875rem, calc(var(--c) * 13)); line-height: 1; }
    @media (min-width: 1025px) and (max-width: 1400px) { .label.long { font-size: max(0.6875rem, calc(var(--c) * 13)); line-height: 1; } }
    .archive-px .label { box-shadow: 0 0 0 3px var(--ink); }
    .archive-classic .label { border-radius: 3px; box-shadow: 0 2px 5px rgb(0 0 0 / 0.45); }
    .shelf .miss .thing { position: relative; color: #dfe5f0; font-weight: 700; font-size: calc(var(--c) * 44); opacity: 0.8; }
    .shelf .miss .thing::before { content: ''; position: absolute; inset: 14% 14% 0; border: 4px dashed #a3aec6; }
    .archive-classic .shelf .miss .thing::before { border-width: 2px; border-radius: 6px; }
    .shelf .miss .label { background: #59627c; color: #e6e9f2; }
    .shelf .slot:is(:hover, :focus-visible, .picked) .thing { translate: 0 -5px; }
    .shelf .picked .label { background: #ffd166; color: #3a2412; }
    .archive-px .shelf .slot:is(.picked, :focus-visible) .label { box-shadow: 0 0 0 3px var(--ink), 0 0 0 6px #ffd166; }
    .archive-classic .shelf .slot:is(.picked, :focus-visible) .label { box-shadow: 0 0 0 3px #ffd166; }

    /* The case of badges: honey, petrol and brass, the colleagues' board the
       other way round (team/board.js). Dark wood and bordeaux felt were the
       trophy cabinet of an old game. Petrol, because the badges have hardly
       any: on a clear red the red ones went under. */
    .archive-px .case.wood { background: var(--grain) 0 4px repeat-x, var(--grain) 180px calc(100% - 4px) repeat-x, #dfa559; box-shadow: 0 0 0 4px var(--ink), inset 0 4px 0 0 #f8d593, inset 4px 0 0 0 #ebb96c, inset -4px -4px 0 0 #b07636; }
    .archive-classic .case.wood { background: linear-gradient(135deg, #edbb72, #d59a53); box-shadow: 0 22px 50px rgb(0 0 0 / 0.65), inset 0 1px 0 rgb(255 240 208 / 0.7); }
    .case.wood::before, .case.wood::after { display: none; }
    .felt { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); grid-auto-rows: minmax(0, 1fr); gap: 4px; padding: calc(var(--c) * 8); }
    .archive-px .felt { background: var(--weave) #2f8699; box-shadow: 0 0 0 4px var(--ink), inset 0 8px 0 0 #226676; }
    .archive-classic .felt { background: radial-gradient(#318a9e, #2b7c8f); border-radius: 4px; box-shadow: inset 0 4px 14px rgb(8 40 58 / 0.5); }
    .felt .slot { justify-content: center; gap: calc(var(--c) * 5); }
    .felt .thing { width: calc(var(--c) * 96); height: calc(var(--c) * 96); }
    .felt .miss .thing { filter: grayscale(1); opacity: 0.6; }
    .plate { flex: none; display: flex; align-items: center; justify-content: center; width: 100%; max-width: calc(max(0.6875rem, var(--c) * 12) * 9); min-height: 2.6em; padding: 0 0.1875rem; background: #d8b45c; color: #3a2412; font-weight: 800; font-size: max(0.6875rem, calc(var(--c) * 12)); line-height: 1.12; letter-spacing: -0.02em; overflow-wrap: anywhere; }
    .archive-px .plate { box-shadow: 0 0 0 2px var(--ink), inset 0 2px 0 0 #f0d78c, inset 0 -2px 0 0 #a27d35; }
    .archive-classic .plate { border-radius: 3px; background: linear-gradient(#ecd18a, #b88f3f); box-shadow: 0 1px 4px rgb(0 0 0 / 0.5); }
    .archive .miss .plate { background: #1b5567; color: #deeef2; }
    .archive-px .miss .plate { box-shadow: 0 0 0 2px var(--ink); }
    .archive-classic .miss .plate { box-shadow: 0 0 0 1px #123f4d, 0 1px 3px rgb(8 40 58 / 0.5); }
    .grade { flex: none; display: flex; height: 1em; color: #ffe08a; font-size: max(0.75rem, calc(var(--c) * 16)); line-height: 1; --off: #14485a; }
    .archive-px .grade { filter: drop-shadow(0 2px 0 #1b5a69); }
    .archive-classic .grade { filter: drop-shadow(0 1px 1px rgb(8 40 58 / 0.6)); }
    .felt .slot:is(:hover, :focus-visible) .thing { scale: 1.07; }
    .felt .picked { background: #2f3b63; }
    .felt .picked .grade { --off: #6d7cab; }
    .archive-px .felt .slot:is(.picked, :focus-visible) { box-shadow: 0 0 0 4px #ffd166; }
    .archive-classic .felt .slot:is(.picked, :focus-visible) { border-radius: 5px; box-shadow: 0 0 0 2px #ffd166; }

    .cards { display: grid; grid-template-columns: 1fr 1fr; gap: calc(var(--c) * 26); padding: 0 calc(var(--c) * 14); }

    /* On a phone the rack is as long as it needs to be and scrolls under the
       tabs; the sheet comes up over it. */
    @media (max-width: 1024px) {
        .archive { display: flex; flex-direction: column; height: calc(100dvh - 1.5rem); gap: 0; }
        .left { flex: 1 1 auto; }
        .tabs { gap: 0.25rem; padding: 0 0.125rem; }
        .tab { flex: 1 1 auto; flex-direction: column; justify-content: center; gap: 0.1875rem; padding: 0 0.375rem 0.125rem; font-size: 0.8125rem; }
        .dot { position: absolute; right: 0.375rem; top: 0.375rem; }
        .tab img { display: none; }
        .out { flex: none; display: flex; align-items: center; justify-content: center; width: 2.75rem; height: 2.75rem; color: #e2e6f1; font-size: 1.125rem; }
        .case { padding: 0.625rem 0.5rem; container-type: normal; overflow-y: auto; overscroll-behavior: contain; }
        .case::before, .case::after { display: none; }
        .rack, .felt, .cards { --c: 0.045rem; height: auto; }
        .unit { flex: none; }
        .shelf { --row: calc(var(--c) * 160); grid-template-columns: repeat(auto-fill, minmax(4.625rem, 1fr)); grid-auto-rows: var(--row); height: auto; background-size: 100% var(--row); }
        .dymo { position: static; translate: none; width: max-content; margin-bottom: 0.375rem; }
        .unit + .unit { margin-top: 0.5rem; }
        .trophies .shelf { grid-template-columns: repeat(auto-fill, minmax(max(4.625rem, 26%), 1fr)); }
        .felt { grid-template-columns: repeat(auto-fill, minmax(6rem, 1fr)); grid-auto-rows: auto; gap: 0.625rem 0.25rem; }
        .cards { --c: 0.05rem; grid-template-columns: 1fr; gap: 0.75rem; padding: 0; }
        .side { display: none; }
        .side.lifted { display: flex; position: absolute; inset: auto 0 0; z-index: 5; max-height: min(34rem, 82dvh); animation: lift 180ms ease-out; }
        .side.flat { display: flex; }
        .archive:has(.side.flat) { display: block; overflow-y: auto; }
        .archive:has(.side.flat) .case { overflow: visible; }
        .side.flat { margin-top: 0.75rem; }
    }
    /* nine trophies: three boards of three, or one */
    @media (min-width: 640px) and (max-width: 1024px) { .trophies .shelf { grid-template-columns: repeat(var(--columns), minmax(0, 1fr)); } }
    @keyframes lift { from { translate: 0 100%; } }
    @media (prefers-reduced-motion: reduce) { .side.lifted { animation: none; } }
</style>
