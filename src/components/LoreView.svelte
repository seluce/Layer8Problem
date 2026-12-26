<!--
  The GlobalCorp chronicle, found as an item in the server room.

  Pure flavour text, so the five entries live as data rather than markup — the
  layout repeats for each of them, and adding a decade should not mean copying
  a block of HTML. Since 6.0 that data sits in data_lore.js with everything
  else the book says, rather than in this file.

  The paragraphs contain <strong> and <em>, which is why they go through
  {@html}. They are authored here, never player input.
-->
<script>
    import { state } from '../engine/engine_state.svelte.js';
    import { engine } from '../engine.js';
    import { ensure } from '../data.js';
    import { t, tf, tree } from '../i18n/i18n.svelte.js';

    // Opened from the backpack, so the pool is fetched on first view.
    $effect(() => { ensure('lore'); });

    // Müller's own additions at the back of the book. The chronicle belongs to
    // GlobalCorp and would never devote a chapter to a systems administrator -
    // but he found the volume, the last entry is from 2024, and there is space
    // left on the page.
    // Rendered by the engine: the archive stores ids, not sentences. The lore
    // tree is handed in via tree() so this derived HAS a reactive language
    // source - resolved through DB alone it never re-ran on a switch and the
    // handwritten entries stayed in the old language while the chapters
    // around them followed.
    const written = $derived(engine.chronicleEntries?.(tree().lore) ?? []);
    const CHRONICLE = $derived(tree().lore?.chapters ?? []);
    const doneToday = $derived(engine.chronicleWrittenToday?.() ?? false);

    // The gala, if it ever happened. Its own page rather than a thirteenth
    // daily line - it is not a day of the career, it is the exception to it,
    // and it must not be pushed out by the twelve-line cap. See
    // engine_core.recordGala().
    const gala = $derived(engine.galaEntry?.(tree().lore) ?? null);

    function addLine() {
        engine.addChronicleEntry();
    }


</script>

