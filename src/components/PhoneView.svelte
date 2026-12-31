<!--
  The phone.

  Covers the standby screen with its clock and notification as well as the chat
  app. The engine only appends to state.phone.messages and sets the current
  options; everything else follows from that. What a message can be stands in
  engine/chat.js.

  The container #smartphone keeps its own classes, because engine.updatePhone-
  Visibility() hides the whole phone when the "auto-hide" setting is on.
-->
<script>
    import { state, formatClock } from '../engine/engine_state.svelte.js';
    import { engine } from '../engine.js';

    import { t, tf, tree } from '../i18n/i18n.svelte.js';
    import { renderRecipe } from '../engine/recipe.js';
    import { sentForm } from '../engine/chat.js';
    import ResultPills from './ResultPills.svelte';
    import LockScreen from './LockScreen.svelte';
    const phone = $derived(state.phone);

    /*
     * A bubble carries a RECIPE, not a sentence - see engine/recipe.js. These
     * three resolve it on every paint, which is what makes an open chat follow
     * a language switch instead of standing there in the language it was
     * spoken in. The initial is derived from the resolved name rather than
     * stored, so it follows too.
     *
     * A recipe that will not resolve renders empty rather than throwing: a
     * chat with a blank bubble is odd, a chat that crashes is worse.
     */
    const text    = (msg) => renderRecipe(msg?.text) ?? '';
    const sender  = (msg) => renderRecipe(msg?.sender) ?? '';
    const title   = $derived(renderRecipe(phone.title) ?? '');
    const initial = (name) => (name.replace(/^\P{L}+/u, '').charAt(0) || '?').toUpperCase();

    // Everybody in a group has a colour, by the order they turn up in.
    // Whole class names: Tailwind cannot see a composed one.
    const VOICES = ['text-emerald-300', 'text-amber-300', 'text-sky-300', 'text-pink-300', 'text-violet-300', 'text-lime-300'];
    const people = $derived([...new Map((phone.messages ?? []).filter(m => m.side === 'in' && m.sender)
        .map(m => [sender(m), { name: sender(m), img: m.img }])).values()]);
    const colour = (msg) => VOICES[Math.max(0, people.findIndex(p => p.name === sender(msg))) % VOICES.length];

    // Bubbles of one person stand close together: only the first carries the
    // name, and only a group shows the faces, a chat of two has it at its head.
    const rows = $derived((phone.messages ?? []).map((msg, i, all) => ({
        msg,
        first: all[i - 1]?.side !== msg.side || (msg.side === 'in' && sender(all[i - 1]) !== sender(msg)),
        read: msg.side === 'out' && !all.slice(i + 1).some(m => m.side === 'out')
    })));
    const heads = $derived(people.length ? people.slice(0, 3)
        : [{ name: title, img: (phone.messages ?? []).find(m => m.img)?.img ?? null }]);

    /** A choice of a vote, against the one with the most. */
    const share = (bar, all) => Math.round(100 * bar.votes / Math.max(1, ...all.map(b => b.votes)));

    /** The bars of a voice message: always the same for the same length. */
    const bars = (length) => Array.from({ length: 18 }, (_, i) => 3 + (length.charCodeAt(i % length.length) * (i + 3) * 7) % 13);

    const clock = $derived(formatClock(state.time));

    const hotkey = (index) => {
        if (!state.showHotkeys) return '';
        const key = [state.keyBinds.opt1, state.keyBinds.opt2, state.keyBinds.opt3, '4', '5', '6'][index] ?? '';
        return key.replace(/^Arrow/, '').toUpperCase();
    };

    const itemName = (id) => tree().items[id]?.name ?? id;

    /** Why an option cannot be taken: the item it needs is not there, or Egon
     *  is taking stock and none counts (as in EventView.lockReason). */
    function missingItem(opt) {
        if ((opt.req || opt.rem) && engine.itemsShut()) return renderRecipe(engine.itemsShutReason());
        for (const field of ['req', 'rem']) {
            const id = opt[field];
            if (id && !state.inventory.find(i => i.id === id)) return tf('phone.missing', { item: itemName(id) });
        }
        return null;
    }

    /** The item this option spends. Only rem consumes; req just has to be there. */
    const consumes = (opt) => (opt.rem ? itemName(opt.rem) : null);

    const options = $derived(
        // `at` is its place in the tree: not every reply is offered every time
        (phone.options ?? []).map((opt, index) => ({
            opt, index: opt.at ?? index,
            missing: missingItem(opt),
            consumes: missingItem(opt) ? null : consumes(opt),
            key: hotkey(index)
        }))
    );

    // The typing bubble is a message like any other, so the header status is
    // derived from the list rather than kept as a second flag.
    const isTyping = $derived((phone.messages ?? []).some(m => m.side === 'typing'));

    // Scrolls to the newest message.
    //
    // An attachment rather than bind:this plus $effect, because the $state rune
    // is not available in this file: Svelte reads `$name` as a store
    // subscription, and `state` is imported here, so `$state(...)` would compile
    // to a store access instead of a rune. Every component in this project
    // imports `state`, so the same applies to all of them.
    //
    // Reading messages.length is what makes the attachment re-run. The timeout
    // lets the browser lay out the new bubble first — without it scrollHeight is
    // still the previous value.
    const autoScroll = (node) => {
        phone.messages.length;
        const id = setTimeout(() => {
            node.scrollTo({ top: node.scrollHeight, behavior: 'smooth' });
            engine.followPhone(node.lastElementChild);
        }, 100);
        return () => clearTimeout(id);
    };

    const continueKey = $derived(state.showHotkeys ? (state.keyBinds.confirm ?? '').replace(/^Arrow/, '').trim().toUpperCase() : '');
