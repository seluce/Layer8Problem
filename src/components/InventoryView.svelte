<!--
  The backpack, open (8.1): its compartments hold what he carries, the net in
  front what he keeps for good, and whatever is picked lies on the sheet
  beside it, like a find beside the archive's rack (ItemSheet.svelte).

  Up to 8.0 this was a grid of small slots. What a thing does stood in a box
  over the slot that only a hovering mouse found, a phone had to tap twice, and
  throwing away was a mode of the whole window. The sheet says all of it and
  carries both buttons.

  The backpack holds ten, tools go in past that, and nothing stacks: two rows
  of five up to ten, then more rows and narrower ones. Trophies have no empty
  places - one would say that something is missing.
-->
<script>
    import { tick, untrack } from 'svelte';
    // Renamed so the $state rune stays usable in this file - see the pitfall
    // noted in STRUCTURE.md.
    import { state as game } from '../engine/engine_state.svelte.js';
    import { engine } from '../engine.js';
    import { t, tf, tree } from '../i18n/i18n.svelte.js';
    import { label } from './archive/names.js';
    import { leafTo } from './leafing.js';
    import Backpack from './inventory/Backpack.svelte';
    import ItemSheet from './ItemSheet.svelte';
    import Sheet from './Sheet.svelte';

    const ROOM = 10;

    // Two doughnuts are two things: the second one's key says so.
    const carried = $derived.by(() => {
        const seen = {};
        return game.inventory.flatMap(({ id }) => {
            const item = tree().items[id], n = seen[id] = (seen[id] ?? 0) + 1;
            return item ? { id, item, key: n > 1 ? `${id}.${n}` : id } : [];
        });
    });
    const gear = $derived(carried.filter(e => !e.item.quest)), trophies = $derived(carried.filter(e => e.item.quest));
    const order = $derived([...gear, ...trophies]);
    const columns = $derived(gear.length > 18 ? 7 : gear.length > 15 ? 6 : 5);
    const rows = $derived(Math.max(2, Math.ceil(gear.length / columns)));

    // What he picked, and where it stood: used up or thrown away, whatever
    // moved up into its place is next.
    let picked = $state(null), at = $state(0), lifted = $state(false), bag = $state(null);
    const chosen = $derived(order.find(e => e.key === picked) ?? order[Math.min(at, order.length - 1)] ?? null);
    const kick = $derived(!chosen ? t('inv.equipment') : chosen.item.quest ? t('inv.trophies')
        : tf('inv.nth', { no: gear.indexOf(chosen) + 1, all: gear.length }));

    // The quick slots open it at the thing that was pressed.
    $effect(() => engine.on('openInventory', (id) => untrack(() => {
        picked = id ?? null;
        at = 0;
        lifted = !!id;
    })));

    function pick(key, focus = false) {
        picked = key;
        at = order.findIndex(e => e.key === key);
        engine.playAudio('ui');
        if (focus) bag?.querySelector(`[data-slot="${key}"]`)?.focus();
        else lifted = true;
    }
    function onkeydown(event) {
        if (!event.key.startsWith('Arrow') || !chosen) return;
        event.preventDefault();
        event.stopPropagation();
        const next = leafTo(event.key, bag, order.map(e => e.key), chosen.key);
        if (next) pick(next, true);
    }
    // The button that did it is gone with the thing, so the keyboard goes to
    // what is picked now. A phone gets its backpack back.
    async function done() {
        lifted = false;
        await tick();
        bag?.querySelector('[aria-pressed="true"]')?.focus();
    }
    // On a phone the sheet lies over the backpack and closes on its own.
    function shut() {
        if (lifted && engine.phoneLayout()) lifted = false;
        else engine.closeInventory();
    }

    // i18n-uses: inv.mark.ready, inv.mark.works
    function markOf({ id, item }) {
        if (item.passive) return { tone: 'works', text: t('inv.mark.works') };
        if (!item.use?.cooldown) return null;
        const wait = engine.itemWait(id);
        return wait > 0 ? { tone: 'wait', text: tf('inv.mark.wait', { wait }) } : { tone: 'ready', text: t('inv.mark.ready') };
    }
    let broken = $state({});
