<!--
  "Use item", asked from the quick slots beside the log: the item's sheet from
  the backpack, alone. Rendered while there is something to ask about, which
  engine_inventory.askUseItem() decides.
-->
<script>
    import { state } from '../engine/engine_state.svelte.js';
    import { engine } from '../engine.js';
    import { t, tree } from '../i18n/i18n.svelte.js';
    import ItemSheet from './ItemSheet.svelte';

    const item = $derived(state.pendingItem ? tree().items[state.pendingItem] : null);
</script>

{#if item}
    <div><ItemSheet id={state.pendingItem} {item} kick={t('item.confirm.title')} alone onclose={() => engine.closeItemConfirm()} /></div>
{/if}

<style>
    div { display: flex; width: min(29rem, 100%); max-height: calc(100dvh - 1.5rem); }
</style>