</script>

<div class="phone-notch shrink-0"><div class="w-12 h-1 bg-slate-600 rounded-full"></div></div>

{#if phone.open}
    <div class="flex-1 bg-slate-800 flex flex-col h-full overflow-hidden">
        <div class="phone-head bg-indigo-600 px-2.5 py-2 text-white flex items-center gap-2.5 shrink-0">
            <div class="flex -space-x-2.5 shrink-0">
                {#each heads as h (h.name)}
                    <div class="phone-face w-8 h-8 rounded-full bg-slate-600 border-2 border-indigo-600 flex items-center justify-center text-xs font-bold text-slate-200 overflow-hidden">
                        <!-- alt stays empty: the name stands beside it -->
                        {#if h.img}<img src={h.img} alt="" class="w-full h-full object-cover" />{:else}{initial(h.name)}{/if}
                    </div>
                {/each}
            </div>
            <div class="min-w-0 flex-1 leading-tight">
                <div class="phone-title text-sm font-bold truncate">{title}</div>
                <div class="text-[0.6875rem] text-indigo-100 {isTyping ? 'animate-pulse' : ''}">{isTyping ? t('phone.typing') : phone.appName}</div>
            </div>
        </div>

        <div {@attach autoScroll} class="phone-chat flex-1 px-2 py-3 overflow-y-auto flex flex-col min-h-0" role="log">
            {#each rows as { msg, first, read } (msg.id)}
                {#if msg.side === 'in'}
                    <div class="w-full flex justify-start {first ? 'mt-3' : 'mt-1'} chat-in-left">
                        <div class="flex gap-2 min-w-0 max-w-[88%]">
                            {#if people.length > 1}
                                <div class="w-7 shrink-0">
                                    {#if first}
                                        <div class="phone-face w-7 h-7 rounded-full bg-slate-600 flex items-center justify-center text-xs font-bold text-slate-200 overflow-hidden">
                                            {#if msg.img}<img src={msg.img} alt="" class="w-full h-full object-cover" />{:else}{initial(sender(msg))}{/if}
                                        </div>
                                    {/if}
                                </div>
                            {/if}
                            <div class="flex flex-col items-start min-w-0">
                                {#if first && msg.sender}<span class="text-xs font-bold ml-1 mb-1 {colour(msg)}">{sender(msg)}</span>{/if}
                                <div class="phone-in bg-slate-700 text-slate-100 px-3 py-2 rounded-2xl {first ? 'rounded-tl-none' : ''} shadow-md text-sm leading-relaxed wrap-break-word min-w-0 max-w-full">
                                    {#if msg.kind === 'pic'}
                                        <div class="phone-photo bg-slate-500 rounded-lg flex items-center justify-center h-28 w-44 max-w-full mb-1.5">
                                            {#if msg.pic[0] === '@'}<img src="assets/img/chars/{msg.pic.slice(1)}.webp" alt="" class="w-28 h-28 object-cover select-none" />
                                            {:else}<img src="assets/img/motifs/{msg.pic}.svg" alt="" class="w-20 h-20 select-none" />{/if}
                                        </div>
                                        <span class="block text-[0.8125rem] leading-snug text-slate-300 max-w-44">{text(msg)}</span>
                                    {:else if msg.kind === 'poll'}
                                        <span class="block font-bold mb-1.5">{text(msg)}</span>
                                        {#each msg.bars as b, i (i)}
                                            <span class="flex justify-between gap-4 text-[0.8125rem] leading-snug"><span class="min-w-0 wrap-break-word">{renderRecipe(b.choice)}</span><span class="tabular-nums text-slate-300 shrink-0">{b.votes}</span></span>
                                            <span class="phone-poll block h-1.5 w-44 max-w-full bg-slate-900/60 rounded-full overflow-hidden mt-0.5 mb-2 last:mb-0.5" aria-hidden="true"><span class="block h-full bg-emerald-400" style:width="{share(b, msg.bars)}%"></span></span>
                                        {/each}
                                    {:else if msg.kind === 'voice'}
                                        <span class="flex items-center gap-2.5 py-0.5">
                                            <span aria-hidden="true" class="text-emerald-300">▶</span>
                                            <span aria-hidden="true" class="flex items-center gap-[2px] h-4">
                                                {#each bars(text(msg)) as h, i (i)}<span class="w-[3px] bg-slate-400" style:height="{h}px"></span>{/each}
                                            </span>
                                            <span class="sr-only">{t('phone.voice')}</span>
                                            <span class="text-xs text-slate-300 tabular-nums">{text(msg)}</span>
                                        </span>
                                    {:else if msg.kind === 'file'}
                                        <span class="flex items-center gap-2 min-w-0"><span aria-hidden="true">📄</span><span class="underline underline-offset-2 wrap-anywhere min-w-0">{text(msg)}</span></span>
                                    {:else}
                                        {text(msg)}
                                    {/if}
                                </div>
                                {#if msg.re}<span class="phone-re relative z-10 -mt-1.5 ml-2 bg-slate-900 border border-slate-600 rounded-full px-2 py-0.5 text-xs text-slate-200">{renderRecipe(msg.re)}</span>{/if}
                            </div>
                        </div>
                    </div>
                {:else if msg.side === 'typing'}
                    <!-- Three bouncing dots while the other side "types". -->
                    <div class="w-full flex justify-start mt-2 chat-in-left" aria-hidden="true">
                        <div class="phone-in bg-slate-700 px-3 rounded-2xl rounded-tl-none flex items-center justify-center gap-1 h-8 w-14 {people.length > 1 ? 'ml-9' : ''}">
                            <div class="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                            <div class="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
                            <div class="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                        </div>
                    </div>
                {:else if msg.side === 'sys'}
                    <div class="phone-sys self-center mt-3 bg-slate-900/70 text-slate-300 px-3 py-1 rounded-full text-xs text-center max-w-[92%] fade-in">{text(msg)}</div>
                {:else if msg.side === 'told'}
                    <p class="phone-told self-center mt-3 px-3 text-[0.8125rem] leading-relaxed italic text-slate-300 text-center fade-in">{text(msg)}</p>
                {:else if msg.side === 'end'}
                    <div class="phone-end mt-4 bg-slate-900/80 border border-slate-600 rounded-lg px-3.5 py-3 fade-in">
                        <p class="text-sm leading-relaxed text-slate-100 wrap-break-word">{text(msg)}</p>
                        {#if msg.moves?.length}<div class="flex flex-wrap gap-1.5 mt-2.5"><ResultPills moves={msg.moves} /></div>{/if}
                    </div>
                {:else if msg.side === 'error'}
                    <div class="text-center text-xs text-red-400 my-2">{text(msg)}</div>
                {:else}
                    {const sent = $derived(sentForm(text(msg)))}
                    {#if sent.deed}<div class="phone-deed self-end mt-3 mr-1 text-xs italic text-slate-300 text-right max-w-[85%]">{sent.deed}</div>{/if}
                    {#if sent.text}
                        <div class="w-full flex justify-end {first && !sent.deed ? 'mt-3' : 'mt-1'} chat-in-right">
                            <div class="max-w-[85%] min-w-0 flex flex-col items-end">
                                <div class="phone-out bg-blue-600 text-white px-3 py-2 rounded-2xl rounded-br-none shadow-md text-sm leading-relaxed wrap-break-word max-w-full">{sent.text}</div>
                                {#if read}<span class="text-[0.6875rem] text-slate-400 mr-1 mt-1">{t('phone.read')}</span>{/if}
                            </div>
                        </div>
                    {/if}
                {/if}
            {/each}
        </div>

        <!-- Keeps the id: the keyboard shortcuts in engine.js find the replies
             through it, and they also check its offsetParent to see whether
             the phone is on screen at all. A reply carries data-option; going
             on and not waiting are the confirm key's. -->
        <div id="app-actions" class="p-2 bg-slate-900 border-t border-slate-700 flex flex-col gap-2 shrink-0">
            {#if phone.outcome}
                <button data-continue class="phone-on w-full bg-slate-800 hover:bg-blue-600 text-slate-100 border border-slate-500 hover:border-blue-500 rounded-lg px-3 py-2.5 text-sm font-bold transition-colors flex justify-center items-center gap-2"
                        onclick={() => engine.leaveChat()}>
                    {t('terminal.btn.continue')}{#if continueKey}<kbd class="key-hint shrink-0">{continueKey}</kbd>{/if}
                </button>
            {:else if phone.coming}
                <button data-hurry class="phone-hurry self-center text-xs text-slate-300 hover:text-white px-3 py-1.5 transition-colors"
                        onclick={() => engine.hurryPhone()}>{t('phone.hurry')}</button>
            {/if}
            {#each options as o (o.index)}
                <button data-option class="w-full bg-slate-800 hover:bg-blue-600 text-blue-300 hover:text-white border border-slate-600 hover:border-blue-500 rounded-lg px-3 py-1.5 text-[0.8125rem] text-left transition-colors flex justify-between items-center group
                               {o.missing ? 'opacity-50 cursor-not-allowed' : ''}"
                        disabled={!!o.missing}
                        onclick={() => engine.handlePhoneChoice(o.opt.t, o.opt.next, o.opt.rem, o.index)}>
                    <div class="flex items-center gap-2 flex-1 min-w-0 mr-2">
                        {#if o.missing}
                            <img src="assets/img/ui/ui_locked.webp" alt={t('common.locked')}
                                 width="16" height="16" class="w-5 h-5 shrink-0 select-none"
                                 onerror={(e) => e.currentTarget.outerHTML = '🔒'}>
                        {:else}
                            <span class="opacity-50 group-hover:opacity-100 shrink-0">➤</span>
                        {/if}
                        <span class="wrap-break-word min-w-0 leading-tight py-1">{o.opt.t}</span>
                    </div>
                    <div class="shrink-0 flex items-center h-full gap-2">
                        {#if o.missing}
                            <span class="text-[0.625rem]">{o.missing}</span>
                        {:else}
                            {#if o.consumes}
                                <span class="text-[0.625rem] font-normal text-amber-500/90 bg-amber-950/30 border border-amber-800/50 px-1.5 py-0.5 rounded-sm whitespace-nowrap">−{o.consumes}</span>
                            {/if}
                        {/if}
                        {#if !o.missing && o.key}
                            <kbd class="key-hint shrink-0">{o.key}</kbd>
                        {/if}
                    </div>
                </button>
            {/each}
        </div>
    </div>
{:else}
    <div class="flex-1 flex flex-col justify-center items-center bg-slate-900 text-white">
        <div class="text-5xl font-thin mb-2">{clock}</div>

        {#if phone.notification}
            <!-- The id is a hook for the global confirm key in engine.js.
                 A real button so the notification is reachable by keyboard;
                 the inner elements are spans because a button may only
                 contain phrasing content. -->
            <button type="button" id="phone-notification"
                 class="mt-6 bg-slate-800 p-3 rounded-xl w-3/4 flex items-center gap-3 border border-red-500 cursor-pointer animate-pulse text-left"
                 onclick={() => engine.openPhone()}>
                <img src="assets/img/ui/ui_message.webp" alt=""
                     width="28" height="28" class="w-7 h-7 shrink-0 select-none"
                     onerror={(e) => e.currentTarget.outerHTML = '📩'}>
                <span class="block">
                    <span class="block text-[0.625rem] font-bold">{t('phone.newMessage')}</span>
                    <span class="block text-[0.625rem]">{t('phone.readNow')}</span>
                </span>
            </button>
        {/if}
        <LockScreen />
    </div>
{/if}
