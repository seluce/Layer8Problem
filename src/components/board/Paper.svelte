<!--
  One note of the noticeboard with whatever is taped to it. The layout is the
  note's `kind`, the paper its `tone` (tones.js); what of it is up already -
  how many answers, his line on the list, the slip he tore off - comes from
  wallOf() in engine/board.js as `up`.

  The text fields carry <strong>, <em> and <br>, so they go through {@html}.
  They come from data/data_board.js and are never player input.

  Grey ink on the paper is slate-600 or darker. The papers run from white to
  pink and grey, and the lighter greys passed on one and failed on the next.
-->
<script>
    import { state as game } from '../../engine/engine_state.svelte.js';
    import { engine } from '../../engine.js';
    import { t, tf } from '../../i18n/i18n.svelte.js';
    import { LIST_GIVES } from '../../engine/board.js';
    import { portalPicture } from '../../engine/portal.js';
    import ItemValues from '../ItemValues.svelte';
    import { lookOf } from './tones.js';

    let { note, up, fresh = [] } = $props();

    const look = $derived(lookOf(note));
    const replies = $derived((note.replies ?? []).slice(0, up.answers));
    const mine = $derived(up.list?.opt != null ? note.opts[up.list.opt] : null);
    const tears = $derived(!!note.tabs && engine.boardTears(note.id));
    // New to him on this visit: the note itself, or an answer to him.
    const isNew = $derived(fresh.includes(note.id));
    const newReply = (i) => fresh.includes(`${note.id}#${i}`);
</script>

