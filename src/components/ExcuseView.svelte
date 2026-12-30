<!--
  Müller's box of excuses (8.2): three index cards, and he pulls one.

  What is on them is worked out by engine_excuses.js; taking one ends the
  scene. The cards are buttons with `data-excuse`, which the number keys look
  for while this window is open (src/engine.js), and nothing in here is read
  aloud: the sentence is spoken once he says it.

  It exists in the office, so it looks like it in both looks: cards on petrol,
  the box's honey-coloured front below, his own pencil notes on whoever stands
  in front of him.
-->
<script>
    import { state } from '../engine/engine_state.svelte.js';
    import { engine } from '../engine.js';
    import { t, tf, tree } from '../i18n/i18n.svelte.js';
    import { EXCUSES, excusePicture } from '../engine/excuses.js';
    import { personOf } from '../engine/favour_view.js';

    // i18n-uses: excuse.kind.house, excuse.kind.office, excuse.kind.food, excuse.kind.body, excuse.kind.odd
    // The colour of the tab, a class a sort: composed names are invisible to
    // whoever looks for them.
    const TABS = { house: 'tab-house', office: 'tab-office', food: 'tab-food', body: 'tab-body', odd: 'tab-odd' };

    const nameOf = (who) => t(`favour.name.${who}`);

    const who  = $derived(state.excuseOffer ? engine.excuseListener() : null);
    // i18n-uses: excuse.before, excuse.phone, excuse.earshot
    const where = $derived(state.excuseEar ? 'excuse.earshot' : state.currentEventType === 'calls' ? 'excuse.phone' : 'excuse.before');
    const face = $derived(who ? personOf(who) : null);
    const key  = (slot) => {
        if (!state.showHotkeys) return '';
        return ([state.keyBinds.opt1, state.keyBinds.opt2, state.keyBinds.opt3][slot] ?? '').replace(/^Arrow/, '').toUpperCase();
    };
    const cards = $derived((state.excuseOffer ?? []).map((x, slot) => {
        const hint = engine.excuseHint(x);
        return { slot, ...EXCUSES[x], picture: excusePicture(x), says: tree().excuses[x], hint: hint && { how: hint.how, text: tf(`excuse.hint.${hint.how}`, { name: nameOf(hint.who) }) }, key: key(slot) };
    }));
</script>

