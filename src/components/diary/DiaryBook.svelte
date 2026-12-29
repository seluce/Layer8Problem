<!--
  Müller's diary as a book (8.2): the contents at the front, then a page for every
  evening he wrote one. Two pages lie open on a wide window, one on a narrow one.

  The pages are archive.diary (engine/diary_book.js), unfolded one spread at a time;
  the window is opened and shut by engine_book.js. What a page looks like is
  DiaryEntry.svelte's, here is only the book around it.
-->
<script>
    import { tick } from 'svelte';
    // Renamed so the $state rune stays usable in this file - see STRUCTURE.md.
    import { state as game } from '../../engine/engine_state.svelte.js';
    import { engine } from '../../engine.js';
    import { chaptersOf } from '../../engine/diary_book.js';
    import { hasNews } from '../../engine/diary_notes.js';
    import { unfold } from '../../engine/diary_page.js';
    import { headlinesOf } from '../../engine/engine_diary.js';
    import { dayName } from '../../engine/engine_week.js';
    import { t, tf } from '../../i18n/i18n.svelte.js';
    import DiaryEntry from './DiaryEntry.svelte';
    import Doodle from './Doodle.svelte';

    const pages = $derived(game.diaryOpen ? game.archive.diary ?? [] : []);
    const chapters = $derived(chaptersOf(pages, game.week.active ? game.runId : null));
    const heads = $derived(headlinesOf(pages));
    const eared = $derived(pages.filter(page => page.ear > 0).length);

    // i18n-uses: diary.chapter.running, diary.chapter.until, diary.chapter.whole, diary.chapter.gala, diary.chapter.days
    const nameOf = (chapter) => tf(`diary.chapter.${chapter.how}`, { no: chapter.wk, day: dayName(chapter.day) });
    const shortOf = (chapter) => (chapter.wk ? tf('diary.week', { no: chapter.wk }) : t('diary.chapter.days'));

    /** One page or two: below this a page would be too narrow to write on. */
    let wide = $state(true);
    $effect(() => {
        const query = window.matchMedia('(min-width: 900px)');
        const update = () => { wide = query.matches; };
        update();
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    });

    // --- THE CONTENTS ---
    // As many lines to a leaf as it has room for; on a narrow window it is one
    // leaf, which scrolls.
    let paper = $state(0), line = $state(36), earsOnly = $state(false);
    const room = $derived(wide ? Math.max(8, (paper - 40) / line) : Infinity);
    const contents = $derived.by(() => {
        const leaves = [[]];
        let left = room - 2;                                  // the title
        for (const chapter of chapters) {
            const list = earsOnly ? chapter.pages.filter(page => page.ear > 0) : chapter.pages;
            if (!list.length) continue;
            // a heading never stands alone at the foot
            if (left < 4 && leaves.at(-1).length) { leaves.push([]); left = room; }
            leaves.at(-1).push({ key: chapter.key, chapter }); left -= 1.5;
            for (const page of list) {
                if (left < 1) { leaves.push([]); left = room; }
                leaves.at(-1).push({ key: page.no, page }); left -= 1;
            }
        }
        if (wide && leaves.length % 2) { leaves.push([]); left = room; }
        return { leaves, left };
    });

    // --- WHERE IT LIES OPEN ---
    // Held as what is read, not as a number of a leaf: the contents get longer
    // and shorter with the window.
    let where = $state({ no: 0, leaf: 0 }), turn = $state(''), box = $state(null);
    const front = $derived(contents.leaves.length);
    const count = $derived(front + pages.length);
    const open = $derived.by(() => {
        const at = where.no ? pages.findIndex(page => page.no === where.no) : -1;
        const leaf = at >= 0 ? front + at : Math.min(where.leaf, front - 1);
        return wide ? leaf - (leaf % 2) : leaf;
    });
    const step = $derived(wide ? 2 : 1);
    const shown = $derived(Array.from({ length: step }, (_, i) => open + i));
    const pageAt = (leaf) => pages[leaf - front] ?? null;
    const chapterOf = (page) => chapters.find(chapter => chapter.pages.includes(page));
    const here = $derived(shown.map(pageAt).filter(Boolean));

    const go = (leaf) => {
        if (leaf < 0 || leaf >= count || leaf === open) return;
        turn = leaf > open ? 'on' : 'back';
        const page = pageAt(leaf);
        where = page ? { no: page.no, leaf: 0 } : { no: 0, leaf };
        engine.playAudio('ui');
        // The button pressed may be gone with the page it led from, and the
        // keyboard with it.
        tick().then(() => { if (document.activeElement === document.body) box?.querySelector('.ways button:last-child')?.focus(); });
    };
    const goTo = (no) => go(front + pages.findIndex(page => page.no === no));
    const toContents = (ears) => { const still = open === 0; earsOnly = ears; if (still) engine.playAudio('ui'); else go(0); };

    let wasOpen = false;
    $effect(() => {
        const now = game.diaryOpen;
        if (now && !wasOpen) { where = { no: game.diaryAt, leaf: 0 }; turn = ''; earsOnly = false; }
        wasOpen = now;
    });
    // What lay open for a moment has been read; what was only leafed past, not.
    const LOOKED_AT = 700, lying = $derived(here.map(page => page.no).join());
    $effect(() => {
        const nos = lying.split(',').map(Number), since = performance.now();
        return () => { if (performance.now() - since > LOOKED_AT) engine.readPages(nos); };
    });

    // the last corner smoothed out while only those were listed
    $effect(() => { if (earsOnly && !eared) earsOnly = false; });

    // What the way back and the way on say: the day it leads to, or the week.
    const label = (leaf) => {
        const page = pageAt(leaf);
        if (!page) return t('diary.contents');
        const chapter = chapterOf(page);
        return here.some(one => chapterOf(one) === chapter) ? dayName(page.d) : shortOf(chapter);
    };

    // --- THE FLAGS ---
    const FLAGS = ['#5eead4', '#c4b5fd', '#93c5fd'];
    const gala = $derived(pages.findLast(page => page.e === 'PARTY'));
    const flags = $derived([
        { key: 'contents', ink: '#fbbf24', name: t('diary.contents'), on: !here.length && !earsOnly, act: () => toContents(false) },
        ...chapters.filter(chapter => chapter.wk).slice(0, wide ? 3 : 1).map((chapter, i) => ({
            key: chapter.key, ink: FLAGS[i], name: shortOf(chapter), on: here.some(page => chapter.pages.includes(page)), act: () => goTo(chapter.pages[0].no)
        })),
        ...(gala ? [{ key: 'gala', ink: '#f9a8d4', name: t('diary.gala'), on: here.includes(gala), act: () => goTo(gala.no) }] : []),
        ...(eared ? [{ key: 'ears', ink: '#fca5a5', name: `${t('diary.ears')} · ${eared}`, on: !here.length && earsOnly, act: () => toContents(true) }] : [])
    ]);

    const onkeydown = (event) => {
        if (!game.diaryOpen || event.ctrlKey || event.metaKey || event.altKey || engine.topmostDialog()?.id !== 'diary-modal') return;
        const down = { ArrowDown: 60, ArrowUp: -60 }[event.key];
        if (down) for (const paper of box.querySelectorAll('.paper')) paper.scrollBy(0, down);
        const to = { ArrowLeft: open - step, PageUp: open - step, ArrowRight: open + step, PageDown: open + step, Home: 0, End: count - 1 }[event.key];
        if (to === undefined) return;
        event.preventDefault();
        go(wide ? to - (to % 2) : to);
    };

    // A finger drawn across turns the page.
    let from = null;
    const ontouchstart = ({ touches }) => { from = touches.length === 1 ? [touches[0].clientX, touches[0].clientY] : null; };
    const ontouchend = ({ changedTouches: [end] }) => {
        if (!from) return;
        const dx = end.clientX - from[0], dy = end.clientY - from[1];
        from = null;
        if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) go(dx < 0 ? open + step : open - step);
    };
