<!--
  An event screen: header, text, optional portrait, option buttons.

  Covers every event type — ordinary actions, reputation encounters, boss
  fights, the party and chain nodes. They only differ in styling and in whether
  the boss timer bar is shown.

  The options are real buttons with real handlers again. Serialising them into
  an inline onclick needed hand-written escaping for the HTML parser and the JS
  parser at once, which is what broke the INSIDER party ending; the data-opt
  delegation was the workaround for that. Neither is needed here.
-->
<script>
    import { state } from '../engine/engine_state.svelte.js';
    import { engine } from '../engine.js';
    import ItemValues from './ItemValues.svelte';
    import ReadButton from './ReadButton.svelte';
    import FirstNote from './FirstNote.svelte';
    import StageEvent from './stage/StageEvent.svelte';
    import { faceOf, motifOf } from '../engine/motifs.js';

    import { t, tf, tree } from '../i18n/i18n.svelte.js';
    import { renderRecipe } from '../engine/recipe.js';
    import { personOf, catchOf } from '../engine/favour_view.js';
    import { GIVES } from '../engine/favours.js';
    import { EXCUSE_TYPES } from '../engine/excuses.js';
    // i18n-uses: event.type.calls, event.type.boss, event.type.rep
    // i18n-uses: event.type.sidequest, event.type.server, event.type.coffee
    // i18n-uses: event.type.party, event.type.lunch, event.type.meeting
    // i18n-uses: event.type.system, event.type.bill, event.type.favour
    const STYLES = {
        calls:     { name: 'event.type.calls',     color: 'text-blue-400',    border: 'border-blue-500',    icon: '📞', img: 'act_calls',     bg: 'bg-slate-900' },
        boss:      { name: 'event.type.boss',      color: 'text-red-500',     border: 'border-red-500',     icon: '🚨', img: 'act_boss',      bg: 'bg-slate-900' },
        rep:       { name: 'event.type.rep',       color: 'text-yellow-300',  border: 'border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.3)]', icon: '📖', img: 'act_rep', bg: 'bg-linear-to-b from-slate-900 to-slate-950' },
        sidequest: { name: 'event.type.sidequest', color: 'text-purple-400',  border: 'border-purple-500',  icon: '🎲', img: 'act_sidequest', bg: 'bg-slate-900' },
        server:    { name: 'event.type.server',    color: 'text-emerald-400', border: 'border-emerald-500', icon: '💾', img: 'act_server',    bg: 'bg-slate-900' },
        coffee:    { name: 'event.type.coffee',    color: 'text-amber-400',   border: 'border-amber-500',   icon: '☕', img: 'act_coffee',    bg: 'bg-slate-900' },
        party:     { name: 'event.type.party',     color: 'text-pink-400',    border: 'border-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.3)]',  icon: '🎉', img: 'act_party', bg: 'bg-linear-to-b from-slate-900 to-slate-950' },
        lunch:     { name: 'event.type.lunch',     color: 'text-teal-400',    border: 'border-teal-500 shadow-[0_0_10px_rgba(45,212,191,0.2)]',  icon: '🍽️', img: 'act_lunch', bg: 'bg-slate-900' },
        meeting:   { name: 'event.type.meeting',   color: 'text-sky-400',     border: 'border-sky-500 shadow-[0_0_12px_rgba(56,189,248,0.25)]',  icon: '📊', img: 'act_meeting', bg: 'bg-linear-to-b from-slate-900 to-slate-950' },
        // Scenes that lie in no pool (8.1, engine_favours.showDeskScene).
        bill:      { name: 'event.type.bill',      color: 'text-red-400',     border: 'border-red-500 shadow-[0_0_12px_rgba(239,68,68,0.2)]',     icon: '🧾', img: 'act_bill', bg: 'bg-slate-900' },
        favour:    { name: 'event.type.favour',    color: 'text-yellow-300',  border: 'border-yellow-500 shadow-[0_0_12px_rgba(234,179,8,0.2)]',  icon: '🤝', img: 'act_favour', bg: 'bg-slate-900' }
    };
    const FALLBACK = { name: 'event.type.system', color: 'text-amber-400', border: 'border-amber-500', icon: '⚡', img: 'act_system', bg: 'bg-slate-900' };

    // An option may require a cooling item; then it is locked until ready.
    const cooldownLeft = (id) => {
        const cd = tree().items[id]?.use?.cooldown ?? 0;
        return cd ? cd - (state.time - (state.itemCooldowns?.[id] ?? -100000)) : 0;
    };

    const ev    = $derived(state.terminal.event ?? {});
    const style = $derived(STYLES[ev.type] ?? FALLBACK);

    // \n in the data files means a paragraph break in the prose.
    const paragraphs = $derived((ev.text ?? '').split('\n'));

    // Who the scene is with - or, with nobody named in the data, whoever its
    // text is about (engine/motifs.js), and else the picture of what it is
    // about. The event itself carries no id; the game keeps it beside.
    const portrait = $derived.by(() => {
        const chars = tree().chars;
        if (ev.charName) return chars?.find(c => c.name === ev.charName) ?? null;
        const face = faceOf(state.currentEventId);
        return face ? chars?.find(c => c.img?.endsWith(`/${face}.webp`)) ?? null : null;
    });
    const name  = $derived(ev.charName ?? portrait?.name ?? null);
    const motif = $derived(name ? null : motifOf(state.currentEventId));

    // Meeting-local voices (v5.0): a node char without a data_chars entry
    // (the interchangeable consultants) renders as name plus initials -
    // deliberately no real portrait, they stay out of the team for good.
    const initials = $derived(
        (ev.charName ?? '')
            .split(/\s+/)
            .map(w => w.replace(/[^A-Za-zÄÖÜäöü]/g, ''))
            .filter(Boolean)
            .slice(0, 2)
            .map(w => w[0].toUpperCase())
            .join('')
    );

    // engine.lesson is where the tutorial lives since 6.1 - the old guard
    // tested the removed global `tutorial`, was therefore always false, and
    // the excuse button rendered mid-lesson: clicking it opened the excuse
    // modal over the scripted step and fleeing derailed the pointer's anchor.
    const showExcuse = $derived(
        EXCUSE_TYPES.includes(ev.type)
        && state.excusesLeft > 0
        && !engine.lesson?.isActive
    );

    // The read-aloud button shares the excuse's row. The row stands whenever
    // either of them does: a boss fight has no excuse and a scene can still
    // be read out, so the button alone keeps the divider above it.
    const canRead = $derived(engine.canReplayNarration());

    // Hotkeys 1-3 are rebindable, 4-6 are fixed (party stations).
    const hotkey = (index) => {
        if (!state.showHotkeys) return '';
        const key = [state.keyBinds.opt1, state.keyBinds.opt2, state.keyBinds.opt3, '4', '5', '6'][index] ?? '';
        return key.replace(/^Arrow/, '').toUpperCase();
    };

    const itemName = (id) => tree().items[id]?.name ?? id;

    /**
     * Why an option cannot be taken, or null when it can.
     *
     * req and rem both require the item; they differ in whether it survives.
     * For a locked option that difference is irrelevant — you do not have it
     * either way — so both say the same thing. The distinction belongs on the
     * options you CAN take, see consumes() below.
     *
     * A cooling item names itself and its wait. 'Not ready yet' alone left the
     * player guessing wherever the label does not mention the item - Markus'
     * 'Nochmal drohen' is the stress ball without saying so.
     */
    function lockReason(opt) {
        // Egon is taking stock: no item counts for now (engine_favours).
        if ((opt.req || opt.rem) && ev.type !== 'party' && engine.itemsShut()) return renderRecipe(engine.itemsShutReason());
        if (opt.req) {
            if (!state.inventory.find(i => i.id === opt.req && !i.used)) return tf('event.missing', { item: itemName(opt.req) });
            const wait = cooldownLeft(opt.req);
            if (wait > 0) return tf('event.notReady', { item: itemName(opt.req), wait });
        }
        if (opt.rem && !state.inventory.find(i => i.id === opt.rem)) {
            return tf('event.missing', { item: itemName(opt.rem) });
        }
        if (opt.checkPool) {
            const left = (tree().party ?? []).filter(e => e.loc === opt.checkPool && !state.usedIDs.has(e.id));
            if (left.length === 0) return t('event.allSeen');
        }
        return null;
    }

    /**
     * The item this option spends, if any.
     *
     * Shown on available options, because that is when it matters: whether a
     * choice costs you the cable is something to know before clicking, not
     * after the option turned out to be locked.
     */
    const consumes = (opt) => (opt.rem ? itemName(opt.rem) : null);

    const options = $derived(
        (ev.opts ?? []).map((opt, index) => {
            const why = lockReason(opt);
            // Egon owes him one: the answer is open, and he brings the thing.
            const egon = !!why && engine.egonOpens(opt, ev.type), locked = egon ? null : why;
            const item = opt.item ? tree().items[opt.item] : null;
            return {
                opt, index, locked, egon,
                // What stands under the caption: what an answer here costs or
                // brings, and who helps.
                // i18n-uses: favour.egonHas, favour.egonHasCatch
                note: egon ? tf(catchOf('egon').none ? 'favour.egonHas' : 'favour.egonHasCatch',
                                { item: itemName(opt.req || opt.rem), n: GIVES.egon.hook.a }) : opt.note ?? null,
                face: personOf(egon ? 'egon' : opt.face)?.img ?? null,
                picture: item?.img ?? null,
                gives: item,
                press: () => (egon ? engine.chooseWithEgon(opt, index) : engine.chooseOption(opt, index)),
                // A chain option pointing at another node continues the
                // conversation; one pointing at a result ends it. Asked the
                // same way the engine routes it - by looking the name up, not
                // by its prefix. A result named `truth` used to earn the "..."
                // badge and then hang up on the player.
                continues: ev.isChain && !locked && !!opt.next && !!ev.nodes?.[opt.next],
                consumes: why ? null : consumes(opt),
                key: hotkey(index)
            };
        })
    );

    const LOCKED_CLASS = 'w-full text-left p-2.5 rounded-sm border border-red-900 bg-slate-950 text-slate-400 cursor-not-allowed flex justify-between items-center';
    const OPEN_CLASS   = 'w-full text-left p-2.5 rounded-sm border border-slate-600 bg-slate-800 hover:bg-slate-700 hover:border-slate-400 hover:text-white transition-all text-slate-200 font-bold shadow-md flex justify-between items-center group';