</script>

{#snippet thing(e)}
    {const mark = $derived(markOf(e))}
    <button type="button" class={['thing', { picked: chosen === e }]} data-slot={e.key} tabindex={chosen === e ? 0 : -1} aria-pressed={chosen === e} onclick={() => pick(e.key)}>
        {#if mark}<span class={['mark', mark.tone]}>{mark.text}</span>{/if}
        <span class="print">{#if e.item.img && !broken[e.id]}<img src={e.item.img} alt="" decoding="async" onerror={() => (broken = { ...broken, [e.id]: true })}>{:else}{e.item.icon}{/if}</span>
        <span class={['tag', { long: e.item.name.length > 15 }]}>{label(e.item.name)}</span>
    </button>
{/snippet}

{#if game.inventoryOpen}
    <div class={['backpack', game.stageLive ? 'bag-px' : 'bag-classic']}>
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div class="left" bind:this={bag} {onkeydown}>
            <div class="bag" style="--columns: {columns}; --rows: {rows}">
                <Backpack px={game.stageLive} {columns} {rows} />
                <div class="lid">
                    <h2 class="plate">{t('inv.title')}</h2>
                    <p class={['count', { full: gear.length >= ROOM }]}>{tf('inv.count', { have: gear.length, max: ROOM })}</p>
                    <button type="button" class="out" data-action="closeInventory" aria-label={t('common.close')} title={t('common.close')}>✕</button>
                </div>
                <div class={['opening', { third: rows === 3, crowded: rows > 3 }]} role="group" aria-label={t('inv.equipment')}>
                    {#each gear as e (e.key)}{@render thing(e)}{/each}
                    {#each { length: Math.max(0, ROOM - gear.length) } as _, i (i)}<i class="free" aria-hidden="true"></i>{/each}
                </div>
                {#if trophies.length}
                    <div class={['net', { many: trophies.length > 6 }]} role="group" aria-label={t('inv.trophies')} style="--n: {Math.max(6, trophies.length)}">
                        {#each trophies as e (e.key)}{@render thing(e)}{/each}
                    </div>
                {/if}
            </div>
        </div>
        <div class={['side', { lifted }]}>
            {#if chosen}
                <ItemSheet id={chosen.id} item={chosen.item} {kick} onclose={shut} ondone={done} />
            {:else}
                <Sheet onclose={shut}>
                    <header><p class="kick">{kick}</p><h3>{t('inv.empty')}</h3></header>
                    <p>{t('inv.empty.text')}</p>
                    {#snippet foot()}<button type="button" class="back" onclick={shut}>{t('team.close')}</button>{/snippet}
                </Sheet>
            {/if}
        </div>
    </div>
{/if}

<style>
    .backpack { --ink: #14141f; display: grid; grid-template-columns: minmax(0, 1fr) clamp(19rem, 30vw, 26.5rem); gap: 1.5rem; width: min(88rem, 100%); height: min(50rem, 100dvh - 3rem); min-height: 0; }
    .side { min-width: 0; min-height: 0; display: flex; }
    .bag-px :is(.plate, .count, .mark) { font-family: var(--px-font); }

    /* --c is a unit of the drawing (Backpack.svelte, 960 by 800): everything
       in the bag is placed in it and shrinks along. */
    .left { min-width: 0; min-height: 0; container-type: size; display: grid; place-items: center; }
    /* Light grey cloth, and everything in it is brighter than the bag. Brown
       leather with seams and brass was the satchel of an old game. Trophies
       lie on petrol, as they do in the archive. */
    .bag {
        --cloth: #c5cddb; --cloth-lit: #eef2f8; --cloth-dim: #8d98ae; --edge: #39435a;
        --lid: #2a788a; --lid-lit: #62b4be; --strap: #3b4459; --strap-lit: #66718c; --teeth: #aab4c8; --pull: #ffb938; --pull-lit: #ffe08a;
        --lining: #56637d; --cell: #6c7b97; --cell-lit: #7d8ba7; --net: #2f8699; --mesh: #1f6272;
    }
    .bag { --c: min(100cqw / 960, 100cqh / 800); position: relative; width: calc(var(--c) * 960); height: calc(var(--c) * 800); }
    .out, .free { display: none; }

    .plate { position: absolute; z-index: 1; left: 50%; top: calc(var(--c) * 58); translate: -50% 0; padding: calc(var(--c) * 5) calc(var(--c) * 16) calc(var(--c) * 7); background: #ffd166; color: #3a2412; white-space: nowrap; font-weight: 700; font-size: max(0.75rem, calc(var(--c) * 24)); line-height: 1.1; }
    .bag-px .plate { box-shadow: 0 0 0 4px var(--ink), inset 0 4px 0 0 #ffe9a8, inset 0 -4px 0 0 #c9922e; }
    .bag-classic .plate { border-radius: 3px; font-size: max(0.75rem, calc(var(--c) * 19)); box-shadow: 0 1px 3px rgb(0 0 0 / 0.35); }
    .count { position: absolute; right: 11.5%; top: calc(var(--c) * 70); color: #f4fafb; white-space: nowrap; font-size: max(0.6875rem, calc(var(--c) * 17)); line-height: 1.2; }
    .bag-classic .count { font-size: max(0.6875rem, calc(var(--c) * 14)); }
    .count.full { padding: 0 0.375rem; margin-right: -0.375rem; background: #174b59; color: #ffd166; }

    .opening, .net { position: absolute; display: grid; }
    .opening { left: calc(var(--c) * 72); top: calc(var(--c) * 178); width: calc(var(--c) * 816); height: calc(var(--c) * 352); grid-template: repeat(var(--rows), minmax(0, 1fr)) / repeat(var(--columns), minmax(0, 1fr)); }
    .net { left: calc(var(--c) * 84); top: calc(var(--c) * 618); width: calc(var(--c) * 792); height: calc(var(--c) * 146); grid-template-columns: repeat(var(--n), minmax(0, 1fr)); }

    .thing { position: relative; min-width: 0; min-height: 0; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: calc(var(--c) * 7); padding: calc(var(--c) * 6) calc(var(--c) * 4) calc(var(--c) * 9); text-align: center; cursor: pointer; }
    .thing:focus-visible { outline: none; }
    .print { flex: 1 1 0; min-height: 0; width: 100%; display: flex; align-items: center; justify-content: center; font-size: calc(var(--c) * 60); line-height: 1; }
    .print img { max-width: 100%; height: 100%; object-fit: contain; filter: drop-shadow(0 calc(var(--c) * 6) 0 rgb(15 20 35 / 0.28)); }
    .bag-classic .print img { filter: drop-shadow(0 calc(var(--c) * 6) calc(var(--c) * 6) rgb(10 15 30 / 0.45)); }
    .thing:is(:hover, :focus-visible, .picked) .print { translate: 0 calc(var(--c) * -5); }
    .tag { flex: none; display: flex; align-items: center; justify-content: center; width: calc(100% - var(--c) * 14); min-height: max(2.15em, calc(var(--c) * 38)); padding: 0.125rem 0.1875rem; background: #efe6cf; color: #2b2430; font: 400 max(0.6875rem, calc(var(--c) * 16))/1.05 Kalam, cursive; overflow-wrap: anywhere; }
    .tag.long { font-size: max(0.6875rem, calc(var(--c) * 14)); }
    /* a third row, and every line of a label comes off a picture */
    .third .tag { min-height: 1.6em; }
    .crowded .tag { display: none; }
    .crowded .picked .print { outline: 3px solid #ffd166; outline-offset: 1px; }
    .net .tag { font-size: max(0.6875rem, calc(var(--c) * 14)); }
    .bag-px .tag { box-shadow: 0 0 0 3px var(--ink); }
    .bag-classic .tag { border-radius: 3px; box-shadow: 0 2px 5px rgb(0 0 0 / 0.45); }
    .picked .tag { background: #ffd166; color: #3a2412; }
    .bag-px .thing:is(.picked, :focus-visible) .tag { box-shadow: 0 0 0 3px var(--ink), 0 0 0 6px #ffd166; }
    .bag-classic .thing:is(.picked, :focus-visible) .tag { box-shadow: 0 0 0 3px #ffd166; }

    .mark { position: absolute; z-index: 2; right: calc(var(--c) * 6); top: calc(var(--c) * 6); padding: 0.125rem 0.4375rem 0.1875rem; color: #fff; font-weight: 700; font-size: max(0.6875rem, calc(var(--c) * 14)); line-height: 1.1; }
    .bag-px .mark { box-shadow: 0 0 0 2px var(--ink); }
    .bag-classic .mark { border-radius: 3px; font-size: 0.6875rem; }
    .ready { background: #2c7a45; }
    .wait { background: #3b4459; }
    .works { background: #4b4fa8; }

    /* Nine trophies and little room: the pictures alone, the sheet has the name. */
    @container (max-width: 780px) {
        .many .tag { display: none; }
        .many .picked .print { outline: 3px solid #ffd166; outline-offset: 1px; }
    }

    /* On a phone the bag is as long as it needs to be and scrolls. */
    @media (max-width: 1024px) {
        .backpack { display: flex; flex-direction: column; justify-content: center; height: calc(100dvh - 1.5rem); gap: 0; }
        .left { display: block; place-items: normal; container-type: normal; flex: 0 1 auto; overflow-y: auto; overscroll-behavior: contain; }
        .bag { --c: 0.045rem; width: auto; height: auto; display: flex; flex-direction: column; gap: 0.875rem; padding: 0.75rem; background: var(--cloth); border-radius: 1.5rem; }
        .bag :global(svg) { display: none; }
        .lid { display: flex; align-items: center; gap: 0.5rem; margin: -0.75rem -0.75rem 0; padding: 0.5rem 0.75rem; background: var(--lid); border-radius: 1.5rem 1.5rem 0 0; }
        .plate, .count { position: static; translate: none; font-size: 0.875rem; }
        .plate { padding: 0.3125rem 0.75rem 0.4375rem; }
        .count { margin-left: auto; min-width: 0; white-space: normal; text-align: right; font-size: 0.75rem; }
        .out { flex: none; display: flex; align-items: center; justify-content: center; width: 2.25rem; height: 2.25rem; color: #f4fafb; font-size: 1.125rem; }
        .opening, .net { position: static; width: auto; height: auto; grid-template: none; grid-template-columns: repeat(auto-fill, minmax(5rem, 1fr)); grid-auto-rows: 6.75rem; border-radius: 0.75rem; }
        .opening { padding: 0.25rem; background: var(--lining); border: 0.75rem solid var(--strap); outline: 3px dotted var(--teeth); outline-offset: -0.4375rem; }
        .opening > * { margin: 0.1875rem; background: var(--cell); border-radius: 0.5rem; }
        .net { padding: 0.375rem; background: radial-gradient(var(--mesh) 1.5px, transparent 2px) 0 0 / 10px 10px var(--net); border-top: 0.75rem solid var(--pull); }
        .free { display: block; }
        .thing { padding-inline: 0.125rem; }
        .tag { width: 100%; padding-inline: 0; }
        .print { max-height: 4rem; }
        :is(.many, .crowded) .tag { display: flex; }
        .crowded .picked .print { outline: none; }
        .side { display: none; }
        .side.lifted { display: flex; position: absolute; inset: auto 0 0; z-index: 5; max-height: min(34rem, 82dvh); animation: lift 180ms ease-out; }
    }
    @keyframes lift { from { translate: 0 100%; } }
    @media (prefers-reduced-motion: reduce) { .side.lifted { animation: none; } }
</style>
