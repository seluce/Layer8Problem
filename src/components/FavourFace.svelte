<!--
  One face at a display: a colleague who owes him one, or who is doing
  something for him or to him right now (engine/favour_view.js). A press opens
  the card beside it (FavourTip.svelte), where a favour is redeemed.

  In the pixel look it hangs on two strings from the box it belongs to; in the
  classic one it is a round portrait with its sign, and on a phone, where all
  of them stand in one row, the name goes with it.
-->
<script>
    import { state } from '../engine/engine_state.svelte.js';
    import { engine } from '../engine.js';
    import { tf } from '../i18n/i18n.svelte.js';
    import { ICON_OF } from '../engine/favour_view.js';

    let { face, named = false } = $props();

    // Whole class names per tone, or Tailwind cannot see them.
    const CHIP = {
        owes:  'border-amber-400 bg-amber-950/60 text-amber-300 hover:bg-amber-900/70',
        waits: 'border-slate-600 bg-slate-900/70 text-slate-300 hover:bg-slate-800',
        calm:  'border-emerald-500 bg-emerald-950/60 text-emerald-300 hover:bg-emerald-900/70',
        bad:   'border-red-500 bg-red-950/60 text-red-200 hover:bg-red-900/70'
    };
    const PX = { owes: 'px-hang-owes', waits: 'px-hang-waits', calm: 'px-hang-calm', bad: 'px-hang-bad' };
    const label = $derived(face.kind ? `${face.name}: ${face.sign}` : tf('favour.face.owes', { name: face.name }));
    const open = $derived(state.favourTip === face.key);
    // It calls for him only while it can be redeemed: beside a scene, a mail
    // or a chat it hangs there quietly.
    // Lets go of the ring like the station's button, or the next Space opened
    // the card again instead of going on. The card takes it to its own button.
    const press = (e) => { e.currentTarget.blur(); engine.toggleFavourTip(face.key); };
    const rests = $derived(face.tone === 'owes' && !engine.favourReady(face.who));
</script>

{#if state.stageLive}
    <button type="button" class={['px-hang', PX[face.tone], { 'px-hang-rests': rests }]} data-favour={face.key} aria-label={label} aria-expanded={open}
            onclick={press}>
        <span class="px-hang-pic"><img src={face.img} alt=""></span>
        <span class="px-sign px-hang-sign">
            {#if !face.kind && face.tone === 'owes'}<img src={ICON_OF[face.who]} alt="">{/if}{face.sign}
        </span>
    </button>
{:else}
    <button type="button" data-favour={face.key} aria-label={label} aria-expanded={open} title={label}
            class="flex items-center gap-1.5 min-w-0 rounded-full border p-0.5 pr-2.5 font-bold leading-tight transition {CHIP[face.tone]} {rests ? 'brightness-75' : ''}
                   {named ? 'text-xs' : 'text-[0.6875rem]'}"
            onclick={press}>
        <img src={face.img} alt="" class="{named ? 'w-9 h-9' : 'w-7 h-7'} shrink-0 rounded-full object-cover bg-slate-700 {face.tone === 'waits' ? 'grayscale-50' : ''}">
        {#if named}<span class="text-left"><span class="block text-slate-100">{face.name}</span>{face.sign}</span>
        {:else}<span class="truncate">{face.sign}</span>{/if}
    </button>
{/if}
