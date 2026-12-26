<!--
  What stands on `modal-overlay`: the end of a day, a week or a night
  (EndScreen.svelte), or a notice the engine puts up in between - a warning, the
  valve, the ticket jam, H.A.L.G.E.R.D.'s first words.

  A notice arrives as a finished sentence and is dismissed with a keystroke. An
  end arrives as recipes, numbers and ids, because the player may hold it open
  as long as they like and switch the language under it.
-->
<script>
    import { state as game } from '../engine/engine_state.svelte.js';
    import { engine } from '../engine.js';
    import { renderRecipe } from '../engine/recipe.js';
    import { t } from '../i18n/i18n.svelte.js';
    import EndScreen from './EndScreen.svelte';

    const modal = $derived(game.modal);
    const say = (value) => (typeof value === 'string' ? value : renderRecipe(value) ?? '');

    // H.A.L.G.E.R.D. speaking, not the company writing. The two hints in front
    // of the first mail and the first emergency are HELP, and in the red of a
    // warning they read as one. They wear the tutorial's face instead: cyan, the
    // robot above the title, and the text inset in mono. `tone` names it, and
    // the valve's own colour; everything else is a warning.
    const isHalgerd = $derived(modal.tone === 'halgerd');
    const theme = $derived(isHalgerd ? { title: 'text-cyan-400', border: 'border-cyan-500' }
                         : modal.tone === 'rage' ? { title: 'text-orange-500', border: 'border-orange-500' }
                         : { title: 'text-red-500', border: 'border-red-600' });
</script>

{#if modal.open && (modal.isEnd || modal.isNight)}
    <EndScreen />
{:else if modal.open}
    <!-- Keeps the id: engine.js finds the button of the confirm key through it. -->
    <div id="modal-content"
         class="notice {isHalgerd ? 'max-w-md' : 'max-w-2xl'} w-full bg-slate-900 border-2 {theme.border}
                p-8 rounded-xl text-center shadow-2xl max-h-[90vh] overflow-y-auto relative overflow-x-hidden">

        {#if isHalgerd}
            <!-- The same face the tutorial wears: the robot, a hairline above
                 it, a tracked-out heading and the words inset in mono. -->
            <div class="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-cyan-500 to-transparent"></div>
            <div class="mb-4 drop-shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                <img src="assets/img/actions/act_halgerd.webp" alt="" width="56" height="56"
                     class="w-14 h-14 mx-auto select-none"
                     onerror={(e) => e.currentTarget.outerHTML = '<span class="text-4xl">🤖</span>'}>
            </div>
            <h1 class="text-xl font-black {theme.title} mb-4 uppercase tracking-widest">{say(modal.title)}</h1>
            <div class="bg-slate-950 border border-slate-800 p-4 rounded-lg text-left shadow-inner">
                <p class="text-slate-300 text-sm leading-relaxed font-mono">{@html modal.text}</p>
            </div>
        {:else}
            <h1 class="text-4xl font-black {theme.title} mb-4">{say(modal.title)}</h1>
            <div class="text-lg text-slate-300 italic">{@html modal.text}</div>
        {/if}

        <!-- data-modal-continue is the confirm key's anchor (engine.js). -->
        <button data-modal-continue onclick={() => engine.closeModal()}
                class="{isHalgerd
                    ? 'w-full bg-cyan-900/40 hover:bg-cyan-600 text-cyan-400 hover:text-white border border-cyan-700 mt-6'
                    : 'bg-white text-black hover:bg-slate-200 mt-2'}
                        px-8 py-3 rounded-sm font-bold uppercase shadow-lg transition-colors">{t('end.btn.ok')}</button>
    </div>
{/if}