{#snippet picture()}{#if note.pic}<img class="pic" src={portalPicture(note.pic)} alt="" width="48" height="48">{/if}{/snippet}

{#snippet reply(text, sign, i, news)}
    <div class={['paper taped', { other: i % 2, sway: news }]}>
        <i class="strip" aria-hidden="true"></i>
        {#if news}<span class="flag">{t('board.fresh')}</span>{/if}
        <p class="hand">{@html text}</p>
        {#if sign}<p class="hand sign">{sign}</p>{/if}
    </div>
{/snippet}

<article class="slip" data-note={note.id}>
    <div class={['paper', note.kind ?? 'note', { sway: isNew, own: up.own }]} style="--paper: {look.paper}; --tone: {look.ink}; rotate: {look.tilt}">
        <i class="pin" style="--pin: {look.pin}" aria-hidden="true"></i>
        {#if isNew}<span class="flag">{t('board.fresh')}</span>{/if}

        {#if note.kind === 'official'}
            <p class="dept">{@render picture()}<span>{note.dept}</span></p>
            <h3 class="plain">{note.title}</h3>
            <p class="small">{@html note.body}</p>
            {#if note.items?.length}<ul>{#each note.items as item, i (i)}<li>{item}</li>{/each}</ul>{/if}
            {#if note.foot}<p class="foot">{note.foot}</p>{/if}

        {:else if note.kind === 'quote'}
            <h3 class="typed">{note.title}</h3>
            <p class="small typed">{@html note.body}</p>
            <p class="small typed sender">{note.sign}</p>

        {:else if note.kind === 'press'}
            <h3 class="press-name">{note.title}</h3>
            <h4 class="press-head">{note.sub}</h4>
            <p class="press-text">{@html note.body}</p>
            {#if note.stamp}<p class="stamp">{note.stamp}</p>{/if}

        {:else if note.kind === 'alert'}
            {@render picture()}
            <h3 class="warn">{note.title}</h3>
            <p class="small strong">{note.sub}</p>
            <p class="small">{@html note.body}</p>
            {#if note.sign}<p class="small strong sender">{note.sign}</p>{/if}

        {:else if note.kind === 'tearoff'}
            {@render picture()}
            <h3 class="ad">{note.title}</h3>
            <p class="ad-sub">{note.sub}</p>
            <p class="small">{@html note.body}</p>
            {#if note.note}<p class="small aside">{note.note}</p>{/if}
            <div class="tabs">
                {#each note.tabs as tab, i (i)}
                    {#if up.torn === i}<span class="gone"></span>
                    {:else}<button type="button" disabled={!tears} aria-label={tf('board.tear', { word: tab })} onclick={() => engine.boardTear(note.id, i)}><span>{tab}</span></button>{/if}
                {/each}
            </div>

        {:else}
            {@render picture()}
            <h3 class="hand head">{note.title}</h3>
            {#if note.body}<p class="hand">{@html note.body}</p>{/if}
            {#if note.kind === 'list'}
                <ul class="names">
                    {#each note.names as name, i (i)}<li class="hand">{name}</li>{/each}
                    <li class={['hand mine', { empty: !mine }]}>{mine?.line ?? ''}</li>
                </ul>
                {#if !mine}
                    <p class="small ask">{engine.portalServes() ? t('board.line') : t('board.shut')}</p>
                    <div class="choices">
                        {#each note.opts as opt, i (i)}
                            <button type="button" class="choice" disabled={!engine.portalServes()} onclick={() => engine.boardSign(i)}><span>{opt.t}</span><ItemValues item={{ use: LIST_GIVES[i] }} small /></button>
                        {/each}
                    </div>
                {/if}
            {/if}
            {#if up.own}<p class="hand sign">{t('board.signed')}</p>
            {:else if note.sign}<p class="hand sign">{note.sign}</p>{/if}
        {/if}

        {#if note.scrawl}<p class="hand scrawl">{note.scrawl}</p>{/if}
    </div>

    {#if up.torn != null}<p class="told">{note.torn}</p>{/if}
    {#each replies as [text, sign], i (i)}{@render reply(text, sign, i, newReply(i))}{/each}
    {#if up.list?.answered}{@render reply(mine.after[0], mine.after[1], 0, newReply(0))}{/if}
</article>

<style>
    .slip { padding: 0.875rem 0.375rem 1.25rem; }
    .paper { position: relative; min-width: 0; padding: 1.25rem; background: var(--paper); color: #334155; overflow-wrap: break-word; transition: scale 0.2s; }
    .paper:hover { z-index: 1; }
    .paper::after { content: ''; display: block; clear: both; }
    :global(.wall-px) .paper { box-shadow: 0 0 0 4px var(--ink), 6px 8px 0 4px var(--shade); }
    :global(.wall-classic) .paper { border-radius: 2px; box-shadow: 0 1px 2px rgb(110 52 16 / 0.5), 4px 8px 16px rgb(124 60 20 / 0.45); }

    .hand { font-family: 'Kalam', cursive; font-size-adjust: 0.5; font-size: 1.0625rem; line-height: 1.375; color: #1e293b; }
    .head { margin-bottom: 0.375rem; font-size: 1.1875rem; line-height: 1.2; text-decoration: underline; color: var(--tone); }
    .sign { margin-top: 0.5rem; font-size: 0.9375rem; line-height: 1.25; text-align: right; color: #334155; }
    .small { font-size: 0.8125rem; line-height: 1.5; }
    .strong { font-weight: 700; color: #1e293b; }
    .pic { float: right; width: 2.75rem; height: 2.75rem; margin: -0.25rem -0.25rem 0.25rem 0.625rem; object-fit: contain; }

    .dept { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.75rem; padding-bottom: 0.25rem; border-bottom: 2px solid #1e3a8a; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #1e3a8a; }
    .dept .pic { float: none; flex: none; width: 1.75rem; height: 1.75rem; margin: 0; }
    .plain { margin-bottom: 0.375rem; font-size: 0.9375rem; font-weight: 700; color: #1e293b; }
    ul { margin: 0.5rem 0 0; padding-left: 1.125rem; list-style: disc; font-size: 0.8125rem; line-height: 1.45; }
    li + li { margin-top: 0.1875rem; }
    .foot { margin-top: 0.75rem; padding: 0.375rem 0.5rem; background: #f1f5f9; font-size: 0.75rem; font-style: italic; text-align: center; color: #475569; }
    .typed { font-family: ui-monospace, monospace; color: #1e293b; }
    h3.typed { margin-bottom: 0.5rem; font-size: 0.875rem; font-weight: 700; text-decoration: underline; }
    .sender { margin-top: 0.75rem; text-align: right; }
    .press-name, .press-head, .press-text { font-family: ui-serif, Georgia, serif; color: #0f172a; }
    .press-name { margin-bottom: 0.5rem; padding-bottom: 0.25rem; border-bottom: 1px solid #1e293b; font-size: 1.125rem; font-weight: 700; }
    .press-head { margin-bottom: 0.5rem; font-size: 0.9375rem; font-weight: 700; line-height: 1.25; }
    .press-text { font-size: 0.8125rem; line-height: 1.45; }
    .stamp { display: inline-block; margin-top: 0.75rem; padding: 0.125rem 0.5rem; border: 2px solid #b91c1c; rotate: -3deg; font-size: 0.75rem; font-weight: 700; color: #b91c1c; }
    .alert { border-left: 0.5rem solid #dc2626; }
    .warn { margin-bottom: 0.375rem; font-size: 0.8125rem; font-weight: 700; text-transform: uppercase; color: #b91c1c; }
    .alert .strong { margin-bottom: 0.375rem; }
    .ad { font-size: 1.375rem; font-weight: 900; line-height: 1.1; color: #1e293b; }
    .ad-sub { margin: 0.25rem 0 0.5rem; padding-bottom: 0.25rem; border-bottom: 1px solid #fecaca; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: #b91c1c; }
    .aside { margin-top: 0.5rem; font-style: italic; color: #475569; }

    /* The slips: cut down to the edge of the paper, and where one is gone the
       cork shows. */
    .tearoff { padding-bottom: 0; }
    .tabs { display: flex; clear: both; margin: 1rem -1.25rem 0; border-top: 1px dashed #64748b; }
    .tabs > * { flex: 1 1 0; min-width: 0; min-height: 5.5rem; }
    .tabs > * + * { border-left: 1px dashed #64748b; }
    .tabs button { display: flex; align-items: center; justify-content: center; padding: 0.5rem 0; font-size: 0.8125rem; color: #334155; cursor: pointer; }
    .tabs button span { writing-mode: vertical-rl; white-space: nowrap; }
    .tabs button:is(:hover, :focus-visible):enabled { background: #fde68a; color: #7f1d1d; }
    .tabs button:disabled { cursor: default; }
    .tabs button:focus-visible { outline: 3px solid #2f3b63; outline-offset: -3px; }
    .gone { background: #cf9e5c; }

    /* Squared paper out of his own pad. */
    .paper.own { background: linear-gradient(rgb(96 146 205 / 0.28) 1px, transparent 1px) 0 0 / 1rem 1rem, linear-gradient(90deg, rgb(96 146 205 / 0.28) 1px, transparent 1px) 0 0 / 1rem 1rem, #fdfdf8; }
    .own .hand { color: #1e3a8a; }

    .names { margin: 0.5rem 0 0; padding: 0; list-style: none; }
    .names li { padding: 0.125rem 0.25rem; border-bottom: 1px solid #94a3b8; }
    .mine { color: #1d4ed8; }
    .mine.empty { min-height: 1.75rem; }
    .ask { margin: 0.625rem 0 0.375rem; color: #475569; }
    .choices { display: grid; gap: 0.5rem; }
    .choice { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.25rem 0.75rem; min-width: 0; padding: 0.5rem 0.625rem; background: #2f3b63; color: #f3ead2; font-size: 0.875rem; font-weight: 700; line-height: 1.25; text-align: left; cursor: pointer; }
    .choice:is(:hover, :focus-visible):enabled { background: #3d4d80; }
    .choice:focus-visible { outline: 3px solid #b45309; outline-offset: 2px; }
    .choice:disabled { background: #64748b; cursor: default; }

    .scrawl { margin-top: 0.625rem; rotate: -2.5deg; font-size: 1.0625rem; color: #b91c1c; }
    .told { margin: 0.75rem 0.5rem 0; padding: 0.5rem 0.625rem; background: #2f3b63; color: #e2e8f0; font-size: 0.8125rem; line-height: 1.45; }

    .taped { --paper: #ffffff; width: calc(100% - 1.25rem); margin: -0.375rem 0 0 1.25rem; padding: 0.875rem 1rem 0.75rem; rotate: 0.75deg; z-index: 1; }
    .taped.other { --paper: #fff4d9; margin: 0.375rem 1.25rem 0 0; rotate: -1deg; }
    .taped .hand { font-size: 1rem; }
    .taped .sign { margin-top: 0.25rem; font-size: 0.875rem; }
    .told + .taped { margin-top: 0.75rem; }
    .strip { position: absolute; top: -0.5rem; left: 2.25rem; width: 3.5rem; height: 1rem; rotate: -2deg; background: rgb(176 200 226 / 0.9); }

    .pin { position: absolute; left: 50%; top: -0.5rem; width: 1rem; height: 1rem; translate: -50% 0; z-index: 1; background: var(--pin); }
    :global(.wall-px) .pin { box-shadow: 0 0 0 3px var(--ink), inset -4px -4px 0 0 color-mix(in srgb, var(--pin) 60%, #000), inset 3px 3px 0 0 color-mix(in srgb, var(--pin) 50%, #fff); }
    :global(.wall-classic) .pin { border-radius: 50%; background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--pin) 30%, #fff), var(--pin) 45%, color-mix(in srgb, var(--pin) 55%, #000)); box-shadow: 1px 3px 4px rgb(30 16 6 / 0.55); }

    .flag { position: absolute; left: -0.375rem; top: -0.5rem; z-index: 1; padding: 0.125rem 0.4375rem; background: #1a5262; color: #fff; font-size: 0.6875rem; font-weight: 700; line-height: 1.3; }

    .taped .flag { left: auto; right: -0.375rem; }

    :global(.wall-px) :is(.plain, .ad, .warn, .dept, .flag, .choice, .told) { font-family: var(--px-font); letter-spacing: 0; }

    /* A new note still swings on its pin. */
    @media (prefers-reduced-motion: no-preference) {
        .sway { transform-origin: 50% 0; animation: sway 1.6s ease-out 0.35s 1 both; }
    }
    @keyframes sway {
        0% { transform: rotate(0); } 15% { transform: rotate(2.6deg); } 35% { transform: rotate(-1.9deg); }
        55% { transform: rotate(1.2deg); } 75% { transform: rotate(-0.6deg); } 100% { transform: rotate(0); }
    }
</style>
