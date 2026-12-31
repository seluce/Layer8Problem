<!--
  The phone while nobody writes (8.3, engine/lockscreen.js): the clock, how long
  until closing time, how far he has walked, and up to two notices - the last
  chat of the day, and an app with nothing to say.

  At the gala and in the lesson the clock stands alone, and so it does in the
  pixel look, where the phone comes in only to announce a message.
-->
<script>
    import { state, formatClock } from '../engine/engine_state.svelte.js';
    import { tf, tree, language } from '../i18n/i18n.svelte.js';
    import { renderRecipe } from '../engine/recipe.js';
    import { noticeOf, stepsOf, untilHome } from '../engine/lockscreen.js';

    const quiet = $derived(state.stageLive || state.isPartyMode || state.tutorialStep !== null || !state.morningMoodShown);
    const today = $derived(state.week.active ? state.week.dayIndex : 0);
    const home  = $derived(quiet ? null : untilHome(state.time));
    const steps = $derived(stepsOf(state.answers, today).toLocaleString(language()));

    const cards = $derived.by(() => {
        if (quiet) return [];
        const { phone = [] } = tree().standby ?? {}, out = [];
        const chat = state.lastChat, said = chat && renderRecipe(chat.said);
        if (said) out.push({ key: 'chat', app: renderRecipe(chat.who) ?? '', text: said, at: chat.at });
        const notice = noticeOf(state.turn, state.week.active ? state.week.dayIndex : 1, state.time, phone.length);
        if (notice) out.push({ key: `app${notice.entry}`, app: phone[notice.entry].a, text: phone[notice.entry].s, at: notice.at });
        // a message that has just come needs the room
        return out.slice(0, state.phone.notification ? 1 : 2);
    });
</script>

{#if home}
    <div class="text-xs text-slate-300">{home.h ? tf('phone.home', home) : tf('phone.home.soon', home)} <span class="text-slate-400" aria-hidden="true">·</span> <span class="whitespace-nowrap">{tf('phone.steps', { n: steps })}</span></div>
{/if}
{#if cards.length}
    <ul class="w-full px-3 mt-3 flex flex-col gap-1.5">
        {#each cards as card (card.key)}
            <li class="bg-slate-800 rounded-xl px-3 py-1.5 text-left leading-snug animate-[fade-in_0.4s_ease-out]">
                <span class="flex justify-between gap-3 text-[0.6875rem] text-slate-400"><span class="min-w-0 truncate">{card.app}</span>{#if card.at}<span class="shrink-0 tabular-nums">{formatClock(card.at)}</span>{/if}</span>
                <span class="line-clamp-2 text-xs text-slate-100">{card.text}</span>
            </li>
        {/each}
    </ul>
{/if}