{#if state.loreOpen}
    <!-- A dialog like every other window (6.4); see the note in
         IntranetView.svelte for why a state-flag window was missed. -->
    <div class="fixed inset-0 bg-black/90 z-9999 flex items-center justify-center p-4 fade-in"
         role="dialog" aria-modal="true" aria-label={t('a11y.dialog.lore')}>
        <div class="book max-w-3xl w-full max-h-[85vh] flex flex-col relative font-serif">

            <!-- shrink-0, or a long book squeezes the header and cuts its title. -->
            <div class="book-head p-4 sm:p-6 text-center shrink-0">
                <h2 class="text-2xl sm:text-3xl font-bold uppercase tracking-widest sm:tracking-[0.2em] mb-1">{t('lore.title')}</h2>
                <span class="text-sm italic font-serif">{t('lore.motto')}</span>
            </div>

            <div class="book-pages overflow-y-auto p-6 pl-9 sm:p-10 space-y-12 text-lg leading-relaxed">

                <div class="book-warning text-center border-b-2 pb-6">
                    <p class="italic text-xl">
                        {t('lore.warning')}
                    </p>
                </div>

                {#each CHRONICLE as entry, ci (entry.year)}
                    <div class="chapter relative pl-8 border-l-4">
                        <div class="book-year absolute left-[-2.3rem] top-0 w-14 h-14 flex items-center justify-center rounded-full font-bold text-xl shadow-md">{entry.year}</div>
                        <div class="flex items-start justify-between gap-3 mb-2">
                            <h3 class="min-w-0 font-bold text-2xl">{entry.title}</h3>
                            <!-- Read the chapter, or stop it (7.1). Asked for, so it
                                 plays with the narrator switched off; not shown at
                                 volume zero, where it could only stay silent. -->
                            {#if state.narrationVolume > 0}
                                <button type="button"
                                        class={['book-read shrink-0 p-2 rounded-lg border transition-colors', { reading: state.narrating && state.narratingChapter === ci }]}
                                        title={state.narrating && state.narratingChapter === ci ? t('term.narrate.stop') : t('term.narrate.read')}
                                        aria-label={state.narrating && state.narratingChapter === ci ? t('term.narrate.stop') : t('term.narrate.read')}
                                        onclick={() => engine.readChapter(ci)}>
                                    {#if state.narrating && state.narratingChapter === ci}
                                        <svg viewBox="0 0 24 24" width="16" height="16" class="w-4 h-4" aria-hidden="true">
                                            <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />
                                        </svg>
                                    {:else}
                                        <svg viewBox="0 0 24 24" width="16" height="16" class="w-4 h-4" aria-hidden="true"
                                             fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" />
                                            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                                            <path d="M18.5 5.5a9 9 0 0 1 0 13" />
                                        </svg>
                                    {/if}
                                </button>
                            {/if}
                        </div>
                        {#each entry.paragraphs as text, i}
                            <p class={i === 0 ? 'mb-4' : ''}>{@html text}</p>
                        {/each}
                    </div>
                {/each}

                <!-- The last page: nothing official has been recorded here for
                     years, and the volume is currently in Müller's hands. -->
                <div class="chapter blank relative pl-8 border-l-4 border-dashed mt-12">
                    <div class="book-year absolute left-[-2.3rem] top-0 w-14 h-14 flex items-center justify-center rounded-full font-bold text-xl border-2 border-dashed">?</div>

                    <h3 class="font-bold text-2xl mb-2">{t('lore.lastPages.title')}</h3>
                    <p class="book-aside italic mb-6">
                        {t('lore.lastPages.body')}
                    </p>

                    {#each written as entry (entry.day)}
                        <!-- Handwriting: another ink, a slight tilt, ruled lines -->
                        <div class="written mb-5 pl-4 py-2 border-l-2"
                             style="rotate:-0.4deg">
                            <p class="font-hand text-[1.0625rem] leading-[1.875rem]">
                                {entry.text}
                            </p>
                            <span class="font-hand block text-right text-[0.6875rem] mt-1">
                                {tf('lore.entry.sign', { day: entry.day })}
                            </span>
                        </div>
                    {/each}

                    {#if gala}
                        <!-- Set apart on purpose: pressed into the book rather
                             than written into the run of days, and it stays
                             there while the daily lines come and go. -->
                        <div class="written gala mb-5 mt-8 pl-4 py-3 border-l-4 rounded-r-sm"
                             style="rotate:0.3deg">
                            <span class="font-hand block text-[0.625rem] uppercase tracking-[0.2em] mb-1">
                                {t('lore.gala.label')}
                            </span>
                            <p class="font-hand text-[1.0625rem] leading-[1.875rem]">
                                {gala.text}
                            </p>
                            <span class="font-hand block text-right text-[0.6875rem] mt-1">
                                {tf('lore.entry.sign', { day: gala.day })}
                            </span>
                        </div>
                    {/if}

                    <div class="mt-4">
                        {#if doneToday}
                            <p class="book-aside text-[0.8125rem] italic">
                                {t('lore.done')}
                            </p>
                        {:else}
                            <button type="button" onclick={addLine}
                                    class="book-add text-sm font-serif border-2 border-dashed rounded-sm px-5 py-2.5 transition-colors">
                                <img src="assets/img/ui/ui_pen.webp" alt="" width="16" height="16"
                                     class="w-4 h-4 inline-block align-[-0.2em] mr-1.5 select-none"
                                     onerror={(e) => e.currentTarget.outerHTML = '🖊️'}> {t('lore.add')}
                            </button>
                            <p class="book-aside text-[0.6875rem] italic mt-2">
                                {t('lore.addHint')}
                            </p>
                        {/if}
                    </div>
                </div>

                <div class="book-quote p-6 rounded-sm border italic text-center mt-12">
                    {t('lore.ceoQuote')}
                    <br>
                    <span class="font-bold not-italic text-sm mt-3 block uppercase tracking-widest">{t('lore.ceoSign')}</span>
                </div>

            </div>

            <div class="book-foot p-4 sm:p-6 shrink-0 flex justify-center">
                <button onclick={() => engine.closeLoreModal()}
                        class="px-5 sm:px-10 py-3 rounded-sm font-bold uppercase tracking-wider transition-colors">
                    {t('lore.close')}
                </button>
            </div>

        </div>
    </div>
{/if}

<style>
    /* Red cloth with gold on it, as the book looks in the backpack and on
       Müller's window sill. The colours stand here once: src/stage.css draws
       the pixel look's edges out of the same ones. */
    .book {
        --cloth: #c9433b; --cloth-lit: #ea7a6d; --cloth-dim: #8f2a26; --gold: #ffd166;
        --page: #fbf5e6; --page-dim: #efe6cf; --rule: #cdbf9c; --ink: #262b38; --head: #a3302b; --aside: #5b5346;
        border: 8px solid var(--cloth); border-radius: 10px; background: var(--page); color: var(--ink); box-shadow: 0 22px 50px rgb(0 0 0 / 0.65);
    }
    .book-head { border-bottom: 4px solid var(--cloth-dim); background: var(--cloth); color: #fff; }
    .book-head h2 { color: var(--gold); }
    .book-warning { border-color: var(--rule); }
    .chapter { border-color: var(--cloth); }
    .chapter.blank { border-color: var(--rule); }
    .book-pages h3, .book-quote > span { color: var(--head); }
    .book-year { background: var(--gold); color: #14141f; }
    .blank .book-year { background: var(--page-dim); border-color: var(--aside); }
    .book-aside { color: var(--aside); }
    .book-read { border-color: var(--cloth); color: var(--head); }
    .book-read:hover { background: var(--page-dim); }
    .book-read.reading { border-color: var(--cloth); background: var(--cloth); color: #fff; }
    /* handwriting: another ink */
    .written { border-color: #7a6a52; color: #33475b; }
    .written > span { color: #6b5c45; }
    .written.gala { border-color: #b3627a; background: #f8e4ea; }
    .written.gala > span:first-child { color: #a04a65; }
    .book-add { border-color: var(--aside); background: var(--page-dim); color: var(--head); }
    .book-add:hover { background: #e4d8b8; }
    .book-quote { border-color: var(--rule); background: var(--page-dim); }
    .book-foot { border-top: 4px solid var(--rule); background: var(--page-dim); }
    .book-foot button { border: 2px solid var(--cloth-dim); background: var(--cloth); color: #fff; }
    .book-foot button:hover { background: var(--cloth-dim); }
</style>
