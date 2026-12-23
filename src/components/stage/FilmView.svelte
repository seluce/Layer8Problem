<!--
  What stands over the day's film: the black bars, the title, the line under a
  scene and the way out of it. The picture is the stage's (stage/src/film.js),
  what is shown and when is engine_film.js. The bars take 8.5 % of the height
  each, the number the stage frames its scenes by (FILM_EDGE).
-->
<script>
    import { state } from '../../engine/engine_state.svelte.js';
    import { engine } from '../../engine.js';
    import { t } from '../../i18n/i18n.svelte.js';

    const film = $derived(state.film);
    const key = $derived(state.showHotkeys ? (state.keyBinds.confirm ?? '').replace(/^Arrow/, '').toUpperCase() : '');
    const clock = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
</script>

{#if film}
    <div class="px-film z-1400" role="dialog" aria-modal="true" aria-label={t('film.label')}>
        <div class="px-film-bar px-film-top"></div>
        <div class="px-film-bar px-film-foot">
            <button type="button" class="px-film-skip" onclick={() => engine.skipFilm()}>
                <span>{t('film.skip')}</span>
                {#if key}<kbd class="px-key">{key}</kbd>{/if}
            </button>
        </div>
        {#if film.shot === 'title'}
            <div class="px-film-title"><b>{t('film.title')}</b><span>{t('film.sub')}</span></div>
        {:else if film.head}
            <div class="px-film-shade"></div>
            <div class="px-film-line">
                <b class={film.tone === 'bad' ? 'px-film-bad' : ''}>{#if film.minute !== null}{clock(film.minute)}&ensp;{/if}{film.head}</b>
                <span>{film.text}</span>
            </div>
        {/if}
    </div>
{/if}
