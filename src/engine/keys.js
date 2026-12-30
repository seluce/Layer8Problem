/**
 * Every localStorage key the game touches, in one place.
 *
 * engine_state reads these at boot, engine_ui and engine_audio write them,
 * engine_core re-exports the object as engine.KEYS for everything else.
 * A key that is not in this file does not exist — that rule is what keeps
 * a second tutorialSeen-style phantom key from ever happening again.
 *
 * Property names deliberately mirror the state field they back
 * (state.visualFX <-> KEYS.visualFX), so read and write sites line up.
 */
export const KEYS = {
    // --- Save and progress (removed by the hard reset) ---
    archive:      'layer8_archive',
    dayState:     'layer8_day',        // running workday, see engine_core.saveDay()
    weekState:    'layer8_week',       // running work week, see engine_week.saveWeek()
    // When this machine last FINISHED OFF a run. An empty slot means two
    // different things - "never played one" or "played it out here" - and the
    // cloud needs to tell them apart before it deletes the other machine's
    // run. See engine_core.adoptCloudRun().
    dayClearedAt:  'layer8_day_cleared',
    weekClearedAt: 'layer8_week_cleared',
    defaultDiff:  'layer8_default_diff',      // preselected workday
    defaultWeekDiff: 'layer8_default_week_diff', // preselected work week
    diaryRecent:  'layer8_diary_recent',  // diary lines used recently, see engine_diary.loadMemory()
    drawBags:     'layer8_draw_bags',     // what is left of each shuffled text bag, see draw_bag.js
    // The two things that arrive uninvited, each explained once per career the
    // first time it happens. See engine_events.firstTimeHint().
    seenFirstMail: 'layer8_seen_first_mail',
    seenFirstBoss: 'layer8_seen_first_boss',
    seenFirstFavour: 'layer8_seen_first_favour',
    // How often each of the two yellow notes has hung, see notes.js.
    notes: 'layer8_notes',
    tutorialDone: 'sysadmin_tutorial_done',
    // The gala is one evening, seen once per career (6.2). Up to 6.1 there
    // were three flags, one per difficulty - see engine_core.partyInvitation()
    // for why that went.
    partyPlayed:  'layer8_party_played',

    // --- Reset bookkeeping (survives the hard reset ON PURPOSE) ---
    // The newest hard reset this machine has applied, as a timestamp. Every
    // cloud payload carries it, so the reset reaches the other machines and
    // is applied there exactly once - see engine_core.adoptCloudReset().
    // NOT in PROGRESS_KEYS: wipe it with the rest and the machine forgets
    // that it has already applied the reset, and applies it again on every
    // launch.
    resetSeenAt:   'layer8_reset_seen',

    // --- Settings (deliberately survive the hard reset) ---
    language:      'layer8_lang',        // 'de' or 'en', see src/i18n/i18n.svelte.js
    statsTab:      'layer8_stats_tab',     // last stats view (worldwide and leaderboard): 'day' or 'week'
    keyBinds:      'layer8_keybinds',
    visualFX:      'layer8_fx',
    screenShake:   'layer8_shake',
    dayFilm:       'layer8_dayfilm',
    oneClickItem:  'layer8_oneclick',
    fastChat:      'layer8_fastchat',
    blindStats:    'layer8_blindstats',
    blindTickets:  'layer8_blindtickets',
    audioEffects:  'layer8_audio',
    showHotkeys:   'layer8_showhotkeys',
    autoHidePhone: 'layer8_autohidephone',
    compactMode:   'layer8_compact',
    textSize:      'layer8_textsize',
    scanlines:     'layer8_scanlines',
    // The pixel stage behind the terminal (engine_stage.js). Written only
    // once the player chooses; until then the default decides, so the day
    // the stage is released reaches players who never touched the switch.
    stage:         'layer8_stage',
    stageDetail:   'layer8_stage_detail',  // 'light' on a machine that has little to give

    // --- Audio and music (survive the hard reset as well) ---
    audioVolume:   'layer8_volume',
    musicEnabled:  'layer8_music',
    musicVolume:   'layer8_music_volume',
    narrationEnabled: 'layer8_narration',
    narrationVolume:  'layer8_narration_volume',
    narrationKinds:   'layer8_narration_kinds',
    narrationRate:    'layer8_narration_rate',
    // GlobalCorp FM (7.2), on or off. A key of its own, not the retired music
    // style: a name on RETIRED_KEYS is never taken again.
    fm:               'layer8_fm',
    fmCaptions:       'layer8_fm_captions',
};

/**
 * Keys an older version wrote and nothing reads any more, removed at boot by
 * engine_core.dropRetiredKeys(). Removed rather than left lying: a later
 * feature that took the name again would inherit a value it never wrote.
 * A name on this list is therefore never a value in KEYS - the week suite
 * holds the two apart.
 */
export const RETIRED_KEYS = [
    // The music style of 7.1.1 and earlier ('radio', 'lofi', ...). The house
    // band has none; a choice that comes back later gets a key of its own.
    'layer8_music_style',
    // Whether the end screen opened on the day curve, up to 8.1. The curve is
    // a tab beside the diary since, one click away.
    'layer8_autochart',
];

/**
 * The three per-difficulty gala flags 6.1 wrote.
 *
 * Read once by engine_core.migratePartyFlag() and never again - they exist so
 * a player who already saw the evening is not sent to it a second time.
 */
export const LEGACY_PARTY_KEYS = [
    'layer8_party_played_easy',
    'layer8_party_played_normal',
    'layer8_party_played_hard',
];

/**
 * Everything a full reset has to remove.
 *
 * Exists because right here something was forgotten twice already: first the
 * tutorialSeen phantom key, then the running workday that survived a reset
 * and afterwards offered to continue with the reputation of the wiped save.
 * Both happened because the deletion list was maintained by hand.
 *
 * A new progress key belongs in this list - and is thereby covered
 * everywhere a reset happens. Settings, audio and key bindings are
 * deliberately NOT in here: a reset wipes the save, not the preferences of
 * the person in front of the screen.
 */
export const PROGRESS_KEYS = [
    KEYS.archive,
    KEYS.dayState,
    KEYS.weekState,
    KEYS.dayClearedAt,
    KEYS.weekClearedAt,
    KEYS.defaultDiff,
    KEYS.defaultWeekDiff,
    KEYS.diaryRecent,
    KEYS.drawBags,
    KEYS.seenFirstMail,
    KEYS.seenFirstBoss,
    KEYS.seenFirstFavour,
    KEYS.notes,
    KEYS.tutorialDone,
    KEYS.partyPlayed,
    // Still cleared by a reset, or the migration below would resurrect a gala
    // the player just deleted.
    ...LEGACY_PARTY_KEYS,
];