<div class={['box', state.stageLive ? 'box-px' : 'box-classic']}>
    <div class="head">
        <h3>{t('excuse.title')}</h3>
        {#if face}
            <p class="before"><img src={face.img} alt="" />{tf(where, { name: face.name })}</p>
        {/if}
    </div>

    <div class="cards">
        {#each cards as card (card.id)}
            <button type="button" data-excuse class="card" onclick={() => engine.takeExcuse(card.slot)}>
                <span class="tab {TABS[card.kind]}">{t(`excuse.kind.${card.kind}`)}</span>
                <span class="paper">
                    <img class="motif" src={card.picture} alt="" />
                    <span class="says font-hand">{card.says}</span>
                    <span class="foot">
                        <span class="minutes">{tf('excuse.minutes', { m: card.m })}</span>
                        {#if card.hint}<span class={['pencil font-hand', { bad: card.hint.how === 'doubts' || card.hint.how === 'again' }]}>{card.hint.text}</span>{/if}
                        {#if card.key}<kbd>{card.key}</kbd>{/if}
                    </span>
                </span>
            </button>
        {/each}
    </div>

    <div class="front">
        <span class="plate">{tf('excuse.left', { left: state.excusesLeft })}</span>
        <p>{t('excuse.hint')}</p>
        <button type="button" class="back" onclick={() => engine.closeExcuseModal()}>{t('common.cancel')}</button>
    </div>
</div>

<style>
    .box { --ink: #14141f; display: flex; flex-direction: column; background: #2f8699; color: #f4fafb; overflow: hidden; }
    .box-px { box-shadow: 0 -4px 0 0 var(--ink), 0 4px 0 0 var(--ink), -4px 0 0 0 var(--ink), 4px 0 0 0 var(--ink); overflow: visible; }
    .box-classic { border-radius: 0.875rem; box-shadow: 0 24px 60px rgb(0 0 0 / 0.55); }

    .head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem 1rem; padding: 1rem 1.25rem 0; }
    h3 { margin: 0; font-size: 1.375rem; font-weight: 800; line-height: 1.2; }
    .box-px h3 { font: 700 1.5rem/1.2 var(--px-font); }
    .before { display: flex; align-items: center; gap: 0.625rem; margin: 0; font-weight: 700; }
    .before img { width: 2.5rem; height: 2.5rem; object-fit: cover; background: #174b59; }
    .box-px .before { font: 700 1rem/1 var(--px-font); }
    .box-px .before img { box-shadow: 0 0 0 3px var(--ink); }
    .box-classic .before img { border-radius: 0.375rem; }

    /* The cards stand in the box: their lower edge goes behind its front. */
    .cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.125rem; padding: 1.25rem 1.25rem 0; }
    .card { display: flex; flex-direction: column; align-items: flex-start; min-width: 0; padding: 0; text-align: left; color: #2b2430; cursor: pointer; transition: translate 120ms steps(3); }
    .card:is(:hover, :focus-visible) { translate: 0 -0.625rem; }
    .card:focus-visible { outline: none; }
    .tab { position: relative; z-index: 1; margin-left: 0.875rem; padding: 0.3125rem 0.75rem 0.375rem; font-size: 0.8125rem; font-weight: 800; line-height: 1.1; color: #1c2433; }
    .box-px .tab { font: 700 1rem/1 var(--px-font); box-shadow: 0 0 0 3px var(--ink); }
    .box-classic .tab { border-radius: 0.375rem 0.375rem 0 0; }
    .tab-house { background: #9ed0ee; }
    .tab-office { background: #ffd166; }
    .tab-food { background: #ffb38a; }
    .tab-body { background: #f5a9b8; }
    .tab-odd { background: #c9b8f0; }

    .paper {
        --rule: 1.75rem;
        position: relative; flex: 1; display: flex; flex-direction: column; width: 100%; min-width: 0; padding: 0.75rem 1rem 1.125rem;
        background: #fbf5e3;
    }
    .box-px .paper { box-shadow: 0 -3px 0 0 var(--ink), -3px 0 0 0 var(--ink), 3px 0 0 0 var(--ink); }
    .box-classic .paper { border-radius: 0.375rem 0.375rem 0 0; box-shadow: 0 -2px 10px rgb(10 30 40 / 0.35); }
    .card:is(:hover, :focus-visible) .paper { background: #fffdf4; }
    .box-px .card:is(:hover, :focus-visible) .paper { box-shadow: 0 -3px 0 0 #ffd166, -3px 0 0 0 #ffd166, 3px 0 0 0 #ffd166; }
    .box-classic .card:is(:hover, :focus-visible) .paper { box-shadow: 0 0 0 3px #ffd166; }
    .motif { align-self: center; width: 5rem; height: 5rem; margin-bottom: 0.625rem; }
    /* the card's red head line and its blue ruling, and the writing on it */
    .says {
        flex: 1; padding: 0.125rem 0 0.25rem; border-top: 2px solid #e2807a; color: #243a63; font-size: 1.125rem; line-height: var(--rule); overflow-wrap: break-word;
        background: repeating-linear-gradient(transparent 0 calc(var(--rule) - 1px), #bcd3e6 calc(var(--rule) - 1px) var(--rule)) 0 0.0625rem;
    }
    .foot { display: flex; align-items: center; gap: 0.625rem; min-height: 2.25rem; margin-top: 0.625rem; }
    .minutes { flex: none; padding: 0.1875rem 0.5rem 0.25rem; background: #2b3148; color: #ffd166; font-size: 0.875rem; font-weight: 700; white-space: nowrap; }
    .box-px .minutes { font: 700 1rem/1 var(--px-font); padding: 0.25rem 0.5rem 0.375rem; }
    .box-classic .minutes { border-radius: 0.25rem; }
    .pencil { flex: 1; min-width: 0; color: #2c7a45; font-size: 1rem; line-height: 1.15; rotate: -1.5deg; }
    .pencil.bad { color: #a63a2e; }
    kbd { flex: none; margin-left: auto; min-width: 1.5rem; padding: 0.125rem 0.375rem; background: #39425f; color: #f3ead2; font: 700 0.875rem/1.3 'JetBrains Mono', monospace; text-align: center; }
    .box-px kbd { font: 700 1rem/1 var(--px-font); padding: 0.25rem 0.375rem 0.3125rem; box-shadow: 0 0 0 2px var(--ink); }
    .box-classic kbd { border-radius: 0.25rem; }

    .front {
        position: relative; z-index: 1; display: flex; align-items: center; gap: 1rem; padding: 0.875rem 1.25rem 1rem;
        background: #e6bd80; color: #3a2412; box-shadow: inset 0 4px 0 0 #f3d6a4;
    }
    .box-px .front { box-shadow: 0 -4px 0 0 var(--ink), inset 0 4px 0 0 #f3d6a4, inset 0 -4px 0 0 #cf9e5c; }
    .front p { flex: 1; min-width: 0; margin: 0; font-size: 0.9375rem; line-height: 1.4; }
    .plate { flex: none; padding: 0.375rem 0.75rem 0.4375rem; background: #fbf5e3; color: #2b2430; font-weight: 700; font-size: 0.9375rem; line-height: 1.1; }
    .box-px .plate { font: 700 1rem/1 var(--px-font); box-shadow: 0 0 0 3px var(--ink), 0 0 0 6px #c9922e; }
    .box-classic .plate { border-radius: 0.1875rem; box-shadow: 0 0 0 2px #c9922e; }
    .back { flex: none; min-height: 2.5rem; padding: 0.5rem 1rem; background: #3b4459; color: #f4fafb; font-weight: 700; }
    .back:is(:hover, :focus-visible) { background: #56637d; }
    .box-px .back { font: 700 1rem/1 var(--px-font); box-shadow: 0 0 0 3px var(--ink), inset 0 3px 0 0 #66718c; }
    .box-classic .back { border-radius: 0.375rem; }

    /* A phone: the cards lie on top of each other, the picture beside the text. */
    @media (max-width: 760px) {
        .head { padding: 0.75rem 0.875rem 0; }
        .cards { grid-template-columns: minmax(0, 1fr); gap: 0.75rem; padding: 0.75rem 0.875rem; }
        .paper { --rule: 1.5rem; display: grid; grid-template-columns: 3rem minmax(0, 1fr); column-gap: 0.75rem; padding: 0.625rem 0.75rem 0.625rem; }
        .box-classic .paper { border-radius: 0.375rem; }
        .motif { width: 3rem; height: 3rem; margin: 0; }
        .says { font-size: 1rem; }
        .foot { grid-column: 1 / -1; min-height: 1.75rem; margin-top: 0.375rem; }
        .front { flex-wrap: wrap; gap: 0.625rem 0.875rem; padding: 0.75rem 0.875rem; }
        .front p { order: 3; flex: 1 0 100%; font-size: 0.875rem; }
        .back { margin-left: auto; }
        .card:is(:hover, :focus-visible) { translate: none; }
    }
</style>
