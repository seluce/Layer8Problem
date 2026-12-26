<!--
  The floating box above an item slot: name, flavour text and the line about
  what happens on use.

  Purely presentational. Who pins it and where it may sit is decided by the
  view (InventoryFull). The archive had it too up to 8.0; since then a find
  lies on a sheet there (archive/ArchiveSheet.svelte).

  The box relies on a `group` class and `relative` positioning on its parent
  slot: visibility comes from group-hover plus the pinned flag the view
  passes in.
-->
<script>
    import { t } from '../i18n/i18n.svelte.js';

    let {
        item = null,
        pinned = false,
        pos
    } = $props();
</script>

<div class="absolute bottom-[110%] {pos.box} mb-2 w-56 p-3 bg-slate-950 border border-slate-600 rounded-lg shadow-xl {pinned ? 'opacity-100' : 'opacity-0'} group-hover:opacity-100 focus-within:opacity-100 transition-opacity pointer-events-none z-50 text-left">
    <div class="font-bold text-amber-400 text-sm border-b border-slate-700 pb-1 mb-1">{item.name}</div>
    <div class="text-[0.625rem] text-slate-300 italic leading-snug">{item.flavor ?? t('item.noInfo')}</div>
    <!-- Whether an item survives being used was written down nowhere -
         you found out once it was gone. -->
    <div class="text-[0.625rem] font-mono uppercase tracking-wider mt-1.5 pt-1.5 border-t border-slate-800
                {item.quest ? 'text-amber-500' : item.passive ? 'text-indigo-300' : item.keep ? 'text-sky-400' : 'text-slate-400'}">
        {#if item.quest}{t('item.kind.trophy')}
        {:else if item.passive}{t('item.kind.passive')}
        {:else if item.keep}{t('item.kind.reusable')}
        {:else}{t('item.kind.consumed')}{/if}
    </div>
    <div class="absolute top-full {pos.arrow} border-4 border-transparent border-t-slate-600"></div>
</div>
