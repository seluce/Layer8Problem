<!--
  What stands over the film of a day or a week: the black bars, the title, the
  line under a scene, the names of the cast, the credits and the way out of it.
  The picture is the stage's (stage/src/film.js), what is shown and when is
  engine_film.js. The bars take 12.5 % of the height each, the number the stage
  frames its scenes by (FILM_EDGE).
-->
<script>
    import { state } from '../../engine/engine_state.svelte.js';
    import { engine } from '../../engine.js';
    import { t } from '../../i18n/i18n.svelte.js';

    const film = $derived(state.film);
    const key = $derived(state.showHotkeys ? (state.keyBinds.confirm ?? '').replace(/^Arrow/, '').toUpperCase() : '');
    // what somebody of the cast thinks of the player (engine/standing.js)
    const TONE = { accomplice: 'px-film-good', allied: 'px-film-good', friendly: 'px-film-good', neutral: 'px-film-calm', sceptical: 'px-film-gold', annoyed: 'px-film-bad', hates: 'px-film-bad' };
    const DEED = { helped: 'px-film-good', hurt: 'px-film-bad' };
    // For somebody who does not see it: that it runs and how to end it, by the
    // button that takes the focus, and what the title and the scenes say.
    const spoken = $derived(film?.title ? `${film.title}. ${film.text}` : film?.head ? `${film.head}. ${film.text}` : '');
    const clock = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
</script>

<p class="sr-only" role="status">{spoken}</p>
{#if film}
    <div class="px-film z-1400" role="dialog" aria-modal="true" aria-label={t('film.label')}>
        <div class="px-film-bar px-film-top"></div>
        <div class="px-film-bar px-film-foot">
            <button type="button" class="px-film-skip" onclick={() => engine.skipFilm()} {@attach (el) => el.focus({ preventScroll: true })}>
                <span>{t('film.skip')}</span>
                {#if key}<kbd class="px-key">{key}</kbd>{/if}
            </button>
        </div>
        {#if film.shot === 'title' || film.shot === 'halt'}
            <div class={['px-film-title', { 'px-film-halt': film.shot === 'halt' }]}><b>{film.title}</b><span>{film.text}</span></div>
        {:else if film.shot === 'cast'}
            <div class="px-film-cast">
                <i class={DEED[film.deed]}>{film.did}</i><b>{film.name}</b><span>{film.role}</span><span class={TONE[film.level] ?? 'px-film-gold'}>{film.says}</span>
            </div>
        {:else if film.shot === 'credits'}
            <div class="px-film-credits">
                {#each film.lines as { part, who }, n (n)}
                    <p><span>{part}</span>{who}</p>
                {/each}
            </div>
        {:else if film.head}
            <div class="px-film-shade"></div>
            <div class="px-film-line">
                <b class={film.tone === 'bad' ? 'px-film-bad' : ''}>{#if film.minute !== null}{clock(film.minute)}&ensp;{/if}{film.head}</b>
                <span>{film.text}</span>
            </div>
        {/if}
    </div>
{/if}