</script>

<svelte:window {onkeydown} />

{#if game.diaryOpen}
<div class={['diary', game.stageLive ? 'diary-px' : 'diary-classic', { narrow: !wide }]} bind:this={box}>
    <!-- what lies open now, for whoever cannot see the page turn -->
    <p class="sr-only" role="status">{here.length ? here.map(page => `${dayName(page.d)}: ${heads.get(page.no) ?? t('diary.headless')}`).join('. ') : t('diary.contents')}</p>
    <nav class="flags" aria-label={t('diary.title')}>
        {#each flags as flag (flag.key)}
            <button type="button" class={['flag', { on: flag.on }]} style:background={flag.ink} aria-current={flag.on ? 'page' : undefined} onclick={flag.act}>{flag.name}</button>
        {/each}
    </nav>
    <button type="button" class="shut" aria-label={t('common.close')} title={t('common.close')} onclick={() => engine.closeDiary()}>&times;</button>

    <div class="cover">
        <i class="probe" bind:clientHeight={line} aria-hidden="true"></i>
        <div class={['pages', turn]} bind:clientHeight={paper} {ontouchstart} {ontouchend}>
            {#key `${open}${wide}`}
                {#each shown as leaf, i (leaf)}
                    {const page = $derived(pageAt(leaf))}
                    {const side = $derived(!wide || i ? 'right' : 'left')}
                    <section class={['paper', side, { ruled: page || leaf >= count }]}>
                        {#if page}
                            <DiaryEntry diary={unfold(page, pages)} {side} onpage={goTo} />
                        {:else if leaf < front}
                            {#if !leaf}<h2>{t(earsOnly ? 'diary.ears' : 'diary.contents')}</h2>{/if}
                            <ul>
                                {#each contents.leaves[leaf] as item (item.key)}
                                    {#if item.chapter}
                                        <li class="chapter">{nameOf(item.chapter)}</li>
                                    {:else}
                                        <li>
                                            <button type="button" onclick={() => goTo(item.page.no)}>
                                                <small>{dayName(item.page.d)}</small>
                                                <span class={['head', { news: hasNews(item.page) }]}>{heads.get(item.page.no) ?? t('diary.headless')}</span>
                                                {#if hasNews(item.page)}<small class="mark">{t('diary.new')}</small>{/if}
                                                {#if item.page.ear > 0 && !earsOnly}<small class="mark">{t('diary.ear')}</small>{/if}
                                                <i aria-hidden="true"></i>
                                                <b>{item.page.no}</b>
                                            </button>
                                        </li>
                                    {/if}
                                {/each}
                            </ul>
                            {#if wide && leaf === front - 1 && contents.left > 5}
                                <p class="tomcat"><span>{t('diary.tomcat')}</span><Doodle name="cat" seed={21} width="8.5rem" /></p>
                            {/if}
                        {:else}
                            <!-- tomorrow's -->
                            <div class="blank notebook-lines"></div>
                        {/if}
                    </section>
                {/each}
            {/key}
        </div>
    </div>

    <div class="ways">
        {#if open > 0}<button type="button" onclick={() => go(open - step)}><span aria-hidden="true">‹</span> {label(open - 1)}</button>
        {:else}<button type="button" onclick={() => engine.closeDiary()}>{t('diary.shut')}</button>{/if}
        {#if open + step < count}<button type="button" onclick={() => go(open + step)}>{label(open + step)} <span aria-hidden="true">›</span></button>{/if}
    </div>
</div>
{/if}

<style>
    .diary { --ink: #14141f; position: relative; display: grid; grid-template-rows: 3rem minmax(0, 1fr) auto; width: min(84rem, 100%); height: min(56rem, 100%); color: #2b2430; }
    .diary-px :is(.flag, .ways button) { font-family: var(--px-font); }

    .flags { display: flex; align-items: flex-end; gap: 0.5rem; min-width: 0; margin: 0 3rem 0 1.625rem; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; }
    .flag { flex: none; height: 2.375rem; padding: 0 0.9375rem; color: #2b2430; font-weight: 700; font-size: 0.8125rem; line-height: 1.1; white-space: nowrap; filter: brightness(0.82); }
    .flag:is(.on, :hover) { filter: none; }
    .flag.on { height: 2.875rem; }
    .diary-px .flag { font-size: 1.0625rem; box-shadow: inset 0 0 0 3px var(--ink); }
    .diary-classic .flag { border-radius: 4px 4px 0 0; }
    .shut { position: absolute; right: 0.25rem; top: 0; width: 2.5rem; height: 2.5rem; color: #cbd5e1; font-size: 1.75rem; line-height: 1; }
    .shut:is(:hover, :focus-visible) { color: #fff; }

    /* the black notebook with its red corners */
    .cover { --corner: 4.125rem; position: relative; min-height: 0; padding: 0.9375rem; background:
        linear-gradient(135deg, #a32a22 var(--corner), transparent var(--corner)) 0 0 / 50% 50% no-repeat,
        linear-gradient(225deg, #a32a22 var(--corner), transparent var(--corner)) 100% 0 / 50% 50% no-repeat,
        linear-gradient(45deg, #a32a22 var(--corner), transparent var(--corner)) 0 100% / 50% 50% no-repeat,
        linear-gradient(315deg, #a32a22 var(--corner), transparent var(--corner)) 100% 100% / 50% 50% no-repeat, #262833; }
    .diary-px .cover { box-shadow: 0 0 0 4px var(--ink); margin: 0 4px; }
    .diary-classic .cover { border-radius: 8px; box-shadow: 0 24px 60px rgb(0 0 0 / 0.6), inset 0 0 0 1px rgb(255 255 255 / 0.07); }
    .probe { position: absolute; width: 0; height: 2.25rem; visibility: hidden; }

    .pages { height: 100%; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
    .narrow .pages { grid-template-columns: minmax(0, 1fr); }
    .paper { position: relative; min-width: 0; min-height: 0; display: flex; flex-direction: column; overflow: hidden auto; scrollbar-width: thin; scrollbar-color: #b9a97c transparent; padding: 1.5rem 2.25rem 0.875rem 3.625rem; background: #fbf7ee; }
    .paper.left { padding-right: 2.5rem; }
    .ruled { background: linear-gradient(to right, transparent 2.75rem, #eda6a0 2.75rem calc(2.75rem + 2px), transparent calc(2.75rem + 2px)) #fbf7ee; }
    .diary-px .paper { box-shadow: 0 0 0 4px var(--ink), inset 4px 0 #cbbf9f, inset 8px 0 #ddd3b8, inset 16px 0 #ece4cf; }
    .diary-px .paper.left { box-shadow: 0 0 0 4px var(--ink), inset -4px 0 #cbbf9f, inset -8px 0 #ddd3b8, inset -16px 0 #ece4cf; }
    .diary-classic .paper { box-shadow: inset 22px 0 28px -18px rgb(60 40 20 / 0.35); }
    .diary-classic .paper.left { box-shadow: inset -22px 0 28px -18px rgb(60 40 20 / 0.35); }

    .blank { flex: 1; margin: 4.25rem 0 1.5rem; }

    /* the contents */
    h2 { flex: none; height: 4.5rem; padding-top: 0.5rem; color: #1e3a8a; font: 400 2.125rem/1.2 Kalam, cursive; }
    ul { list-style: none; margin: 0; padding: 0; font-family: Kalam, cursive; }
    .chapter { height: 3.375rem; padding-top: 1rem; color: #b3261e; font-size: 1.4375rem; line-height: 2.25rem; }
    ul:first-child .chapter:first-child { height: 2.625rem; padding-top: 0.25rem; }
    li button { display: flex; align-items: baseline; gap: 0.75rem; width: 100%; height: 2.25rem; padding: 0 0.25rem; color: #1e3a8a; font: 400 1.1875rem/2.25rem Kalam, cursive; text-align: left; }
    li button:is(:hover, :focus-visible) { background: rgb(30 58 138 / 0.08); }
    li small { flex: none; width: 5.75rem; color: #535b68; font-size: 0.9375rem; }
    li small.mark { width: auto; }
    .head { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .news { background: linear-gradient(transparent 14%, #fff27a 14% 84%, transparent 84%); }
    li i { flex: 1 1 1rem; border-bottom: 3px dotted rgb(30 58 138 / 0.28); translate: 0 -0.375rem; }
    li b { flex: none; font-weight: 400; }
    .tomcat { margin-top: auto; display: flex; align-items: flex-end; justify-content: flex-end; gap: 1rem; padding: 0 0.5rem 1rem; color: #2b2430; font: 400 1rem/1.3 Kalam, cursive; }
    .tomcat span { rotate: -3deg; }

    .ways { display: flex; justify-content: space-between; gap: 1rem; padding: 0.875rem 4px 0.25rem; }
    .ways button { min-width: 0; padding: 0.5rem 1rem 0.5625rem; background: #2f3b63; color: #f3ead2; font-weight: 700; font-size: 0.9375rem; line-height: 1.2; }
    .ways button:only-child { margin-right: auto; }
    .ways button:is(:hover, :focus-visible) { background: #3d4d80; }
    .diary-px .ways button { font-size: 1.0625rem; box-shadow: 0 0 0 3px var(--ink), inset 0 4px #54659b, inset 0 -4px #1f2947; }
    .diary-classic .ways button { border-radius: 4px; }
    :is(.flag, .ways button, li button, .shut):focus-visible { outline: 3px solid #ffd166; outline-offset: -3px; }
    li button:focus-visible { outline-color: #b45309; }

    /* A leaf comes over from the side it is turned from. */
    .on .left, .back .right { animation: leaf 260ms cubic-bezier(0.2, 0.7, 0.3, 1); }
    .on .left { transform-origin: right; --from: 80deg; }
    .back .right { transform-origin: left; --from: -80deg; }
    .narrow .pages.on .right { transform-origin: left; --from: 30deg; animation: leaf 220ms ease-out; }
    .narrow .pages.back .right { --from: -30deg; animation-duration: 220ms; }
    @keyframes leaf { from { transform: perspective(110rem) rotateY(var(--from)); filter: brightness(0.75); } }
    .diary-px .paper { animation-timing-function: steps(6) !important; }
    @media (prefers-reduced-motion: reduce) { .paper { animation: none !important; } }

    @media (max-width: 899px) {
        .flags { gap: 0.375rem; margin: 0 2.75rem 0 0.625rem; }
        .flag { padding: 0 0.625rem; }
        .cover { --corner: 2.25rem; padding: 0.5rem; }
        .paper { padding: 1.125rem 1rem 0.75rem 2.25rem; }
        .paper:not(.ruled) { padding-left: 1.25rem; }
        .ruled { background: linear-gradient(to right, transparent 1.5rem, #eda6a0 1.5rem calc(1.5rem + 1px), transparent calc(1.5rem + 1px)) #fbf7ee; }
        li button { height: auto; min-height: 2.25rem; gap: 0.5rem; line-height: 1.5rem; padding-block: 0.375rem; }
        li small { width: 4.75rem; font-size: 0.875rem; }
        .head { white-space: normal; }
        h2 { height: auto; padding: 0 0 0.25rem; }
    }
    /* a low window: what is around the pages gives way to them */
    @media (min-width: 900px) and (max-height: 820px) {
        .diary { grid-template-rows: 2.5rem minmax(0, 1fr) auto; }
        .flag { height: 2.125rem; }
        .flag.on { height: 2.375rem; }
        .cover { padding: 0.625rem; }
        .paper { padding-top: 0.75rem; padding-bottom: 0.5rem; }
        .ways { padding-top: 0.5rem; padding-bottom: 0; }
        .ways button { padding-block: 0.375rem; }
    }
</style>
