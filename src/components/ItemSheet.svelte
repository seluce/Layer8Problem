<!--
  One item of the backpack on its sheet, with what can be done with it. Beside
  the backpack (InventoryView.svelte) - or alone, when the quick slots ask
  whether he really means it (ItemConfirm.svelte).

  Throwing away asks on the sheet itself: the backpack holds ten and nothing
  stacks, so across a week it is a decision, and it cannot be taken back.
-->
<script>
    import { tick } from 'svelte';
    import { engine } from '../engine.js';
    import { t, tf } from '../i18n/i18n.svelte.js';
    import { renderRecipe } from '../engine/recipe.js';
    import { label } from './archive/names.js';
    import Sheet from './Sheet.svelte';
    import ItemFacts from './ItemFacts.svelte';

    let { id, item, kick, alone = false, onclose, ondone } = $props();

    // Which item the question is about: another one picked, and it is off.
    let asked = $state(null), bin = $state(null);
    const dropping = $derived(asked === id);
    const wait = $derived(engine.itemWait(id));
    // Why it cannot be used, or what using it costs.
    const note = $derived(dropping ? t('item.discard.warn')
        : !item.use ? null
        : engine.itemsShut() ? renderRecipe(engine.itemsShutLine())
        : wait > 0 ? item.use.wait ?? null
        : item.use.warn ?? (item.keep ? null : t('item.warn.consumed')));

    function use() {
        if (alone) engine.confirmUseItem();
        else { engine.askUseItem(id, true); ondone?.(); }
    }
    function drop() { asked = null; engine.discardItem(id); ondone?.(); }
    // The question takes the button away that asked it, and the answer takes
    // the question away: the keyboard goes along, both ways.
    const hold = (el) => el.focus({ preventScroll: true });
    async function keep() { asked = null; await tick(); bin?.focus({ preventScroll: true }); }
</script>

<Sheet {onclose}>
    <header><p class="kick">{kick}</p><h3>{label(item.name)}</h3></header>
    <ItemFacts {item} />
    {#if note}<section class="warn"><p>{note}</p></section>{/if}

    {#snippet foot()}
        {#if dropping}
            <button type="button" class="back" {@attach hold} onclick={keep}>{t('inv.keep')}</button>
            <button type="button" class="go red" onclick={drop}>{t('item.confirm.discard')}</button>
        {:else}
            {#if alone}<button type="button" class="back" onclick={onclose}>{t('common.cancel')}</button>
            {:else if !item.quest}<button type="button" class="back" bind:this={bin} onclick={() => { engine.playAudio('ui'); asked = id; }}>{t('item.confirm.discard')}</button>{/if}
            {#if item.use && (wait > 0 || engine.itemsShut())}
                <button type="button" class="go off" disabled>{wait > 0 ? tf('inv.wait', { wait }) : t('item.confirm.use')}</button>
            {:else if item.use}
                <!-- the ring and the confirm key on the same button (showOverlay) -->
                <button type="button" id={alone ? 'item-confirm-use' : null} data-modal-continue={alone ? '' : null} class="go green" onclick={use}>{t('item.confirm.use')}</button>
            {:else if id === 'corp_chronicles'}
                <button type="button" class="go" onclick={() => engine.showLoreModal()}>{t('inv.read')}</button>
            {:else}
                <button type="button" class="back" onclick={onclose}>{t('common.close')}</button>
            {/if}
        {/if}
    {/snippet}
</Sheet>

<style>
    .green { background: #2c7a45; color: #fff; }
    .green:is(:hover, :focus-visible) { background: #35904f; }
    .red { background: #a03328; color: #fff; }
    .red:is(:hover, :focus-visible) { background: #b83d31; }
    .off { background: #cdc09b; color: #5f5560; cursor: default; }
    :global(.sheet-px) .green { box-shadow: 0 0 0 3px #14141f, inset 0 4px 0 0 #56a86f, inset 0 -4px 0 0 #1b5630; }
    :global(.sheet-px) .red { box-shadow: 0 0 0 3px #14141f, inset 0 4px 0 0 #cf5b4e, inset 0 -4px 0 0 #6d1d15; }
    :global(.sheet-px) .off { box-shadow: 0 0 0 3px #8d8268; }
</style>
