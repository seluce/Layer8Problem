<!--
  What came of an answer, in the pixel look: the same card as the event it
  concludes, with what was said as its title and the faces it leaves above it.
  ResultView.svelte works out the values and draws the classic one.
-->
<script>
    import { state } from '../../engine/engine_state.svelte.js';
    import { engine } from '../../engine.js';
    import { t, tree } from '../../i18n/i18n.svelte.js';
    import { renderRecipe } from '../../engine/recipe.js';
    import ReadButton from '../ReadButton.svelte';
    import ResultPills from '../ResultPills.svelte';
    import VoidButton from '../VoidButton.svelte';
    import { personOf } from '../../engine/favour_view.js';
    import StagePortrait from './StagePortrait.svelte';
    import { faceOf, motifOf } from '../../engine/motifs.js';
    import { excusePicture } from '../../engine/excuses.js';

    let { view, parts, canRead } = $props();

    // The result is recorded as a path into the tree (engine/recipe.js), and
    // the option's own words lie beside it: `t` next to `r`. A chain's result
    // has no caption of its own and goes under "Result".
    // A colleague's favour, the settling of a score and an excuse bring a title.
    const said = $derived.by(() => {
        if (view.title) return renderRecipe(view.title);
        const ref = view.text?.ref, path = ref?.path;
        if (!path || path.at(-1) !== 'r' || !path.includes('opts')) return null;
        return renderRecipe({ ref: { ...ref, path: [...path.slice(0, -1), 't'] } });
    });
    // The same face or picture as the scene it concludes, see EventView.
    const scene = $derived(state.stageScene ? state.currentEventId : null);
    const person = $derived.by(() => {
        if (view.favour) return personOf(view.favour);
        const who = state.stageScene?.char, face = who ? null : faceOf(scene);
        return tree().chars?.find(c => who ? c.name === who : face && c.img?.endsWith(`/${face}.webp`)) ?? null;
    });
    const name = $derived(view.favour ? person?.name ?? null : state.stageScene?.char ?? person?.name ?? null);
    const motif = $derived(view.excuse ? excusePicture(view.excuse.x) : name ? null : motifOf(scene));
    // An excuse shows the thing it is about: he has left whoever that was.
    const initials = $derived((name ?? '').split(/\s+/).map(w => w[0]?.toUpperCase() ?? '').join('').slice(0, 2));

    const key = $derived(state.showHotkeys ? (state.keyBinds.confirm ?? '').replace(/^Arrow/, '').toUpperCase() : '');
</script>

<div class="px-box px-card px-card-result fade-in">
    <StagePortrait person={view.excuse ? null : person} name={view.excuse ? null : name} {initials} {motif} img="assets/img/ui/ui_result.webp" icon="📋" />

    <div class="px-prose">
        <div class="px-head">
            <span class="px-kind {view.favour ? (view.kind === 'bill' ? 'text-red-400' : 'text-yellow-300') : view.excuse ? 'text-teal-300' : 'text-emerald-400'}">{t(view.favour ? `event.type.${view.kind}` : view.excuse ? 'event.type.excuse' : 'result.title')}</span>
            {#if canRead}<span class="px-aside"><ReadButton /></span>{/if}
        </div>
        {#if said}<h2 class="px-title">{said}</h2>{/if}
        <p class="px-text">{#each parts as part}{#if part.href}<a href={part.href} target="_blank" rel="noopener noreferrer" class="px-link">{part.text}</a>{:else}{part.text}{/if}{/each}</p>
        {#each view.more ?? [] as line}<p class="px-text px-text-more">{renderRecipe(line)}</p>{/each}
        {#each view.after ?? [] as line}<p class="px-text px-text-after">{renderRecipe(line)}</p>{/each}
        {#each view.facts ?? [] as fact}<p class="px-cause">{renderRecipe(fact)}</p>{/each}
        <div class="px-pills">
            <ResultPills m={view.m} tickets={view.tickets} l={view.l} a={view.a} b={view.b} moves={view.moves} voided={view.voided} door={view.door} />
            <VoidButton />
        </div>
    </div>

    <button data-continue class="px-go" onclick={() => engine.runAction({ fn: view.action })}>
        <span>{t(view.buttonKey ?? 'terminal.btn.continue')}</span>
        {#if key}<kbd class="px-key">{key}</kbd>{/if}
    </button>
</div>
