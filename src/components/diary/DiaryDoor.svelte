<!--
  The way to the diary from the start screen: between Archive and Options, once
  there is a page in it. The mount target is a `contents` box in their grid, and
  the classes are theirs.
-->
<script>
    import { state } from '../../engine/engine_state.svelte.js';
    import { engine } from '../../engine.js';
    import { newsAt } from '../../engine/diary_notes.js';
    import { t } from '../../i18n/i18n.svelte.js';
</script>

{#if state.archive.diary?.length}
    <button type="button" onclick={() => engine.openDiary('contents')}
            class="group bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-rose-400 text-slate-300 hover:text-white py-3 rounded-xl font-bold uppercase transition-all text-[0.6875rem] tracking-widest flex items-center justify-center gap-2 shadow-xs">
        <img src="assets/img/ui/ui_diary.webp" alt="" width="22" height="22" class="w-[22px] h-[22px] select-none"> <span>{t('intro.diary')}</span>{#if newsAt(state.archive.diary)}<i class="w-2 h-2 shrink-0 bg-yellow-300" title={t('diary.news')}></i><span class="sr-only">{t('diary.news')}</span>{/if}
    </button>
{/if}
