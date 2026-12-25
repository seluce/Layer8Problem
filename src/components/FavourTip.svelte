<!--
  The card beside a face: what the favour does, its catch, who takes it badly,
  and the button that redeems it - or what somebody is up to and until when.

  One for the whole page, laid beside whichever face is open (state.favourTip):
  it would be cut off inside the boxes the faces hang in. It goes with a press
  anywhere else, with Escape, and with every change of what the terminal shows
  (engine_ui._setTerminal) or a window that opens.
-->
<script>
    import { state as game } from '../engine/engine_state.svelte.js';
    import { engine } from '../engine.js';
    import { t, tf } from '../i18n/i18n.svelte.js';
    import { renderRecipe } from '../engine/recipe.js';
    import { levelOf } from '../engine/standing.js';
    import { NAME_OF, RIVAL, RIVAL_COST } from '../engine/favours.js';
    import { untilValue } from '../engine/engine_favours.js';
    import { favourFaces, catchOf, lineOf, personOf } from '../engine/favour_view.js';

    // i18n-uses: team.level.accomplice, team.level.allied, team.level.friendly, team.level.neutral
    // i18n-uses: team.level.sceptical, team.level.annoyed, team.level.hates
    const face = $derived(game.favourTip && !game.isEmailOpen && !game.modal?.open
        ? favourFaces().find(f => f.key === game.favourTip) ?? null : null);
    const level = $derived(face ? levelOf(game.reputation[NAME_OF[face.who]] ?? 0).key : 'neutral');
    const catches = $derived(face && !face.kind ? catchOf(face.who) : null);
    const rival = $derived(catches && !catches.pal ? RIVAL[face.who] : null);
    const blocked = $derived(face && !face.kind ? renderRecipe(engine.favourBlocked(face.who)) : null);
    const doing = $derived(face?.kind ? tf(`favour.on.${face.kind}`, { until: renderRecipe(untilValue(face.until)), n: face.tickets ?? '' }) : '');
    const key = $derived(game.showHotkeys ? (game.keyBinds.confirm ?? '').replace(/^Arrow/, '').toUpperCase() : '');

    // Beside the face in the pixel look, below it in the classic one, and
    // inside the window either way. Measured again when anything moves.
    const GAP = 14, EDGE = 12;
    let w = $state(0), h = $state(0), place = $state(null);
    function measure() {
        const all = [...document.querySelectorAll(`[data-favour="${game.favourTip}"]`)].filter(n => n.offsetParent !== null || getComputedStyle(n).position === 'fixed');
        const at = all[0]?.getBoundingClientRect();
        if (!at || !w) { place = null; return; }
        const fitX = (x) => Math.max(EDGE, Math.min(innerWidth - w - EDGE, x)), fitY = (y) => Math.max(EDGE, Math.min(innerHeight - h - EDGE, y));
        if (game.stageLive) {
            const right = at.right + GAP + w + EDGE <= innerWidth;
            place = { x: fitX(right ? at.right + GAP : at.left - GAP - w), y: fitY(at.top) };
        } else {
            const below = at.bottom + 8 + h + EDGE <= innerHeight;
            place = { x: fitX(at.left), y: fitY(below ? at.bottom + 8 : at.top - 8 - h) };
        }
    }
    $effect(() => { game.favourTip; game.stageLive; w; h; if (face) measure(); });

    function away(e) {
        if (!game.favourTip || e.target.closest?.('#favour-tip, [data-favour]')) return;
        game.favourTip = null;
    }
    const focusOnShow = (node) => { node.focus({ preventScroll: true }); };
</script>

<svelte:window onresize={measure} onscrollcapture={measure} onpointerdown={away} />

{#if face}
    {#key face.key}
        <div id="favour-tip" role="group" aria-label={face.name} bind:offsetWidth={w} bind:offsetHeight={h}
             class={game.stageLive ? 'px-box px-fav-tip' : 'fixed z-900 w-[min(26rem,calc(100vw-1.5rem))] bg-slate-900 border border-slate-600 rounded-xl p-4 shadow-2xl text-sm text-slate-200 leading-relaxed'}
             style="left: {place?.x ?? 0}px; top: {place?.y ?? 0}px; visibility: {place ? 'visible' : 'hidden'}">
            <div class={game.stageLive ? 'px-fav-head' : 'flex items-baseline justify-between gap-3 mb-1.5'}>
                <strong class={game.stageLive ? '' : 'text-base text-amber-300'}>{face.name}</strong>
                <span class={game.stageLive ? 'px-fav-level' : 'text-[0.625rem] font-bold uppercase tracking-widest text-slate-300'}>{t(`team.level.${level}`)}</span>
            </div>
            {#if face.kind}
                <p>{doing}</p>
            {:else}
                <p>{lineOf(face.who, 'can')}</p>
                <p class={game.stageLive ? ['px-fav-catch', { 'px-fav-none': catches.none }] : `mt-2 ${catches.none ? 'text-emerald-300' : 'text-red-300'}`}>
                    <strong>{t('favour.tip.catch')}</strong> {catches.text}
                </p>
                {#if rival}
                    <p class={game.stageLive ? 'px-fav-rival' : 'mt-2 flex items-center gap-2 text-slate-300'}>
                        <img src={personOf(rival)?.img} alt="" class={game.stageLive ? '' : 'w-7 h-7 shrink-0 rounded-full object-cover bg-slate-700'}>
                        <span class="min-w-0">{lineOf(face.who, 'vex')} <strong class={game.stageLive ? '' : 'text-red-300 whitespace-nowrap'}>{personOf(rival)?.name} −{RIVAL_COST}</strong></span>
                    </p>
                {/if}
                {#if blocked}
                    <p class={game.stageLive ? 'px-fav-later' : 'mt-3 rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-slate-300'}>{blocked}</p>
                {:else}
                    <button type="button" data-favour-go {@attach focusOnShow} onclick={() => engine.redeemFavour(face.who)}
                            class={game.stageLive ? 'px-go px-fav-go' : 'w-full mt-3 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-colors'}>
                        {t('favour.tip.redeem')}
                        {#if key}<kbd class={game.stageLive ? 'px-key' : 'key-hint'}>{key}</kbd>{/if}
                    </button>
                {/if}
            {/if}
        </div>
    {/key}
{/if}