</script>

{#if state.stageLive}
<!-- The pixel look (components/stage/) draws the same scene its own way;
     what can be pressed and why not is decided above, once for both. -->
<StageEvent {ev} {style} {paragraphs} {portrait} {name} {motif} {initials} {options} {showExcuse} {canRead} />
{:else}
<div class="event w-full max-w-2xl text-left fade-in {style.bg} border {style.border} p-4 md:p-6 rounded-xl shadow-2xl mx-auto my-auto shrink-0">

    <div class="head flex items-center gap-3 mb-4 md:mb-6 border-b border-slate-600 pb-3 md:pb-4">
        <!-- Every header type carries a drawn icon now; the emoji in the table
             above is only the fallback for a missing file. The four action
             pools share theirs with the button bar, so an action looks the
             same wherever it turns up. -->
        <!-- A phone has no room for the box beside the text, so the picture of
             what the scene is about stands here instead of its kind's. -->
        {#if motif}
            <img src={motif} alt="" width="40" height="40" class="sm:hidden w-10 h-10 shrink-0 select-none"
                 onerror={(e) => e.currentTarget.remove()}>
        {/if}
        {#if style.img}
            <img src="assets/img/actions/{style.img}.webp" alt=""
                 width="40" height="40" class="{motif ? 'hidden sm:block' : ''} w-10 h-10 shrink-0 select-none"
                 onerror={(e) => e.currentTarget.outerHTML = `<span class="text-3xl shrink-0">${style.icon}</span>`}>
        {:else}
            <span class="text-3xl shrink-0">{style.icon}</span>
        {/if}
        <div class="flex flex-col min-w-0">
            <span class="{style.color} font-black uppercase tracking-widest text-sm wrap-break-word">{t(style.name)}</span>
            <h2 class="text-xl md:text-2xl font-bold text-slate-100 wrap-break-word">{ev.title}</h2>
        </div>
        <!-- A scene that follows from an earlier decision says so - that it
             goes on, not with what. self-start puts it level with the
             category line rather than in the middle of a two-line title. -->
        {#if ev.followUp}
            <span class="ml-auto self-start shrink-0 mt-0.5 px-1.5 py-0.5 rounded-sm border border-slate-600 bg-slate-950/60
                         text-[0.625rem] font-bold uppercase tracking-widest text-slate-300">{t('event.followUp')}</span>
        {/if}
    </div>

    {#if ev.type === 'boss'}
        <div class="fuse w-full h-4 bg-red-950/50 rounded-full mb-6 border border-red-500/30 overflow-hidden relative">
            <!-- Width comes from state so the timer never has to find this element.
                 The engine ticks every 50 ms; the width transition (75 ms, a
                 shade longer to absorb timer jitter) lets the browser interpolate
                 between those steps, so the bar moves at full frame rate instead
                 of jumping a third of a percent twenty times a second. -->
            <div class="h-full transition-[width] duration-75 ease-linear shadow-red-500/50 shadow-md
                        {state.bossBarPercent < 30 ? 'bg-red-600 animate-pulse' : 'bg-linear-to-r from-red-600 to-red-500'}"
                 style="width: {state.bossBarPercent}%"></div>
        </div>
    {/if}

    <div class="scene flex gap-4 md:gap-6 items-center mb-8">
        <!-- min-w-0 is load-bearing. A flex child keeps min-width:auto, so it
             refuses to shrink below its longest unbreakable word - and
             overflow-wrap:break-word does not lower that minimum, it only
             breaks once the box is already too narrow. The coffee machine's
             'ERROR 418.666.KICK_DETECTED...' is 84 characters, which pushed
             this box to 887px inside a 275px parent on a phone. body carries
             overflow-hidden, so nothing scrolled: half the sentence was
             simply gone, at 0 errors and 0 warnings. -->
        <div class="words flex-1 min-w-0 bg-black/40 p-5 rounded-lg border-l-4 {style.border} shadow-inner">
            <p class="italic text-slate-300 text-lg leading-relaxed font-serif break-words hyphens-auto">{#each paragraphs as line, i}{#if i > 0}<br>{/if}{line}{/each}</p>
            {#if ev.cause}<p class="mt-3 text-sm text-slate-300">{ev.cause}</p>{/if}
        </div>

        {#if portrait}
            <div class="look hidden sm:flex shrink-0 w-28 h-28 md:w-32 md:h-32 bg-slate-900 border border-slate-600 rounded-xl shadow-lg overflow-hidden items-center justify-center">
                {#if portrait.img}
                    <img src={portrait.img} class="w-full h-full object-cover" alt={portrait.name}>
                {:else}
                    <div class="w-full h-full flex items-center justify-center text-5xl bg-slate-800/50">{portrait.icon}</div>
                {/if}
            </div>
        {:else if ev.charName}
            <div class="look hidden sm:flex shrink-0 w-28 h-28 md:w-32 md:h-32 bg-slate-900 border border-slate-600 rounded-xl shadow-lg flex-col items-center justify-center gap-1.5 px-1">
                <div class="initials shrink-0 w-14 h-14 rounded-full bg-slate-700 border border-slate-500 flex items-center justify-center text-xl font-black text-slate-200">{initials}</div>
                <span class="text-[0.625rem] text-slate-400 font-mono text-center leading-tight">{ev.charName}</span>
            </div>
        {:else if motif}
            <div class="look hidden sm:flex shrink-0 w-28 h-28 md:w-32 md:h-32 bg-slate-800 border border-slate-600 rounded-xl shadow-lg items-center justify-center">
                <img src={motif} alt="" class="w-20 h-20 md:w-24 md:h-24 select-none"
                     onerror={(e) => e.currentTarget.parentElement.remove()}>
            </div>
        {/if}
    </div>

    <div class="answers space-y-2.5">
        {#each options as o (o.index)}
            <!-- data-option is what the number keys look for (src/engine.js).
                 Without it they took every button in the terminal, and with two
                 options the 3 opened the excuse. -->
            <button data-option class={o.locked ? LOCKED_CLASS : OPEN_CLASS}
                    disabled={!!o.locked}
                    onclick={o.press}>
                <div class="flex items-center flex-1 mr-2 min-w-0">
                    <span class="mr-3 text-xl shrink-0">
                        {#if o.locked}
                            <img src="assets/img/ui/ui_locked.webp" alt={t('common.locked')}
                                 width="20" height="20" class="w-6 h-6 select-none opacity-70"
                                 onerror={(e) => e.currentTarget.outerHTML = '🔒'}>
                        {:else if o.opt.checkPool}
                            <!-- The party hub: each station shows its own icon instead of
                                 the arrow. checkPool already names the station (bar,
                                 buffet, …), so the path needs no second field that the
                                 two data trees would have to keep in step - the same
                                 trick ActionBar plays with action.type.
                                 The fallback is the arrow every other option carries,
                                 not an emoji: an emoji in the label is what this
                                 replaced, and a missing file should look like an
                                 ordinary option rather than like the old state. -->
                            <img src="assets/img/party/{o.opt.checkPool}.webp" alt=""
                                 width="24" height="24" class="w-6 h-6 select-none"
                                 onerror={(e) => e.currentTarget.outerHTML = `<span class="${style.color}">➤</span>`}>
                        {:else if o.picture}
                            <img src={o.picture} alt="" class="w-11 h-11 p-1 rounded-lg object-contain item-ground select-none">
                        {:else if o.face}
                            <img src={o.face} alt="" class="w-9 h-9 rounded-full object-cover bg-slate-700 border-2 border-amber-400 select-none">
                        {:else}<span class="{style.color} group-hover:text-white transition-colors">➤</span>{/if}
                    </span>
                    <span class="text-left wrap-break-word min-w-0 py-1">
                        {o.opt.t}
                        {#if o.locked}<span class="text-sm text-red-500 font-normal ml-2">({o.locked})</span>{/if}
                        {#if o.note}<span class="block text-sm font-normal {o.face ? 'text-amber-300' : 'text-slate-300'}"><ItemValues item={o.gives} small />{o.note}</span>{/if}
                    </span>
                </div>
                <div class="shrink-0 flex items-center h-full gap-2">
                    {#if o.consumes}
                        <span class="text-[0.625rem] font-normal text-amber-500/90 bg-amber-950/30 border border-amber-800/50 px-1.5 py-0.5 rounded-sm whitespace-nowrap">
                            −{o.consumes}
                        </span>
                    {/if}
                    {#if o.continues}
                        <span class="text-xs text-blue-400 bg-blue-900/20 border border-blue-900/50 px-2 py-1 rounded-sm font-mono">...</span>
                    {/if}
                    {#if o.key}
                        <kbd class="key-hint shrink-0">{o.key}</kbd>
                    {/if}
                </div>
            </button>
        {/each}

        {#if showExcuse || canRead}
            <div class="tools mt-5 w-full flex flex-wrap justify-end items-start gap-2 border-t border-slate-800 pt-4">
                <!-- Left of the button, and under it on a phone, where the row is full. -->
                {#if showExcuse}<FirstNote which="excuse" class="order-last sm:order-first" />{/if}
                {#if showExcuse}
                    <button onclick={() => engine.openExcuseModal()}
                            class="px-3 py-2 bg-slate-800/80 border border-slate-700 text-xs font-bold text-slate-300 rounded-lg hover:bg-slate-700 hover:text-white transition-all flex items-center gap-2">
                        <span>{tf('event.useExcuse', { left: state.excusesLeft })}</span>
                    </button>
                {/if}
                {#if canRead}<ReadButton />{/if}
            </div>
        {/if}
    </div>
</div>
{/if}

<style>
    /* A low window, such as a laptop's with the browser round it: in three out of
       four scenes the last answer lay under the edge. The card gives up air and
       takes the terminal's width instead; the type keeps its size. The terminal
       gives up some of its own, for the outcomes as well. */
    @media (min-width: 1024px) and (max-height: 900px) {
        .event { max-width: 62rem; padding: 0.75rem 1.125rem 0.875rem; }
        .head { margin-bottom: 0.75rem; padding-bottom: 0.5rem; }
        .head > img { width: 1.75rem; height: 1.75rem; }
        .head > div { flex-flow: row wrap; align-items: baseline; column-gap: 0.75rem; }
        .head h2 { font-size: 1.25rem; line-height: 1.3; }
        .fuse { height: 0.625rem; margin-bottom: 0.75rem; }
        .scene { gap: 1rem; margin-bottom: 0.75rem; }
        .words { padding: 0.625rem 1.125rem; }
        .words > p:first-child { line-height: 1.5; }
        .look { width: 6rem; height: 6rem; }
        .look > img:not([class*="w-full"]) { width: 4.5rem; height: 4.5rem; }
        .initials { width: 2.5rem; height: 2.5rem; }
        .answers > :not(:last-child) { margin-bottom: 0.375rem; }
        .answers > button { padding: 0.125rem 0.625rem; }
        .tools { margin-top: 0.625rem; padding-top: 0.5rem; }
        .tools > button { padding-block: 0.375rem; }
        :global(body:not(.stage-live) #terminal) { padding: 1.625rem 1rem 0.75rem; }
    }
</style>
