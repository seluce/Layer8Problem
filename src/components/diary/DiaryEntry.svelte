<!--
  One page of the diary: beside the time card on the evening it was written
  (EndScreen.svelte), and in the book for every evening after (DiaryBook.svelte).
  It fills the paper it is put on, which has to be `position: relative`.

  The paragraphs arrive as data from engine/engine_diary.js: a list in reading
  order, each with a tone that decides how it is set. Since 6.1 they arrive as the
  DRAW rather than as the finished page - which lines were taken, and which marks
  go into them. renderDiary() puts the sentences together here, so the page
  follows a language switch like everything else on the screen it sits on.

  Since 8.2 a page has a headline of its own, the one of the scene that weighed
  most, the weekday stands small above it, and there are things on it: at most
  one larger paper (Pasted.svelte), a yellow note, a drawing, the ring of a cup.
  A page without a headline - of a day on which nothing was answered - is headed
  as it always was.
-->
<script>
    import { dayName } from '../../engine/engine_week.js';
    import { renderDiary } from '../../engine/engine_diary.js';
    import { engine } from '../../engine.js';
    import { t, tf } from '../../i18n/i18n.svelte.js';
    import Doodle from './Doodle.svelte';
    import Pasted from './Pasted.svelte';

    // `side` is the page's place in the open book, which decides the corner that
    // is folded and where its number stands.
    let { diary, side = 'right', more = null } = $props();

    // The page as it reads right now. renderDiary() goes through tree(), so
    // this derived is a reader of the language rune.
    const page = $derived(renderDiary(diary));

    // The day this page belongs to, handed in with the paragraphs
    // (engine_diary.dayIndexOf()), never worked out here: the {weekday} inside
    // the prose comes from the same call, so header and text cannot disagree.
    const weekday = $derived(dayName(page.dayIndex));

    // What the book knows of it; nothing for the line that stands in for a page.
    const kept = $derived(diary?.page ?? {});
    const seed = $derived(Math.abs((kept.at ?? 7) % 99991));
    const eared = $derived((engine.state.archive.diary?.find(one => one.no === kept.no)?.ear ?? 0) > 0);

    // The page in pieces: his writing, and the papers between it. A letter lies
    // under its entry, any other paper has the entry on it, and what a day left
    // in his hand comes ahead of the closing words. The writing goes on to the
    // foot of the page, so the last piece is always his.
    const pieces = $derived.by(() => {
        const out = [{ lines: [] }], paragraphs = page.paragraphs;
        const paste = (sheet, text) => out.push({ sheet, text }, { lines: [] });
        const closes = paragraphs.findIndex(p => p.tone !== 'body');
        const slipAt = closes < 0 ? paragraphs.length : closes;
        paragraphs.forEach((p, i) => {
            if (page.slip && i === slipAt) paste(page.slip);
            if (!p.sheet || p.sheet.kind === 'letter') out.at(-1).lines.push(p);
            if (p.sheet) paste(p.sheet, p.text);
        });
        if (page.slip && slipAt === paragraphs.length) paste(page.slip);
        return out.filter((piece, i) => piece.sheet || piece.lines.length || i === out.length - 1);
    });

    // ~so~ is crossed out
    const strokes = (text) => text.split('~');

    // Closer lines before anybody has to scroll: the size of the writing is the
    // largest of four at which the page fits its paper. Where none does, on a
    // phone, it is scrolled, and then in a size that reads well.
    const STEPS = 4, SCROLLED = 1;
    const fit = (node) => {
        const paper = node.parentElement;
        const set = () => {
            for (let step = 0; step < STEPS; step++) {
                node.dataset.step = step;
                if (paper.scrollHeight <= paper.clientHeight + 1) return;
            }
            node.dataset.step = SCROLLED;
        };
        void page; void pieces;   // a page turned, or a language switched
        set();
        const watch = new ResizeObserver(set);
        watch.observe(paper);
        document.fonts?.ready.then(set);
        return () => watch.disconnect();
    };
</script>

