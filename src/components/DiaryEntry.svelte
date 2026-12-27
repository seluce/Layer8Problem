<!--
  The personal journal.

  The most literary part of the game used to sit as the fourth paragraph in a
  grey box. It is the first page beside the time card now (EndScreen.svelte),
  in his hand and on ruled paper, like the notes he takes (KnowledgeView).

  The paragraphs arrive as data from engine/engine_diary.js: a list in
  reading order, each with a tone that decides how it is set.

  Since 6.1 they arrive as the DRAW rather than as the finished page — which
  lines were taken, and which marks go into them. renderDiary() puts the
  sentences together here, so the page follows a language switch like everything
  else on the screen it sits on.
-->
<script>
    import { dayName } from '../engine/engine_week.js';
    import { renderDiary } from '../engine/engine_diary.js';
    import { tf } from '../i18n/i18n.svelte.js';
    let { diary } = $props();

    // The page as it reads right now. renderDiary() goes through tree(), so
    // this derived is a reader of the language rune.
    const page = $derived(renderDiary(diary));

    // The day this page belongs to, handed in with the paragraphs.
    //
    // It used to be worked out here from difficultyMult - which is the DAY
    // mode's question. In a week that value stays at its identity 1.0 by
    // design, so a page written on a Friday was headed "Mittwoch", five days
    // running, at every level. Exactly the failure the day report had one file
    // over. engine_diary.dayIndexOf() answers it once now, and the {weekday}
    // inside the prose comes from the same call, so the header and the text
    // cannot say different days.
    const weekday = $derived(dayName(page.dayIndex));

    // A list rather than fixed fields, so a new slot in the diary does not
    // need a change here. The order is the order of the page; the blind-run
    // postscript deliberately sits before the closing line and gets its own
    // styling: added afterwards, like a note that only occurred to you as you
    // were shutting the book.
    const paragraphs = $derived(
        page.paragraphs.map(p => ({
            text: p.text,
            warn: p.tone === 'warn',
            note: p.tone === 'note',
            final: p.tone === 'final'
        }))
    );
</script>

<h3>{tf('diary.header', { day: weekday })}</h3>
<div class="hand font-hand notebook-lines">
    {#each paragraphs as p, i (i)}
        <p class={{ note: p.note, warn: p.warn, final: p.final }}>{p.text}</p>
    {/each}
    <!-- the initial is the player character's -->
    <p class="sign">— M.</p>
</div>

<style>
    /* One line of writing is one line of the ruling (.notebook-lines). */
    .hand { --pitch: 2rem; flex: 1 0 auto; color: #1e3a8a; font-size: 1.125rem; line-height: var(--pitch); }
    @media (min-width: 1025px) and (max-height: 820px) { .hand { --pitch: 1.625rem; font-size: 1.0625rem; } }
    p { overflow-wrap: break-word; text-indent: 1.5rem; }
    p:first-child, .final { text-indent: 0; }
    .warn { color: #9f1d14; }
    .note { margin-left: 1.5rem; color: #44505f; text-indent: 0; }
    .final { text-decoration: underline; text-decoration-color: rgb(30 58 138 / 0.35); text-decoration-thickness: 2px; text-underline-offset: 5px; }
    .sign { text-align: right; text-indent: 0; }
</style>
