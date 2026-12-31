<!--
  The side panel's entries for the diary, a theme week's folder, the intranet
  and the noticeboard.

  The last two appear once a scene has opened their window (archive.doors, see
  engine/doors.js) and stay for the whole career. Not at the gala, where neither
  the desk nor the kitchen is, and not in the lesson. A yellow mark says that
  something new stands in one.

  Mounted at two places of the panel, and each draws in its own look: in the
  classic one behind the five that are always there (8.3), in the pixel one among
  them, where the archive and the settings close the row. Both targets are
  `contents` boxes, so these sit in the row like the entries in index.html.
-->
<script>
    let { pixel = false } = $props();
    import { state } from '../engine/engine_state.svelte.js';
    import { t } from '../i18n/i18n.svelte.js';
    import { engine } from '../engine.js';
    import { newsAt } from '../engine/diary_notes.js';
    import { portalNews } from '../engine/portal.js';
    import { boardNews } from '../engine/board.js';
    import { topSheet } from '../engine/theme_folder.js';

    // The diary lies there from the first page he has written (8.2).
    const diary = $derived(!state.isPartyMode && state.archive.diary?.length > 0);
    const doors = $derived(state.isPartyMode || state.tutorialStep !== null ? [] : state.archive.doors ?? []);
    const news  = $derived(doors.includes('intranet') && portalNews(state));
    const notes = $derived(doors.includes('board') && boardNews(state));
    // The folder of a theme week (8.3), while the week lasts. Its mark comes
    // with every new sheet.
    const folder = $derived(!state.isPartyMode && state.week.active && state.week.theme);
</script>

{#snippet door(tone, img, label, open, fresh, news)}
    <button type="button" onclick={open} class="panel-tile {tone}">
        <img src="assets/img/{img}" alt="" width="20" height="20"><span>{label}</span>{#if fresh}<i class="panel-news" title={news}></i><span class="sr-only">{news}</span>{/if}
    </button>
{/snippet}

{#if state.stageLive === pixel}
    {#if diary}{@render door('text-rose-300', 'ui/ui_diary.webp', t('nav.diary'), () => engine.openDiary(), newsAt(state.archive.diary), t('diary.news'))}{/if}
    {#if pixel && folder}{@render folderDoor()}{/if}
    {#if doors.includes('intranet')}{@render door('text-sky-400', 'ui/ui_globe.webp', t('nav.intranet'), () => engine.openIntranet(), news, t('intranet.news'))}{/if}
    {#if doors.includes('board')}{@render door('text-orange-300', 'ui/ui_board.webp', t('nav.board'), () => engine.openBoard(), notes, t('board.news'))}{/if}
    <!-- it goes with its week, so in the classic look it stands last -->
    {#if !pixel && folder}{@render folderDoor()}{/if}
{/if}

{#snippet folderDoor()}
    {@render door('text-yellow-300', 'motifs/folder.svg', t('nav.folder'), () => engine.openFolder(), folder.opened !== topSheet(folder, state.week.dayIndex, state.answers), t('folder.news'))}
{/snippet}
