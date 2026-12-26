<!--
  The colleagues and how they feel about you: a cork board (8.1).

  Up to 8.0 this was a list of cards, seven bars one under the other. The board
  says the same at a glance - green threads from whoever likes him, red ones
  from whoever does not, up to three of each - and shows who owes him one and
  who has an account open. A press on somebody opens their file on the right
  (team/TeamFile.svelte), and lays out their threads to the others: who comes
  along when they help, and who takes it badly.

  Both looks hang the same photographs in the same places; the board itself is
  painted twice (team/board.js). On a phone the file lies below it.
-->
<script>
    import { state as game } from '../engine/engine_state.svelte.js';
    import { engine } from '../engine.js';
    import { t, tree } from '../i18n/i18n.svelte.js';
    import { LEVELS } from '../engine/standing.js';
    import { idOf, NAME_OF, PEOPLE, FRIENDS, RIVAL } from '../engine/favours.js';
    import { drawBoard, spotOf, unitOf, PHOTO, PIN, TILT } from './team/board.js';
    import TeamFile from './team/TeamFile.svelte';

    // The rungs, from best to worst: which way a thread pulls, and how many.
    // i18n-uses: team.level.accomplice, team.level.allied, team.level.friendly, team.level.neutral
    // i18n-uses: team.level.sceptical, team.level.annoyed, team.level.hates
    const PULL = { accomplice: [1, 3], allied: [1, 2], friendly: [1, 1], neutral: [0, 1], sceptical: [-1, 1], annoyed: [-1, 2], hates: [-1, 3] };

    // The player by a flag from data_chars.js, never by a name: both would be
    // display text, and both get translated.
    const cast = $derived(tree().chars.map(char => {
        const id = char.player === true ? 'mueller' : idOf(char.name);
        const rep = id === 'mueller' ? 0 : (game.reputation[char.name] ?? 0);
        const level = LEVELS.find(l => rep >= l.min) ?? LEVELS[3];
        return {
            id, char, rep, level: level.key, pull: PULL[level.key],
            // What did today move? The absolute value alone does not say
            // whether you are getting it right just now.
            today: id === 'mueller' ? 0 : rep - (game.repAtStart?.[char.name] ?? rep),
            // Whether this colleague's own story has been seen through: a
            // quiet mark, never a counter. Seven of them appearing one after
            // another say what they mean by themselves, and the player is meant
            // to wonder what they add up to. The eighth thing the invitation
            // asks for is not a person (engine_core.PARTY_BADGES) and has no
            // place here on purpose.
            won: !!char.ach && (game.archive.achievements ?? []).includes(char.ach),
            owes: !!game.favours?.owed.some(e => e.who === id),
            sore: !!game.favours?.sore.some(e => e.who === id) || (game.favours?.bill?.open && game.favours.bill.who === id)
        };
    }).filter(m => m.id));
    const houseWon = $derived(cast.some(m => m.char.ach) && cast.filter(m => m.char.ach).every(m => m.won));

    // Whose file lies open: whoever was pressed, else whoever has something
    // going with him, else his own, which says how all of this works.
    let picked = $state(null);
    $effect(() => engine.on('openTeam', () => { picked = null; }));
    const chosen = $derived(cast.find(m => m.id === picked) ?? cast.find(m => m.owes) ?? cast.find(m => m.sore) ?? cast.find(m => m.id === 'mueller'));

    const threads = $derived([
        ...cast.filter(m => m.id !== 'mueller').map(m => ({ from: 'mueller', to: m.id, kind: m.pull[0] > 0 ? 'good' : m.pull[0] < 0 ? 'bad' : 'flat', n: m.pull[1] })),
        // across the whole board it hangs below his own photograph
        ...(FRIENDS[chosen?.id] ?? []).map(id => ({ from: chosen.id, to: id, kind: 'friend', ...(chosen.id === 'egon' || chosen.id === 'elster' ? { sag: 44 } : {}) })),
        ...(RIVAL[chosen?.id] ? [{ from: chosen.id, to: RIVAL[chosen.id], kind: 'rival' }] : [])
    ]);

    // Two of the notes he has pinned up himself, others every day. The place on
    // the left is narrow, so only the short ones hang there.
    const NOTES = [{ x: 0.044, y: 0.785, tilt: -3, short: true }, { x: 0.45, y: 0.876, tilt: 2, short: false }], SHORT = 11;
    const notes = $derived.by(() => {
        const all = tree().favours?.board?.notes ?? [], day = Math.abs((game.runId ?? 0) % 9973) + (game.week?.dayIndex ?? 0);
        return NOTES.flatMap(n => {
            const fit = all.filter(text => (Math.max(...text.split('\n').map(line => line.length)) <= SHORT) === n.short);
            return fit.length ? { ...n, text: fit[day % fit.length] } : [];
        });
    });

    let frame = $state(null), canvas = $state(null), size = $state({ w: 0, h: 0 }), file = $state(null);
    $effect(() => {
        if (!frame) return;
        const watch = new ResizeObserver(() => { size = { w: frame.clientWidth, h: frame.clientHeight }; });
        watch.observe(frame);
        return () => watch.disconnect();
    });
    const u = $derived(size.w ? unitOf(size.w, size.h) : 0);
    // Whole squares only: the board ends with the last one that fits.
    const cell = $derived(Math.max(2, Math.round(u)));
    const w = $derived(game.stageLive ? Math.floor(size.w / cell) * cell : size.w), h = $derived(game.stageLive ? Math.floor(size.h / cell) * cell : size.h);
    const wide = $derived(u > 0 && w / u > 200);
    $effect(() => { if (canvas && u) drawBoard(canvas, { w, h, cell, smooth: !game.stageLive, dpr: Math.min(2, devicePixelRatio || 1), threads }); });

    const place = (id) => {
        if (!u) return 'visibility: hidden';
        const [x, y] = spotOf(id, w, h);
        return `left: ${x - PHOTO / 2 * u}px; top: ${y - PIN * u}px; rotate: ${TILT[id]}deg`;
    };
    function open(id) {
        picked = id;
        engine.playAudio('ui');
        // Below the board on a phone, and out of sight there.
        if (file && file.offsetTop > size.h / 2) file.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
</script>

<div class={['team', game.stageLive ? 'team-px' : 'team-classic']}>
    <div class="board" bind:this={frame} style="--u: {u}px">
        <canvas bind:this={canvas} aria-hidden="true" style="width: {w}px; height: {h}px"></canvas>
        <h2 class="plate">{t('team.title')}</h2>
        {#if wide}
            {#each notes as note (note.x)}
                <span class="note scrap" aria-hidden="true" style="left: {note.x * w}px; top: {note.y * h}px; rotate: {note.tilt}deg">{note.text}</span>
            {/each}
        {/if}
        {#each cast as m (m.id)}
            {const me = $derived(m.id === 'mueller')}
            {const right = $derived(m.id === 'elster' || m.id === 'kevin')}
            <button type="button" style={place(m.id)} aria-pressed={chosen?.id === m.id} onclick={() => open(m.id)}
                    class={['photo', { me, good: !me && m.pull[0] > 0, foe: !me && m.pull[0] < 0, picked: chosen?.id === m.id }]}>
                <span class="print">{#if m.char.img}<img src={m.char.img} alt="" loading="eager" decoding="async">{:else}{m.char.icon}{/if}</span>
                <span class="caption">{me ? tree().favours?.board?.me ?? m.char.name : m.char.name}</span>
                {#if m.won}<img class="medal" src="assets/img/ui/ui_medal.webp" alt={t('team.wonOver')} title={t('team.wonOver')}
                                onerror={(e) => e.currentTarget.outerHTML = '<span>❖</span>'}>{/if}
                {#if !me}
                    <span class="rung">{t(`team.level.${m.level}`)}</span>
                    {#if m.today}<span class={['today', { down: m.today < 0 }]} title={t('team.todayChange')}>{m.today > 0 ? '▲' : '▼'}{game.blindStats ? '' : Math.abs(m.today)}</span>{/if}
                {/if}
                {#if m.owes}<span class={['note owed', { right }]}>{t('favour.note.owes')}</span>
                {:else if m.sore}<span class={['note bill', { right }]}>{t('favour.note.sore')}</span>{/if}
                {#if me && game.chefWarningReceived}<span class="stamp">{t('team.reprimanded')}</span>{/if}
            </button>
        {/each}
    </div>
    <div class="side" bind:this={file}>{#if chosen}<TeamFile member={chosen} {houseWon} />{/if}</div>
</div>

<style>
    /* One layout for both looks; what differs is which edge things have. */
    .team {
        --ink: #14141f; --shade: rgb(146 88 40 / 0.5);
        display: grid; grid-template-columns: minmax(0, 1fr) 26.5rem; gap: 1.5rem; width: min(88rem, 100%); height: min(50rem, 100dvh - 3rem); min-height: 0;
    }
    .board { position: relative; min-width: 0; min-height: 0; }
    canvas { display: block; }
    .team-px canvas { image-rendering: pixelated; }
    .side { min-width: 0; min-height: 0; display: flex; }

    .plate { position: absolute; left: 50%; top: calc(var(--u) * 0.75); translate: -50% 0; z-index: 1; padding: calc(var(--u) * 0.9) calc(var(--u) * 2.6) calc(var(--u) * 1.1); white-space: nowrap; font-weight: 700; line-height: 1; font-size: max(0.6875rem, calc(var(--u) * 3.5)); background: #d8b45c; color: #3a2412; }
    .team-px .plate { font-family: var(--px-font); box-shadow: 0 0 0 3px var(--ink), inset 0 3px 0 0 #f0d78c, inset 0 -3px 0 0 #a27d35; }
    .team-classic .plate { border-radius: 3px; letter-spacing: 0.04em; background: linear-gradient(#ecd18a, #b88f3f); box-shadow: 0 2px 5px rgb(0 0 0 / 0.5), inset 0 1px 0 rgb(255 255 255 / 0.5); }

    .photo { position: absolute; width: calc(var(--u) * 31); padding: calc(var(--u) * 2.25) calc(var(--u) * 2.25) 0; background: #f4efe2; color: #26222c; text-align: center; cursor: pointer; }
    .photo::before { content: ''; position: absolute; left: 50%; top: calc(var(--u) * -2.25); width: calc(var(--u) * 3.5); height: calc(var(--u) * 3.5); translate: -50% 0; z-index: 2; background: #d9d2bd; }
    .print { display: flex; align-items: center; justify-content: center; height: calc(var(--u) * 24.5); overflow: hidden; background: #8d97ad; font-size: calc(var(--u) * 14); }
    /* the photographs bring their backdrop along: whoever does not like him
       goes red over it, or only the pin would say so */
    .foe .print { position: relative; }
    .foe .print::after { content: ''; position: absolute; inset: 0; background: #d8705f; mix-blend-mode: multiply; opacity: 0.4; }
    .print img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 15%; }
    .caption { display: block; padding: calc(var(--u) * 1.6) 0 calc(var(--u) * 1.9); font: 400 calc(var(--u) * 5.1)/1 Kalam, cursive; white-space: nowrap; }
    .photo:is(:hover, :focus-visible) { z-index: 3; outline: none; }
    .photo.picked { z-index: 2; }
    /* a note hangs over the photograph beside it, not behind */
    .photo:has(.note) { z-index: 3; }

    .team-px .photo { box-shadow: 0 0 0 4px var(--ink), 6px 8px 0 4px var(--shade); }
    .team-px .photo:is(:hover, :focus-visible) { box-shadow: 0 0 0 4px #fff2c4, 0 0 0 8px var(--ink), 6px 10px 0 8px var(--shade); }
    .team-px .photo.picked { box-shadow: 0 0 0 4px var(--px-gold), 0 0 0 8px var(--ink), 6px 10px 0 8px var(--shade); }
    .team-px .photo::before { box-shadow: 0 0 0 3px var(--ink), inset -4px -4px 0 0 #9b937c; }
    .team-px .photo.good::before { background: #2f9d55; box-shadow: 0 0 0 3px var(--ink), inset -4px -4px 0 0 #1b6535, inset 3px 3px 0 0 #8fe0a4; }
    .team-px .photo.foe::before { background: #d8352f; box-shadow: 0 0 0 3px var(--ink), inset -4px -4px 0 0 #8e1d19, inset 3px 3px 0 0 #ff8a7a; }

    .team-classic .photo { border-radius: 2px; box-shadow: 0 1px 2px rgb(110 52 16 / 0.5), 4px 8px 16px rgb(124 60 20 / 0.48); transition: scale 160ms ease-out, box-shadow 160ms ease-out; }
    .team-classic .photo:is(:hover, :focus-visible) { scale: 1.04; box-shadow: 0 0 0 2px #fff2c4, 6px 12px 22px rgb(124 60 20 / 0.52); }
    .team-classic .photo.picked { box-shadow: 0 0 0 3px #ffd166, 0 0 0 5px #2f3b63, 6px 12px 22px rgb(124 60 20 / 0.52); }
    .team-classic .photo::before { border-radius: 50%; background: radial-gradient(circle at 35% 30%, #fff, #cfc7b0 45%, #8f8770); box-shadow: 1px 3px 4px rgb(30 16 6 / 0.55); }
    .team-classic .photo.good::before { background: radial-gradient(circle at 35% 30%, #b6f0c5, #2f9d55 45%, #14532d); }
    .team-classic .photo.foe::before { background: radial-gradient(circle at 35% 30%, #ffc2ba, #d8352f 45%, #7f1d1d); }

    /* The dictionary's capitals are for the narrow labels elsewhere. */
    .rung { position: absolute; left: 50%; bottom: calc(var(--u) * -5.6); translate: -50% 0; display: inline-block; padding: calc(var(--u) * 1) calc(var(--u) * 2) calc(var(--u) * 1.3); background: var(--ink); color: #c3cae0; white-space: nowrap; font-weight: 700; line-height: 1; font-size: max(0.6875rem, calc(var(--u) * 3.7)); text-transform: lowercase; }
    .rung::first-letter { text-transform: uppercase; }
    .good .rung { color: #7fe08f; }
    .foe .rung { color: #ff8a7a; }
    .team-px .rung { font-family: var(--px-font); }
    .team-classic .rung { border-radius: 3px; background: #0f172a; font-size: max(0.6875rem, calc(var(--u) * 3)); }
    .today { position: absolute; left: calc(var(--u) * 2.25); top: calc(var(--u) * 2.25); padding: calc(var(--u) * 0.6) calc(var(--u) * 1.1); background: #14532d; color: #dcfce7; font-weight: 700; line-height: 1; font-size: max(0.625rem, calc(var(--u) * 2.9)); }
    .today.down { background: #7f1d1d; color: #fee2e2; }
    .medal { position: absolute; right: calc(var(--u) * 1); bottom: calc(var(--u) * 5.6); width: calc(var(--u) * 7); height: calc(var(--u) * 7); object-fit: contain; }

    .note { position: absolute; z-index: 3; padding: calc(var(--u) * 1.9) calc(var(--u) * 2.4) calc(var(--u) * 1); font: 400 max(0.6875rem, calc(var(--u) * 4.6))/1.04 Kalam, cursive; text-align: left; white-space: pre-line; width: max-content; box-shadow: 0 0 0 3px var(--ink), 5px 6px 0 3px var(--shade); }
    .owed { right: calc(var(--u) * -11.5); top: calc(var(--u) * 9.5); rotate: 5deg; background: #f6e27a; color: #3b3320; }
    .bill { right: calc(var(--u) * -10); top: calc(var(--u) * 10.5); rotate: 4deg; background: #b92622; color: #fff; }
    .note.right { right: auto; left: calc(var(--u) * -9); rotate: -4deg; }
    .scrap { z-index: 0; background: #f4eddb; color: #4a3f36; }
    .team-classic .note { box-shadow: 2px 5px 9px rgb(124 60 20 / 0.45); }
    .stamp { position: absolute; left: 50%; top: 42%; translate: -50% -50%; rotate: -12deg; z-index: 3; padding: calc(var(--u) * 0.9) calc(var(--u) * 1.8); border: max(2px, calc(var(--u) * 0.8)) solid #b91c1c; background: rgb(244 239 226 / 0.86); color: #b91c1c; font-weight: 800; letter-spacing: 0.06em; line-height: 1; font-size: max(0.625rem, calc(var(--u) * 3.4)); }

    @media (max-width: 1024px) {
        .team { display: block; height: auto; max-height: calc(100dvh - 1.5rem); overflow-y: auto; overscroll-behavior: contain; }
        .board { aspect-ratio: 118 / 172; max-height: 46rem; width: 100%; }
        .side { margin-top: 1rem; }
    }
</style>
