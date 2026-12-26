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
        <div class="book bg-[#fdf6e3] rounded-lg max-w-3xl w-full max-h-[85vh] flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.8)] border-8 border-[#5d4037] relative text-[#3e2723] font-serif">

            <!-- shrink-0: overflow-hidden, there for the wood grain, takes away
                 the header's automatic minimum height, and a long book
                 squeezed it to 59 of its 108px - the title cut, the motto
                 gone. -->
            <div class="book-head bg-[#3e2723] p-6 text-center border-b-4 border-[#8d6e63] relative overflow-hidden shrink-0">
                <div class="absolute top-0 left-0 w-full h-full opacity-10 bg-wood"></div>
                <h2 class="text-3xl font-bold text-[#d7ccc8] uppercase tracking-[0.2em] mb-1 relative z-10">{t('lore.title')}</h2>
                <span class="text-sm text-[#a1887f] italic font-serif relative z-10">{t('lore.motto')}</span>
            </div>

            <div class="book-pages overflow-y-auto p-10 space-y-12 text-lg leading-relaxed bg-cream-paper">

                <div class="text-center border-b-2 border-[#d7ccc8] pb-6">
                    <p class="italic text-xl">
                        {t('lore.warning')}
                    </p>
                </div>

                {#each CHRONICLE as entry, ci (entry.year)}
                    <div class="relative pl-8 border-l-4 border-[#8d6e63]">
                        <div class="book-year absolute left-[-2.3rem] top-0 bg-[#8d6e63] text-[#fdf6e3] w-14 h-14 flex items-center justify-center rounded-full font-bold text-xl shadow-lg">{entry.year}</div>
                        <div class="flex items-start justify-between gap-3 mb-2">
                            <h3 class="min-w-0 font-bold text-2xl text-[#5d4037]">{entry.title}</h3>
                            <!-- Read the chapter, or stop it (7.1). Asked for, so it
                                 plays with the narrator switched off; not shown at
                                 volume zero, where it could only stay silent. -->
                            {#if state.narrationVolume > 0}
                                <button type="button"
                                        class={state.narrating && state.narratingChapter === ci
                                            ? 'shrink-0 p-2 rounded-lg border transition-all bg-[#5d4037] border-[#5d4037] text-[#fdf6e3]'
                                            : 'shrink-0 p-2 rounded-lg border transition-all bg-transparent border-[#8d6e63] text-[#5d4037] hover:bg-[#efe3c8]'}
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
                <div class="relative pl-8 border-l-4 border-dashed border-[#c8b99b] mt-12">
                    <div class="book-year absolute left-[-2.3rem] top-0 bg-[#d7ccc8] text-[#5d4037] w-14 h-14 flex items-center justify-center rounded-full font-bold text-sm shadow-lg border-2 border-dashed border-[#a1887f]">?</div>

                    <h3 class="font-bold text-2xl mb-2 text-[#8d6e63]">{t('lore.lastPages.title')}</h3>
                    <p class="text-[#6d4c41] italic mb-6">
                        {t('lore.lastPages.body')}
                    </p>

                    {#each written as entry (entry.day)}
                        <!-- Handwriting: another ink, a slight tilt, ruled lines -->
                        <div class="mb-5 pl-4 py-2 border-l-2 border-[#7a6a52]"
                             style="rotate:-0.4deg">
                            <p class="font-hand text-[#33475b] text-[1.0625rem] leading-[1.875rem]">
                                {entry.text}
                            </p>
                            <span class="font-hand block text-right text-[0.6875rem] text-[#7a6a52] mt-1">
                                {tf('lore.entry.sign', { day: entry.day })}
                            </span>
                        </div>
                    {/each}

                    {#if gala}
                        <!-- Set apart on purpose: pressed into the book rather
                             than written into the run of days, and it stays
                             there while the daily lines come and go. -->
                        <div class="mb-5 mt-8 pl-4 py-3 border-l-4 border-[#b3627a] bg-[#f3e3e8]/60 rounded-r-sm"
                             style="rotate:0.3deg">
                            <span class="font-hand block text-[0.625rem] uppercase tracking-[0.2em] text-[#b3627a] mb-1">
                                {t('lore.gala.label')}
                            </span>
                            <p class="font-hand text-[#33475b] text-[1.0625rem] leading-[1.875rem]">
                                {gala.text}
                            </p>
                            <span class="font-hand block text-right text-[0.6875rem] text-[#7a6a52] mt-1">
                                {tf('lore.entry.sign', { day: gala.day })}
                            </span>
                        </div>
                    {/if}

                    <div class="mt-4">
                        {#if doneToday}
                            <p class="text-[0.8125rem] text-[#8d6e63] italic">
                                {t('lore.done')}
                            </p>
                        {:else}
                            <button type="button" onclick={addLine}
                                    class="text-sm font-serif text-[#5d4037] bg-[#efebe9] hover:bg-[#e0d8d0] border-2 border-dashed border-[#a1887f] rounded-sm px-5 py-2.5 transition-colors shadow-sm">
                                <img src="assets/img/ui/ui_pen.webp" alt="" width="16" height="16"
                                     class="w-4 h-4 inline-block align-[-0.2em] mr-1.5 select-none"
                                     onerror={(e) => e.currentTarget.outerHTML = '🖊️'}> {t('lore.add')}
                            </button>
                            <p class="text-[0.6875rem] text-[#6d4c41] italic mt-2">
                                {t('lore.addHint')}
                            </p>
                        {/if}
                    </div>
                </div>

                <div class="bg-[#efebe9] p-6 rounded-sm border border-[#d7ccc8] italic text-center mt-12 shadow-inner">
                    {t('lore.ceoQuote')}
                    <br>
                    <span class="font-bold not-italic text-sm mt-3 block uppercase tracking-widest text-[#5d4037]">{t('lore.ceoSign')}</span>
                </div>

            </div>

            <div class="book-foot p-6 bg-[#d7ccc8] border-t-4 border-[#8d6e63] flex justify-center">
                <button onclick={() => engine.closeLoreModal()}
                        class="bg-[#5d4037] hover:bg-[#3e2723] text-[#fdf6e3] px-10 py-3 rounded-sm shadow-lg font-bold uppercase tracking-wider transition-transform hover:scale-105 border-2 border-[#8d6e63]">
                    {t('lore.close')}
                </button>
            </div>

        </div>
    </div>
{/if}
