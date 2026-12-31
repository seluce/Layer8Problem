<!--
  The side panel's entries for the diary, a theme week's folder, the intranet
  and the noticeboard.

  The last two appear once a scene has opened their window (archive.doors, see
  engine/doors.js) and stay for the whole career. Not at the gala, where neither
  the desk nor the kitchen is, and not in the lesson. A yellow mark says that
  something new stands in one.

  The mount target is a `contents` box inside the panel's grid, so these sit
  in the grid like the entries written into index.html beside them, and the
  classes are theirs.
-->
<script>
    import { state } from '../engine/engine_state.svelte.js';
    import { t } from '../i18n/i18n.svelte.js';
    import { engine } from '../engine.js';
    import { newsAt } from '../engine/diary_notes.js';
    import { portalNews } from '../engine/portal.js';
    import { boardNews } from '../engine/board.js';

    // The diary lies there from the first page he has written (8.2).
    const diary = $derived(!state.isPartyMode && state.archive.diary?.length > 0);
    const doors = $derived(state.isPartyMode || state.tutorialStep !== null ? [] : state.archive.doors ?? []);
    const news  = $derived(doors.includes('intranet') && portalNews(state));
    const notes = $derived(doors.includes('board') && boardNews(state));
    // The folder of a theme week (8.3), while the week lasts.
    const folder = $derived(!state.isPartyMode && state.week.active && state.week.theme);
</script>

{#if diary}
    <button type="button" onclick={() => engine.openDiary()}
            class="cursor-pointer hover:bg-slate-800 rounded-sm px-1 transition-colors flex items-center gap-2 text-left">
        <span class="text-[0.625rem] text-rose-300 font-bold flex items-center gap-1 sm:gap-1.5 whitespace-nowrap overflow-hidden"><img src="assets/img/ui/ui_diary.webp" alt="" width="20" height="20" class="w-5 h-5 shrink-0 select-none"><span>{t('nav.diary')}</span>{#if newsAt(state.archive.diary)}<i class="w-1.5 h-1.5 shrink-0 bg-yellow-300" title={t('diary.news')}></i><span class="sr-only">{t('diary.news')}</span>{/if}</span>
    </button>
{/if}

{#if folder}
    <button type="button" onclick={() => engine.openFolder()}
            class="cursor-pointer hover:bg-slate-800 rounded-sm px-1 transition-colors flex items-center gap-2 text-left">
        <span class="text-[0.625rem] text-yellow-300 font-bold flex items-center gap-1 sm:gap-1.5 whitespace-nowrap overflow-hidden"><img src="assets/img/motifs/folder.svg" alt="" width="20" height="20" class="w-5 h-5 shrink-0 select-none"><span>{t('nav.folder')}</span>{#if !folder.opened}<i class="w-1.5 h-1.5 shrink-0 bg-yellow-300" title={t('folder.news')}></i><span class="sr-only">{t('folder.news')}</span>{/if}</span>
    </button>
{/if}

{#if doors.includes('intranet')}
    <button type="button" onclick={() => engine.openIntranet()}
            class="cursor-pointer hover:bg-slate-800 rounded-sm px-1 transition-colors flex items-center gap-2 text-left">
        <span class="text-[0.625rem] text-sky-400 font-bold flex items-center gap-1 sm:gap-1.5 whitespace-nowrap overflow-hidden"><img src="assets/img/ui/ui_globe.webp" alt="" width="20" height="20" class="w-5 h-5 shrink-0 select-none"><span>{t('nav.intranet')}</span>{#if news}<i class="w-1.5 h-1.5 shrink-0 bg-yellow-300" title={t('intranet.news')}></i><span class="sr-only">{t('intranet.news')}</span>{/if}</span>
    </button>
{/if}

{#if doors.includes('board')}
    <button type="button" onclick={() => engine.openBoard()}
            class="cursor-pointer hover:bg-slate-800 rounded-sm px-1 transition-colors flex items-center gap-2 text-left">
        <span class="text-[0.625rem] text-orange-300 font-bold flex items-center gap-1 sm:gap-1.5 whitespace-nowrap overflow-hidden"><img src="assets/img/ui/ui_board.webp" alt="" width="20" height="20" class="w-5 h-5 shrink-0 select-none"><span>{t('nav.board')}</span>{#if notes}<i class="w-1.5 h-1.5 shrink-0 bg-yellow-300" title={t('board.news')}></i><span class="sr-only">{t('board.news')}</span>{/if}</span>
    </button>
{/if}