<article class={side} {@attach fit}>
    {#if page.head}
        <p class="day font-hand">{weekday}</p>
        <h3>{page.head}</h3>
    {:else}
        <h3>{tf('diary.header', { day: weekday })}</h3>
    {/if}

    {#each pieces as piece, i (i)}
        {#if piece.sheet}
            <Pasted sheet={piece.sheet} text={piece.text} seed={seed + i} />
        {:else}
            <div class={['hand font-hand notebook-lines', { last: i === pieces.length - 1 }]}>
                {#each piece.lines as p, j (j)}
                    <p class={{ note: p.tone === 'note', warn: p.tone === 'warn', final: p.tone === 'final' }}>{#each strokes(p.text) as bit, k (k)}{#if k % 2}<s>{bit}</s>{:else}{bit}{/if}{/each}</p>
                {:else}
                    {#if !page.paragraphs.length}<p>{t('diary.empty')}</p>{/if}
                {/each}
                {#if i === pieces.length - 1}
                    <!-- the initial is the player character's -->
                    <p class="sign">— M.</p>
                    <div class={['foot', { beside: !page.also.length }]}>
                        {#if diary?.doodle}<Doodle name={diary.doodle} {seed} />{/if}
                        {#if page.also.length}
                            <div class="note-pad" style:--tilt="{(seed % 9) - 4}deg">
                                <b>{t('diary.also')}</b>
                                {#each page.also as one, j (j)}<span><svg viewBox="0 0 12 12" aria-hidden="true"><path d={one.open ? 'M1 7 L10 6' : 'M1 6 L4 10 L11 1'} /></svg>{one.text}</span>{/each}
                            </div>
                        {/if}
                    </div>
                {/if}
            </div>
        {/if}
    {/each}

    <footer class="font-hand">
        {#if more}{@render more()}{/if}
        {#if kept.no}<span class="no">{kept.no}</span>{/if}
    </footer>

    <!-- not `ring`, which is Tailwind's and draws a line round it -->
    {#if diary?.ring}<i class="cup-stain" style:--at="{seed % 37}%" aria-hidden="true"></i>{/if}
    {#if kept.no}
        <button type="button" class={['ear', { on: eared }]} aria-pressed={eared} aria-label={t('diary.ear.fold')} title={t(eared ? 'diary.ear.smooth' : 'diary.ear.fold')} onclick={() => engine.foldCorner(kept.no)}></button>
    {/if}
</article>

<style>
    /* One line of writing is one line of the ruling (.notebook-lines). */
    article { --write: 1.125rem; --pitch: 2rem; --gap: 1.125rem; flex: 1 0 auto; display: flex; flex-direction: column; min-width: 0; }
    article:global([data-step='1']) { --write: 1.0625rem; --pitch: 1.75rem; }
    article:global([data-step='2']) { --write: 1rem; --pitch: 1.5rem; --gap: 0.875rem; }
    article:global([data-step='3']) { --write: 0.9375rem; --pitch: 1.375rem; --gap: 0.5rem; }

    h3 { flex: none; margin-bottom: 0.5rem; color: #1e3a8a; font: 400 1.75rem/1.15 Kalam, cursive; overflow-wrap: break-word; }
    article:global([data-step='3']) h3 { font-size: 1.375rem; margin-bottom: 0.125rem; }
    .day { flex: none; color: #44505f; font-size: 1rem; }
    .hand { flex: none; color: #1e3a8a; font-size: var(--write); line-height: var(--pitch); }
    .last { flex: 1 0 auto; display: flex; flex-direction: column; }
    .hand p { overflow-wrap: break-word; text-indent: 1.5rem; }
    .hand p:first-child, .hand p.final { text-indent: 0; }
    .hand .warn { color: #9f1d14; }
    .hand .note { margin-left: 1.5rem; color: #44505f; text-indent: 0; }
    .final { text-decoration: underline; text-decoration-color: rgb(30 58 138 / 0.35); text-decoration-thickness: 2px; text-underline-offset: 5px; }
    .hand .sign { text-align: right; text-indent: 0; }
    s { text-decoration-thickness: 2px; }

    /* the lower half of the page: the drawing, and the note stuck on the lines */
    .foot { flex: 1 0 auto; display: flex; align-items: flex-end; justify-content: space-between; gap: 1rem; padding: 0.25rem 0.5rem 0.375rem 1rem; }
    .foot:empty { display: none; }
    /* a drawing alone reaches up beside his initial */
    .foot.beside { margin-top: calc(-1 * var(--pitch)); }
    .note-pad { --tilt: 0deg; margin-left: auto; width: min(15rem, 62%); padding: 0.625rem 0.875rem 0.75rem; background: #fff27a; color: #1e3a8a; font-size: 1rem; line-height: 1.375rem; rotate: var(--tilt); box-shadow: 3px 5px 8px rgb(60 40 20 / 0.22); }
    :global(.stage-live) .note-pad { box-shadow: 4px 6px 0 rgb(60 40 20 / 0.18); }
    .note-pad b { display: block; margin-bottom: 0.25rem; border-bottom: 2px solid rgb(30 58 138 / 0.35); font-weight: 400; font-size: 1.125rem; line-height: 1.5rem; }
    .note-pad span { display: grid; grid-template-columns: 1.125rem minmax(0, 1fr); overflow-wrap: break-word; }
    .note-pad svg { width: 0.75rem; height: 0.75rem; margin-top: 0.25rem; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }

    footer { flex: none; display: flex; flex-direction: row-reverse; justify-content: space-between; align-items: baseline; gap: 1rem; min-height: 1.5rem; padding-top: 0.25rem; color: #5b6070; font-size: 0.9375rem; line-height: 1.375rem; }
    .left footer { flex-direction: row; }
    .left footer .no { order: -1; }

    .cup-stain { position: absolute; z-index: 1; right: 1.5rem; top: calc(38% + var(--at)); width: 6.5rem; height: 6.5rem; border-radius: 50%; pointer-events: none; mix-blend-mode: multiply; background: radial-gradient(circle, transparent 2.5rem, rgb(146 98 48 / 0.34) 2.625rem, rgb(146 98 48 / 0.18) 2.875rem, transparent 3rem), radial-gradient(circle at 78% 24%, rgb(146 98 48 / 0.3) 0.125rem, transparent 0.1875rem); }

    /* The corner: a hint of a fold under the mouse, paper once it is folded. */
    .ear { --back: #e2d6b4; position: absolute; z-index: 2; top: 0; right: 0; width: 2.5rem; height: 2.5rem; padding: 0; opacity: 0; background: linear-gradient(to bottom left, var(--behind, #262833) 50%, var(--back) 50%); box-shadow: -2px 2px 4px rgb(60 40 20 / 0.35); transition: opacity 120ms; }
    .left .ear { right: auto; left: 0; background: linear-gradient(to bottom right, var(--behind, #262833) 50%, var(--back) 50%); box-shadow: 2px 2px 4px rgb(60 40 20 / 0.35); }
    :global(.stage-live) .ear { box-shadow: -3px 3px 0 #c9bb95; }
    :global(.stage-live) .left .ear { box-shadow: 3px 3px 0 #c9bb95; }
    .ear:is(:hover, :focus-visible) { opacity: 0.55; }
    .ear.on { opacity: 1; }
    .ear:focus-visible { outline: 3px solid #b45309; outline-offset: -3px; }
    /* no mouse, no hint: it stands there faintly */
    @media (hover: none) { .ear { opacity: 0.28; } }
</style>
