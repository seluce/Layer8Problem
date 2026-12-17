<!--
  Looking around the building while the game's clock stands: whom to go along
  with, which floor and which room to look into, or the tour, where the stage
  decides for itself what is worth seeing.

  Names of people, floors and rooms come from the stage, which has them in
  both languages (engine.stageName); the portraits are the game's.
-->
<script>
    import { state } from '../../engine/engine_state.svelte.js';
    import { engine } from '../../engine.js';
    import { t } from '../../i18n/i18n.svelte.js';
    import { language } from '../../i18n/i18n.svelte.js';

    const PEOPLE = ['mueller', 'kevin', 'chantal', 'elster', 'markus', 'gabi', 'egon', 'wichtig'];
    const now = $derived(state.stageWatching);
    // read again on a language switch: the stage's words are not a rune
    const name = (key) => { language(); return engine.stageName(key); };
    const floors = $derived(now ? engine.stageFloors() : []);
    const rooms = $derived(floors.find(f => f.floor === now?.floor)?.rooms ?? []);

    // behind a door no floor shows them: the lift, the stairs, the toilet, out
    // i18n-uses: stage.watch.lift, stage.watch.stairs, stage.watch.wc, stage.watch.out
    const HIDDEN = { lift: 'stage.watch.lift', stairs: 'stage.watch.stairs', wc: 'stage.watch.wc', out: 'stage.watch.out' };
    const where = $derived(!now ? '' : [now.who ? name(`label.${now.who}`) : now.room ? name(`room.${now.room}`) : t('stage.watch.tour'),
                            now.who && now.lost ? t(HIDDEN[now.lost]) : now.floor ? name(`where.${now.floor}`) : ''].filter(Boolean).join(' · '));
</script>

{#if now}
    <nav class="px-box px-floors" aria-label={t('stage.watch.floors')}>
        {#each floors as f (f.floor)}
            <button type="button" class="px-floor" class:on={f.floor === now.floor}
                    aria-label={name(`where.${f.floor}`)} aria-pressed={f.floor === now.floor}
                    onclick={() => engine.stageWatch({ floor: f.floor })}>{name(`floor.${f.floor}`)}</button>
        {/each}
    </nav>

    <div id="stage-watch">
        <div class="px-where" role="status">{where}</div>
        {#if !now.who && !now.auto && rooms.length > 1}
            <div class="px-box px-rooms">
                {#each rooms as room (room)}
                    <button type="button" class="px-room" class:on={room === now.room} aria-pressed={room === now.room}
                            onclick={() => engine.stageWatch({ floor: now.floor, room })}>{name(`room.${room}`)}</button>
                {/each}
            </div>
        {/if}
        <div class="px-box px-watch">
            {#each PEOPLE as who (who)}
                <button type="button" class="px-who" class:on={now.who === who} aria-pressed={now.who === who}
                        title={name(`label.${who}`)} aria-label={name(`label.${who}`)}
                        onclick={() => engine.stageWatch({ who })}>
                    <img src="assets/img/chars/{who}.webp" alt="">
                </button>
            {/each}
            <button type="button" class="px-room" class:on={now.auto} aria-pressed={!!now.auto}
                    onclick={() => engine.stageWatch({ auto: true })}>{t('stage.watch.tour')}</button>
            <button type="button" class="px-go px-back" onclick={() => engine.stageWatch(null)}>
                <span>{state.isPartyMode ? t('stage.watch.backGala') : t('stage.watch.back')}</span>
                {#if state.showHotkeys}<kbd class="px-key">ESC</kbd>{/if}
            </button>
        </div>
    </div>
{/if}
