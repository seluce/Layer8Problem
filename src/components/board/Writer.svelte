<!--
  A sheet out of his own pad, still empty: three notes he could write today,
  each with what it does. Which three it is follows from the career's turn and the day
  (ownOf, engine/board.js); the one he picks hangs there at once.
-->
<script>
    import { state as game } from '../../engine/engine_state.svelte.js';
    import { engine } from '../../engine.js';
    import { t, tree } from '../../i18n/i18n.svelte.js';
    import { OWN_GIVES, ownOf } from '../../engine/board.js';
    import { nowOf, portalPicture } from '../../engine/portal.js';
    import ItemValues from '../ItemValues.svelte';

    // i18n-uses: board.kind.honest, board.kind.polite, board.kind.odd
    const serves = $derived(engine.portalServes());
    const choices = $derived(ownOf(game.turn, nowOf(game).day).map(o => ({ ...o, note: tree().board.find(n => n.id === o.id) })).filter(o => o.note));
</script>

<article class="slip">
    <div class="pad">
        <img src={portalPicture('pen')} alt="" width="48" height="48">
        <h3>{t('board.own')}</h3>
        <p>{serves ? t('board.ownText') : t('board.shut')}</p>
        <div class="choices">
            {#each choices as one (one.id)}
                <button type="button" disabled={!serves} onclick={() => engine.boardWrite(one.id)}>
                    <span class="what">{one.note.t}</span>
                    <span class="how"><span>{t(`board.kind.${one.kind}`)}</span><ItemValues item={{ use: OWN_GIVES[one.kind] }} small /></span>
                </button>
            {/each}
        </div>
    </div>
</article>

<style>
    .slip { padding: 0.875rem 0.375rem 1.25rem; }
    .pad { position: relative; padding: 1.25rem; color: #1e3a8a; background: linear-gradient(rgb(96 146 205 / 0.28) 1px, transparent 1px) 0 0 / 1rem 1rem, linear-gradient(90deg, rgb(96 146 205 / 0.28) 1px, transparent 1px) 0 0 / 1rem 1rem, #fdfdf8; }
    .pad::before { content: ''; position: absolute; inset: 0 0 auto; height: 0.625rem; background: #2a788a; }
    :global(.wall-px) .pad { box-shadow: 0 0 0 4px var(--ink), 6px 8px 0 4px var(--shade); }
    :global(.wall-classic) .pad { border-radius: 2px; box-shadow: 0 1px 2px rgb(110 52 16 / 0.5), 4px 8px 16px rgb(124 60 20 / 0.45); }
    img { float: right; width: 2.75rem; height: 2.75rem; margin: 0.25rem -0.25rem 0.25rem 0.625rem; }
    h3 { margin: 0.375rem 0 0.25rem; font-family: 'Kalam', cursive; font-size-adjust: 0.5; font-size: 1.25rem; line-height: 1.2; text-decoration: underline; }
    p { font-size: 0.875rem; line-height: 1.45; color: #334155; }
    .choices { display: grid; clear: both; gap: 0.5rem; padding-top: 0.625rem; }
    button { display: grid; gap: 0.375rem; min-width: 0; padding: 0.5rem 0.625rem 0.5625rem; background: #2f3b63; color: #f3ead2; text-align: left; line-height: 1.25; cursor: pointer; }
    button:is(:hover, :focus-visible):enabled { background: #3d4d80; }
    button:focus-visible { outline: 3px solid #b45309; outline-offset: 2px; }
    button:disabled { background: #64748b; cursor: default; }
    .what { font-size: 0.9375rem; font-weight: 700; }
    .how { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem 0.75rem; font-size: 0.8125rem; color: #cbd5e1; }
    :global(.wall-px) button { font-family: var(--px-font); }
</style>
