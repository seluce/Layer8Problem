<!--
  Looking around the building while the game's clock stands: whom to go along
  with, which floor and which room to look into, or the tour, where the stage
  decides for itself what is worth seeing.

  Names of people, floors and rooms come from the stage, which has them in
  both languages (engine.stageName); the portraits are the game's. So does
  what somebody is doing of their own (stage/src/sim/lives.js), and the
  notebook of what the player has watched them do: the archive keeps it
  (engine.stageObserved), the stage names it.
-->
<script>
    // `state as game`: the $state rune below would read an import named
    // `state` as a store (CLAUDE.md)
    import { state as game } from '../../engine/engine_state.svelte.js';
    import { engine } from '../../engine.js';
    import { t, tf } from '../../i18n/i18n.svelte.js';
    import { language } from '../../i18n/i18n.svelte.js';

    const PEOPLE = ['mueller', 'kevin', 'chantal', 'elster', 'markus', 'gabi', 'egon', 'wichtig'];
    const now = $derived(game.stageWatching);
    // read again on a language switch: the stage's words are not a rune
    const name = (key) => { language(); return engine.stageName(key); };
    const floors = $derived(now ? engine.stageFloors() : []);
    const rooms = $derived(floors.find(f => f.floor === now?.floor)?.rooms ?? []);

    // behind a door no floor shows them: the lift, the stairs, the toilet, out
    // i18n-uses: stage.watch.lift, stage.watch.stairs, stage.watch.wc, stage.watch.out
    const HIDDEN = { lift: 'stage.watch.lift', stairs: 'stage.watch.stairs', wc: 'stage.watch.wc', out: 'stage.watch.out' };
    const where = $derived(!now ? '' : [now.who ? name(`label.${now.who}`) : now.room ? name(`room.${now.room}`) : t('stage.watch.tour'),
                            now.who && now.lost ? t(HIDDEN[now.lost]) : now.floor ? name(`where.${now.floor}`) : '',
                            now.doing ? name(now.doing) : ''].filter(Boolean).join(' · '));

    // the notebook of the one followed: found ones by name, the rest by what brings them
    // i18n-uses: stage.watch.hint.always, stage.watch.hint.time, stage.watch.hint.told
    // i18n-uses: stage.watch.hint.decided, stage.watch.hint.regard, stage.watch.hint.badge
    const book = $derived(now?.who ? engine.stageLifeBook(now.who) : []);
    const found = $derived(book.filter(e => e.found).length);
    let notesOpen = $state(false);
</script>

{#if now}
    <nav class="px-box px-floors" aria-label={t('stage.watch.floors')}>
        {#each floors as f (f.floor)}
            <button type="button" class={['px-floor', { on: f.floor === now.floor }]}
                    aria-label={name(`where.${f.floor}`)} aria-pressed={f.floor === now.floor}
                    onclick={() => engine.stageWatch({ floor: f.floor })}>{name(`floor.${f.floor}`)}</button>
        {/each}
    </nav>

    <div id="stage-watch">
        <div class="px-where" role="status">{where}</div>
        {#if book.length}
            <div class="px-box px-notes">
                <button type="button" class="px-room" aria-expanded={notesOpen} aria-controls="stage-notes"
                        onclick={() => { notesOpen = !notesOpen; }}>
                    {t('stage.watch.notes')} · {tf('stage.watch.notesCount', { found, all: book.length })}
                </button>
                {#if notesOpen}
                    <ul id="stage-notes" class="px-notes-list" aria-label={tf('stage.watch.notesOf', { name: name(`label.${now.who}`) })}>
                        {#each book as entry (entry.key)}
                            <li class={{ found: entry.found }}>{entry.found ? name(entry.key) : `${t('stage.watch.unseen')} · ${t(`stage.watch.hint.${entry.kind}`)}`}</li>
                        {/each}
                    </ul>
                {/if}
            </div>
        {/if}
        {#if !now.who && !now.auto && rooms.length > 1}
            <div class="px-box px-rooms">
                {#each rooms as room (room)}
                    <button type="button" class={['px-room', { on: room === now.room }]} aria-pressed={room === now.room}
                            onclick={() => engine.stageWatch({ floor: now.floor, room })}>{name(`room.${room}`)}</button>
                {/each}
            </div>
        {/if}
        <div class="px-box px-watch">
            {#each PEOPLE as who (who)}
                <button type="button" class={['px-who', { on: now.who === who }]} aria-pressed={now.who === who}
                        title={name(`label.${who}`)} aria-label={name(`label.${who}`)}
                        onclick={() => engine.stageWatch({ who })}>
                    <img src="assets/img/chars/{who}.webp" alt="">
                </button>
            {/each}
            <button type="button" class={['px-room', { on: now.auto }]} aria-pressed={!!now.auto}
                    onclick={() => engine.stageWatch({ auto: true })}>{t('stage.watch.tour')}</button>
            <button type="button" class="px-go px-back" onclick={() => engine.stageWatch(null)}>
                <span>{game.isPartyMode ? t('stage.watch.backGala') : t('stage.watch.back')}</span>
                {#if game.showHotkeys}<kbd class="px-key">ESC</kbd>{/if}
            </button>
        </div>
    </div>
{/if}
