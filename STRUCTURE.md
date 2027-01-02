# Project structure

```
index.html              Vite entry point, loads src/main.js
vite.config.js
package.json            "type": "module"

README.md
STRUCTURE.md            this file
EVENTS.md               how events are built — the contributor's guide
changelog.md

electron/
  main.cjs              Electron main process, loads docs/, holds the Steam session
  preload.cjs           the page's one door to it: twelve named functions
  window.cjs            the window's sizes and what the player chose

src/
  main.js               entry point: stylesheet, engine, mounting the components
  app.css               Tailwind directives, @source list, custom classes
  engine.js             bootstrap, keyboard control, global error catcher
  actions.js            what a button in index.html is allowed to do
  data.js               database, split into immediate and deferred
  tutorial.js
  platform.js           platform interface, web version
  platform_steam.js     Steam bridge over window.desktopBridge, only under Electron

  components/           85 Svelte components, 14 of them for the intranet
                        and 10 for the pixel look
  engine/               53 modules; engine_state.svelte.js holds the state,
                        engine_week.js the week mode, engine_hooks.js the
                        observer list the tutorial listens on,
                        engine_vending.js the machine on the third floor,
                        engine_radio.js GlobalCorp FM, the station that
                        speaks in the quiet moments (its kinds of spot in
                        radio_kinds.js, which the data checker reads too;
                        its words, a line at a time, in captions.js),
                        ticker.js how a headline runs, motifs.js which
                        picture stands beside a scene (drawn by
                        tools/make-motifs.mjs),
                        leaderboard.js what a day or a week is worth on
                        Steam, engine_scores.js the sending of it,
                        music_cues.js which piece of music comes next and
                        how the gala sounds from each station (pure;
                        engine_audio.js plays it; the radio's jingle is
                        a sting there), music_files.js the files and
                        their measurements (written by
                        tools/master-music.mjs), engine_stage.js the
                        bridge to the pixel stage, see below;
                        engine_ambience.js the room sound while
                        looking around (8.0), ambience_voices.js its
                        synthesised beds, ambience_files.js its bought
                        textures (written by tools/master-ambience.mjs),
                        engine_film.js the film of a day and of a week (8.1),
                        favours.js the rules of the favours and the open
                        accounts, engine_favours.js the booking of them,
                        favour_view.js the faces at the displays,
                        standing.js how a colleague stands with the player,
                        archive_news.js what in the archive is new,
                        excuses.js the rules of the excuses,
                        engine_excuses.js the box and its aftermath (8.2),
                        notes.js when the two yellow notes for a newcomer
                        hang, engine_notes.js their way (FirstNote.svelte),
                        doors.js the two windows a scene has to find
  data/de/              30 data files, the German source
  data/en/              the same 30, in English
  i18n/                 language selection and interface strings
  assets/               processed by Vite, see below

public/
  assets/               copied verbatim, see below
  licenses/             the font licences, shipped with the fonts

stage/                  the pixel stage: the house drawn behind the
                        interface, see "The pixel stage" below
  src/                  its modules; embed.js is the game's one entry
  tools/                its benches and checkers, run from stage/
  index.html            the director page, to watch and stage scenes

tools/
  lint-data.mjs         data check, npm run lint:data (and :en)
  lint-i18n.mjs         interface strings, npm run lint:i18n
  lint-parity.mjs       parity of the two language trees, npm run lint:parity
  lint-assets.mjs       every image reference against the stock, npm run lint:assets
  simulate-day.mjs      day simulation, npm run sim
  simulate-week.mjs     week simulation, npm run sim:week
  favour-bot.mjs        how the simulators' players use favours, for both
  make-motifs.mjs       the pictures beside the scenes, as code, into
                        public/assets/img/motifs/
  make-pictures.mjs     the achievements, the items, the two copies in the
                        vending machine and the three days, as code, into
                        public/assets/img/{achievements,items,vending,difficulty}/
  master-music.mjs      the house band from music/ to public/audio/music/,
                        npm run music:master
  make-ambience.mjs     the room textures from the provider into ambience/,
                        npm run ambience:make (--dry-run costs nothing)
  master-ambience.mjs   the chosen takes into public/audio/ambience/,
                        npm run ambience:master
  ambience-loudness.js  the beds' loudness, measured in the browser
  make-pixel-font.mjs   the pixel look's letters, drawn in the file itself
  report-prose.mjs      prose and style report, node tools/report-prose.mjs [pool]
  scan-fields.mjs       every text field of both trees, with no word floor
  make-steam-presence.mjs      friends-list strings for Steamworks
  make-steam-achievements.mjs  achievement strings for Steamworks
  dev-week.js          console tool for the week mode, see below
  TOOLS.md              manual for everything in this folder
  *.test.mjs            seven test suites, npm test (de and en)
  register.mjs          loader hook for the tests
  svelte-loader.mjs     compiles .svelte.js for the tests
```

## Why data/ lives in two trees

Both carry the same ids, story flags, character names and numbers — only the
prose differs. Two things follow from that, and both are deliberate:

**A save file is language-independent.** Nothing persisted refers to a text, so a
save survives a language switch in the middle of the week. Language is a display
setting, not a game mode: no migrating of save files, no second set of
statistics, no separate achievements.

**The immediate tier is no longer a static import.** Which language applies is
not settled until `localStorage`, Steam and the browser have been asked. That is
why `data.js` loads it through `loadCore()`, and `main.js` waits for that before
the first component is mounted. For the same reason `engine.js` no longer calls
`init()` itself — fourteen components import the engine, and the import graph
would otherwise pull it up before the language was known.

**The language switch no longer reloads the page.** Up to 6.0 it did, and the
reason was solid: the pools sit cached on `DB`, and the scene on screen comes
from the old tree — left alone, the player would be looking at a half-converted
display. Three pieces solve that now:

- **`active` is a rune** in `src/i18n/i18n.svelte.js`. It holds the language in
  force, and everything that reads it recomputes.
- **`tree()` is the only permissible place for a component to read the data
  tree.** `DB` is a plain object — `data.js` may not carry runes, because the
  Node tools load it without the Svelte loader. The language switch replaces its
  contents, and a `$derived` that reads only `DB` **does not notice**: the
  dictionary strings around it change, the data-tree text stays put. `tree()`
  reads the language rune on the way past.
- **`relocaliseScene()`** pulls the open scene across from the new tree, so a
  switch in the middle of an event does not leave half the card behind.

`setLanguage()` in `data.js` empties `DB` **synchronously** and reloads;
`i18n.switchLanguage()` awaits that before it moves the language rune —
otherwise something renders against the half-emptied tree. The reload path
remains as a fallback in case the other tree cannot be loaded.

## src/assets/ or public/assets/

The split looks arbitrary and is not. It follows one question: **can Vite see
the reference to the file?**

**`src/assets/`** — when Vite finds the path at build time, that is, from a
`url()` in CSS or from an `import`. Vite then rewrites the URL and appends a
checksum, so that a browser cache does not serve the old file after an update.

Living there: the font files, all referenced from `app.css`. The fonts' licence
texts are in `public/licenses/`, since the OFL wants them beside every copy.

**`public/manifest.json`** — a special case for the same reason, but the other
way round: Vite *could* see the reference from `index.html` and would then write
the file with a checksum into `docs/build/`. That is exactly what must not
happen, because `start_url: "./index.html"` is relative to where the manifest
sits — from `docs/build/` it would point at a file that is not there. In
`public/` it ends up after the build as `docs/manifest.json` next to
`index.html`, and the reference holds.

**`public/assets/`** — when the path only comes into being at runtime. No
bundler can resolve `assets/img/items/${id}.svg`, because `id` is not known
until the game is running. These files are copied verbatim and keep their path.

Living there: all item, character and achievement images, the interface icons
(`img/ui/`, `img/actions/`, `img/difficulty/`) and the music. For the icons the
path is mostly built at runtime — the settings list and the terminal header pick
their image from a table. The few hard-wired references in `index.html` sit
alongside them for consistency, as the logo always has. The character images
have been needed in two places since 4.1: in the terminal as the event portrait
and in the messenger as the contact photo. The intranet pages lived here too up
to v4.0.0 — as standalone HTML files in an iframe, which needed a hand-copied
version of the stylesheet. They are components under `components/intranet/` now
and share the game's build.

In short: **reference visible in the code → `src/`. Path built at runtime →
`public/`.**

## Why docs/build/ and not docs/assets/

By default Vite puts bundled files in `docs/assets/` — exactly where the
contents of `public/assets/` land as well. The two then mix in one directory,
and a static file could in principle mask a generated one.

`assetsDir: 'build'` in the Vite configuration separates them:

```
docs/assets/    copied from public/, paths as in the source
docs/build/     generated by Vite, with checksums
```

The runtime paths in the data files are untouched by this.

## Commands

```
npm install
npm run dev            development server on port 8080
npm run build          generates docs/
npm run preview        inspect docs/ locally (port 4173)
npm run lint:data      data check (German tree)
npm run lint:data:en   the same for the English one
npm run lint:i18n      interface strings
npm run lint:parity    parity of both trees, file inventory included
npm run lint:assets    every image reference against the stock
npm run lint:all       all five in sequence — the gate
npm test               seven suites × two languages: week mode, console tool, i18n, voice, themes, talk
npm run sim            day simulation for balance
npm run sim:week       week simulation for balance
npm start              builds and starts Electron
npm run start:dev      Electron on the existing build
npm run build:win      desktop build (Windows); fetches koffi's Windows file first
npm run build:linux    desktop build (Linux)
```

`docs/` is published via GitHub Pages (setting: Deploy from a branch, `main` +
`/docs`). The build therefore belongs in the repository: `npm run build` first,
then commit and push — otherwise the live site is older than the code.

Because `docs/` is overwritten on every build, **no** documentation belongs in
it. That is why the markdown files sit in the root.

## Tools

`lint-data.mjs` and the two simulators belong in the workflow: the linter after
every data change (0 errors, 0 warnings), the simulation before every balance
decision. `simulate-week.mjs` is a standalone sibling of `simulate-day.mjs`, not
an extension: both carry the same formulas as a copy, so that a change to the
day model does not silently shift the week calculation. The week's calibration
sits inside it as the default, and `npm run sim:week` reproduces it without
parameters.

`dev-week.js` is not imported but pasted into the browser console. After that
`dev.` will produce any weekday, trigger the night screen or the Friday finale,
unlock the gala, and clear up the counters that testing inevitably creates.

The linter checks references and conventions: item, character and flag names
(`req`, `rem`, `loot`, `rep`, `char` — at node level in chats as well),
duplicate ids, unknown fields, quest items used as `req`/`rem`, time references
in follow-up events, the deletion convention in the inbox (a delete option
carries `ignoreEmail: true` and comes last) and orphaned invisible characters.
The last two come from a concrete bug: in `mail_leak_1` two variation selectors
sat in front of the button text without an emoji base. Invisible in the editor,
invisible in the game — but every text pattern walked straight past them, and so
the option stayed in the wrong position without its flag for years.

The rule for **unknown fields** checks, per position, what the engine actually
reads there, which is stricter than a mere list of permitted names: `reqStory`
on a lunch break is never evaluated (the break draws purely at random), `req` in
a mail just as little, and a node option in a dialogue carries only `t` and
`next` — its effects belong in the result. The trigger was an `ep` instead of
`rep` in an errand chat, which swallowed a reputation change for two versions. A
typo in a field name is the quietest class of bug there is here: it parses
cleanly and then disappears at runtime.

**`lint-parity.mjs` checks what `lint-data.mjs` cannot see.** The data checker
reads **one** tree; two trees that have drifted apart would both come through it
clean. The parity checker holds them against each other: same shape, same
identifiers (`id`, `next`, `reqStory`, `req`, `rem`, `loot`, `char`, `tone` and
the rest), same numbers (`m`, `l`, `a`, `b`, `timer`, reputation values,
thresholds) — and since 6.0 the same **file inventory** as well, because a file
missing from the English tree would otherwise only surface at runtime, as
`Unknown variable dynamic import`. Prose that reads identically in both trees is
reported under "STILL GERMAN": not an error, but the work list.

**`lint-i18n.mjs` checks the interface strings**, and it exists because a
missing key goes wrong **quietly**: `t()` falls back to English and then to the
key itself, so a typo does not throw but writes `settings.langauge` into a menu
nobody opens twice. It checks that every key used sits in both dictionaries,
that both carry the same set of keys, and that none is unused. No pattern can
read computed keys; for those there is the note `// i18n-uses: a.b, c.d` — one
line per registration.

It also holds the fallback text in `index.html` against `en.js`, and guards the
two ways a mark can destroy what it sits on. **`data-i18n` assigns
`textContent`, which owns the whole element:** on an empty one (rule 2a) the
text goes nowhere and the sentence beside it belongs to the parent; on one that
carries child markup (rule 2b) that markup is deleted at startup, in every
language. The second was found on 17.08.2026 with `scan-strings.mjs` — the log
arrow and the second half of the export hint had been gone for as long as they
had existed, and no check could see it, because the fallback text they were
attached to was perfectly correct. A `<span>` around the text alone fixes both.

`report-prose.mjs` is not a build gate but a report for editorial work: the exit
code is always 0, every finding is reading material. Call it with a pool
(`node tools/report-prose.mjs coffee`) or without for all of them. It reports
verbatim repeated sentences and word sequences across event boundaries,
stat language in narrative text ("Aggro steigt"), typo patterns, ageing
references, result texts that are too terse, thin openings, conspicuous labels
(section 9), the old register in options (10), the etiquette before direct
speech (11) and single results whose text is thin against a heavy effect (12).
With the mail pool selected two more sections follow; 1 to 12 keep their
numbers whatever the selection. The
tool knows the legitimate exceptions and does not report them: subject lines,
caller displays, chat messages and deliberate onomatopoeia.

The order of the options was distributed once with `reorder-opts.mjs`
(beforehand the cheapest option sat at the top in 53 % of events). That script
is done and removed. The target distribution is in `EVENT-DOKTRIN.md` §2a and
has been held by hand ever since; it belongs re-measured after every wave,
because the obvious solution drifts upwards on its own while writing.

One tool carries the bilingual work, and it is not a gate: `scan-fields.mjs`
reports **every** text field of both trees as identical or different, with no
word floor — that is how the completeness of a translation block is proven,
never off the number from `lint-parity`, which only counts from four words up.

A complete manual for every tool is in `tools/TOOLS.md`.

## Tests

`npm test` runs seven suites in sequence: the foundation and the flow of the week
mode, the console tool, the language layer, the narration, the theme weeks and the
development talk. They run against the **real**
modules, not against replicas — only display and audio are substituted.

**And it runs them twice, once per language** (`--lang=en`, since 6.1). Both
trees carry the same ids and numbers, so a test that checks behaviour passes in
both — and one that holds display text against a German word does not. That was
not theory: the six comparisons in the week balance stayed green while the
English legend and the row labels disagreed. `npm run test:de` and
`npm run test:en` run a single language while working.

That takes two devices, which sit in `register.mjs` and `svelte-loader.mjs`: the
loader hook sends every `.svelte.js` file through `compileModule()` so that the
runes do anything at all in Node, and `--conditions browser` makes sure the same
entry points are resolved as in the game. Both files are worthless without the
suites, and without them no suite starts.

Two traps, both of which have already sprung:

**Randomness does not belong in an assertion.** One test compared the preview of
the night screen against the state *after* the morning mood — and that is rolled.
It fell over on every third run. It now checks against the save point that
`continueWeekNight()` writes before the morning.

**The state is a module singleton.** What one test leaves behind, the next one
sees. `resetState()` therefore also resets `difficultyMult` and the achievements;
without the latter, the gala once fired unexpectedly on a later Friday.

## Conventions in the data files

How an event is built technically — fields, construction types, examples — is in
EVENTS.md. What follows are the rules that apply to the stock.

**Notation:** strings sit in double quotation marks. That is more than taste —
tools that search the files as text skip a file written differently, and do so
silently. That is exactly what happened once to the entire party pool, without a
single error message.

**Game text:** first-order quotation marks are single — `'so'` for direct
speech, names and ironic distance. Double ones only as second order inside a
quotation. That suits the terminal fiction, in which everything is monospace and
ASCII. The linter warns when double ones appear in first order.

**Follow-up events stand on their own.** An event with `reqStory` can arrive
hours after its trigger, or not at all. It may therefore neither claim immediate
proximity ("Kaum hast du…") nor push the trigger into the past ("wegen
gestern"). The linter checks both directions across all text fields.

**Quest items are lootable only** — trophies from reputation events and for
achievements. They may never appear as `req` or `rem`; the linter checks it.

**Nothing language-dependent may serve as a comparison value.** This is the rule
the bilingualism rests on, and it breaks **quietly**: hold a display string
against something and you build a bug that never shows up in German and simply
never fires in English. Three fields exist for that reason alone:

| Field | instead of | where |
|---|---|---|
| `senderId` | the sender's **name** | `data_emails.js`, 161 of 161 mails — `EmailView` keys the CC rules off it. Before that the component compared the prose ("buchhaltung", "sicherheit"), which holds for exactly as long as the pool is German |
| `player: true` | the character's **name** | `data_chars.js`, once. The player entry is the only one whose `name` differs between the trees — `Du (Müller)` against `You (Miller)` |
| `tone` | a composed class name | `data_intranet.js`, 65 keys. Tailwind reads the source; a name built at runtime is invisible, and the colour disappears silently. The component maps `tone` onto whole class names |

This is why **seven** colleagues carry reputation and not eight: the eighth
entry in `data_chars.js` is the player character, and no event sets `char` or a
`rep` key to their name. Doing so would break the language independence of the
save file.

**Two fields are translated although they look like identifiers.** `appName` in
the errand pool is display text: 21 distinct values, six of them translated
(`Nachricht` → `Message`, `Anruf` → `Call`, `Kleinanzeigen` → `Classifieds`,
`System Warnung` → `System Warning`), the rest are brand names and stay the
same. `loc` and `checkPool`, by contrast, are genuine identifiers and stay
identical in both trees.

**Reputation sparingly:** ±5 is the rule, ±10 the justified exception, anything
above that an event with weight. That way the relationship with the colleagues
grows over several working days instead of in a single one. Where a character
appears in an event, they belong in the `char` field as well — otherwise the
card stays faceless.

**Labels are actions, not tags.** A button describes in a natural verb phrase
what Miller does ("Ihn vor dem Spinat-Kern warnen"), or it is bare direct speech
when the joke is in the wording ("'Herr Koch? Die Suppe ist kalt!'"). The
attitude sits in the verb or the adverb ("Panisch auflegen"), not in a prefix
("Lüge:") or a bracket ("(Kapitulation)"). Capitals carry the blow-up, quotation
marks the irony of a "'versehentlichen'" sabotage, an em dash the afterthought.
Action buttons end without a full stop, spoken sentences with normal
punctuation; the guideline is under 60 characters. Exempt is whatever has to be
real: subject lines in the inbox, caller displays on the phone screen, ticket
statuses and the parodied descaling software with its 73 steps. Section 10 of
the prose report lists what is still in the old register.

**Section 11 is the neighbouring case and not the same one.** „Handlung:
'Zitat'" is the house form - the left half says what Miller does, the right half
what he says - so the section asks one question only: does the left half NAME
the action or JUDGE the choice? „Zettel schreiben:" names, „Der Klassiker:"
judges. The two are listed apart because mixing them buries a handful of real
findings under 130 correct labels. A prefix carrying a quotation („Taktik
'Verbrannte Erde':") slips past both patterns - one case in the stock, measured
on 17.08.2026, and worth knowing before the number is read as complete.

**Openings without a template.** The first sentence of an event carries the
scene. "Du willst…" only when the joke sits in the same sentence; entrances
vary instead of every colleague "in der Tür steht"; "plötzlich" only when the
surprise is the content and not merely a filler. **No section watches this by
pattern** - section 6 measures templates in the prose at large and section 8 the
openings that are merely short, so this one is held by hand.

**Result keys start with `res_`.** The terminal appends a "…" badge to every
chain option whose target is *not* named that way — the sign that the
conversation continues. An exit called `truth` therefore promises a
continuation and then hangs up. The linter reports deviations as info and not as
a warning: 108 of the 319 exits in the stock still carry old names, and renaming
a result means dragging along every `next` that points at it.

**In the smartphone chat**, plain text is a message Miller sends — full
sentences, emojis allowed. Square brackets are an action rather than a message,
whether an app function or a physical one: `[Gruppe verlassen]`,
`[Handy frustriert weglegen]`, media as `[GIF gesendet: …]`. Hybrids combine
both.

Up to 4.1 app functions additionally carried a `System:` in front of the text.
That has gone — the brackets say the same thing, and eight characters are a lot
in a narrow chat window.

**A chat comes in message by message (8.2).** `src/engine/chat.js` says what a
message can be (written, a photo, a vote, a voice message, a file, the app, the
narrator, Miller himself), how long it is on its way and what is sent when an
answer is taken: what stands in square brackets is done and not written. No
runes, no imports, so the linter and the tests read the same file.
`openPhone()`, `renderPhoneNode()` and `handlePhoneChoice()` in
`engine_events.js` put the messages up one by one (`_phoneWait`); the confirm key
or the button brings all of them at once (`hurryPhone()`), and the setting
"quick chats" does without the waiting. The outcome is booked with the answer
and stays on the phone until the player goes on (`leaveChat()`), which is when
its minutes pass. Up to 8.1 a node was one bubble with everybody's lines in it,
and the chat shut itself after a few seconds.

**Portraits in chains** resolve per node: a `char` on the node wins, otherwise
the node inherits the event's `char`, and without either the initial remains. So
one field covers every case — one character for the whole chat, a guest
appearance in the middle of a chain (in which case the character's name also
appears above the bubble), and groups in which only individual voices have a
face. `char: null` on a node forces the initial despite the event character.
That strangers — scammers, the prince, mum, the landlord — carry no `char` at all
is deliberate: whoever is not in the address book has no photo either.

`renderChainNode` in `engine_events.js` evaluates this for **every** chain, in
the terminal as in the chat. In the stock, however, only the weekly meeting uses
it: 48 nodes across eight meetings carry their own `char`, the 58 nodes of the
calls and the nodes of the errands not one, and `char: null` appears nowhere. In a chat
`who` on the message has taken its place (8.2).

## State and display

`src/engine/engine_state.svelte.js` holds the game state in `$state()`. The
engine changes it as before, the components read from it and update themselves.

Everything belonging to a working day comes from `freshDay()`. The base state is
derived from it, so a new field does not have to be declared in two places and
cannot go missing after a day restart. What is meant to survive the day —
settings, archive, difficulty — deliberately sits outside.

**Trap:** importing `state` means the `$state` rune can no longer be used in the
same file. Svelte reads `$name` as a store subscription, and `state` is not a
store. For element references an attachment is the better route anyway, see
`PhoneView.svelte`.

### The state holds the identity, the display renders (6.1)

`src/engine/recipe.js` states the rule for the log and the phone: a line that
stays on screen stores WHAT it says, not the sentence it said. Since 6.1 the same
rule covers `state.modal`, which was the last surface still keeping finished
prose — and the one held open longest, because an end screen is read rather than
glanced at.

| Field | Holds |
|---|---|
| `title`, `lead` | a recipe (`{k}` / `{k, v}`); a plain string only on a warning box |
| `balance` | the week's figures — level as an id, days as indices, values as numbers |
| `party` | the gala report: the ending as a reference into the tree, achievements as ids |
| `night.sleep` | a path into `special.week_sleep`, so the draw is recorded and not its result |
| `nextDay` | the weekday as a recipe, via `dayNameValue()` |
| `diary` | the DRAW the page was made from — see below |
| `text` | a warning's own line, and nothing else any more |

`components/EndModal.svelte` decides which of two things stands on the overlay:
a notice, drawn there, or the end of something, drawn in `EndScreen.svelte`
(8.1). That one is a time card with the verdict stamped on it, and a page beside
it for the gala, the diary, the curve and the log. It resolves all of the above
on the way to the screen; `DayReport.svelte` draws the bars of a day,
`WeekBalance.svelte` the five rows of a week, `NightCarry.svelte` what goes along
into the next day, `PartyReport.svelte` the evening. Two of them used to arrive
as HTML strings. That removed a trap as well as a translation gap: the
balance sheet had to be built before `endWeek()` cleared the week, and a snapshot
cannot forget what a builder can — which the gala had already got wrong once.

### The diary is a draw, not a page

A page tells the day's scenes (8.2). Every answer in the tree carries its own
two lines for it, `d: [headline, entry]`; `momentsOf()` finds today's answers in
`state.answers` and `state.mailAnswers`, weighs them (what they moved, whether a
story went on, whether it was an emergency), and `pickMoments()` takes two to
four with some luck in it, never the same colleague twice while others are left.
What was told in the last eighty pages or so waits (`KEYS.diaryRecent`). Around
them stands a frame out of `data_diary.js`: an opening, a figure of the day, a
warning, a closing line - most pages have one or two of these, none has all. A
day that was lost ends with the answer it was lost on, a gala with its finale.

`buildDiary()` writes down **what was drawn**, not the sentences: a page of ids,
some 300 bytes (`diary_page.js` lists its letters). `unfold()` turns it into
paths - into the frame (`{ref: {p:'diary', path:[slot, poolIndex, 'lines',
lineIndex]}}`) or into an event (`{ref: {i: eventId, path:['opts', 1, 'd',
1]}}`) - and `renderDiary()` is the only place that turns any of it into a
sentence.

Four things this rests on, each of which breaks quietly if it is dropped:

- **The fragment's id, never its place.** A line of the frame is kept as
  `fragment:line` and looked up when the page is read: a page stands in the book
  for years, and a fragment written ahead of it in a later version would move it
  to another sentence.
- **`renderDiary()` reads through `tree()`, never `DB`.** It runs inside a
  `$derived`. In Node the two are the same object, so only the browser would show
  it: the page would stay in yesterday's language while the frame around it
  changed.
- **Two of the marks are not figures.** `{weekday}` is a dictionary entry and
  `{party}` is prose from the data tree, so both travel as recipes; the rest are
  numbers and colleagues' names, which read the same in either tree.
- **`{since}` is the one mark an entry may carry**, and only where the scene goes
  on with a story (`reqStory`). It says when that story began - this morning,
  yesterday, on Tuesday - worked out from the answer that raised the flag.

A part that will not resolve drops its paragraph rather than being guessed at,
and so does a mark that stays unfilled — a paragraph with a hole in it is not the
paragraph. An entry from before 6.1 carries `text` and renders as it stands; one
from before 8.2 may wrap clauses into an intro (`diary.listJoin`).

**The book (8.2).** `keepPage()` (`engine_book.js`) puts the evening's page into
`archive.diary` and hands back what is shown tonight, read out of the book, so
the two cannot differ. Its identity is the run and the day: a night reached twice
from the save keeps the page already written, unless the day has meanwhile gone
another way. `diary_book.js` holds the rules without touching the state: 120
pages plus up to 40 dog-eared ones, numbers that only rise, two machines' books
as one (`mergeBooks()`), the chapters of the contents.

`components/diary/` draws it. `DiaryEntry` is one page, the same beside the time
card and in the book; it fills the paper it is put on and tries four sizes of
writing before it scrolls. `DiaryBook` is the notebook around it, with the
contents as leaves of their own, `Pasted` the papers glued in, `Doodle` the
drawings (`doodles.js`, chosen by the scene's motif), `DiaryDoor` the button on
the start screen. The papers' own words stand in `data_scraps.js`; a telephone
note, a printout and a napkin carry the entry itself, a letter lies under it.

**What others write in it (8.2).** Once an evening, when a page goes in,
`annotate()` (`diary_notes.js`) writes on older pages: Müller himself where a
story went on ("see page 14"), his answer to a note, the next step of Gunter's
story, or now and then one of the colleagues beside a scene they were in. A page
keeps who wrote what and where in `n`, never the words; those stand in
`data_margins.js`, by scene and answer, by kind of page, and as Gunter's fifteen
steps. `rd` is when the page last lay open: a note later than that is news, yellow
on the page and in the contents, a dot on the doors to the book, and a line of its
own on the evening's page. `renderNote()` (`diary_page.js`) turns one into words.

## The week mode

`engine_week.js` carries the entire mode. Two rules keep the day mode clear of
it, and both have proved useful more than once during construction:

**`state.difficultyMult` remains the identity boundary of the day mode.** The
week never touches it. All the formula sites read `effMult()` or `statMult()`
instead, the latter carrying the Wednesday surcharge (1.0 becomes 1.1 at the
formula site, while the stored value stays 1.0 — everywhere else it is an
identity comparison). Scattered `> 1.0` queries have been replaced by
`difficultyTier()`, which maps both modes onto 1/2/3.

**The night is not a second reset path.** `advanceWeekNight()` calls `freshDay()`
and afterwards writes back only the carry-over. Anyone creating a new day field
does not need to know about the night — the field resets there as it does
everywhere else. The other way round (the night listing what it resets) would be
the kind of code that breaks exactly once, at the next new field.

The week run has its own save slot (`KEYS.weekState`). `saveDay()` redirects
there while a week is running, so that the day slot never holds half a week; a
working day already begun is untouched by this and waits at its own button,
also when the week ends before it is taken up again.

What everybody thinks of Miller belongs to the career and not to a run. A run's
save carries a snapshot of it, for the scene that was open when the page closed
and is played again; it is taken back only while no other run has moved the
reputation since (`restoreReputation()`, by `state.runId` and the archive's
`repAt` / `repRun`). Between two machines the later `repAt` decides.

A day counts when it is left behind: `finishGame()` books a single day,
`continueWeekNight()` a day of the week. The night screen is saved as such, and
a week closed there goes on there.

The same separation applies to the counters: weekdays do not increment the day
counters, the week counts through `recordWeekResult()`. Only the streak carries
on across modes, because a survived weekday is a survived day.

**Time thresholds need a window, not a barrier.** A single option can cost up to
four hours (median 5 minutes, maximum 240 in the boss fights). The lunch break
knew only "from twelve" and could therefore be pushed into the afternoon; it now
has a window up to 14:00. For the same reason Friday only ends after the weekly
meeting — between 15:00 and 16:30 there are only 90 minutes of buffer.

## Favours and open accounts (8.1)

An answer that gains a colleague ten points or more, and leaves them friendly
at least, makes them owe him one; an answer that costs five or more with
somebody who does not like him anyway opens an account, and they settle it the
next morning. `src/engine/favours.js` is the rules alone, with every number, and
the simulators import the same functions. `engine_favours.js` books them:
`applyReputation()` tells it what an answer moved (`bookSympathy()`), and the
result card says what came of it.

Every favour is redeemed at the thing it is about. `favour_view.js` works out
which face hangs at which display, for both looks and for the phone's row;
`FavourFace`, `FavourFaces`, `FavourTip` and `FavourPanel` draw it. Egon turns up
at a locked answer (`EventView`), Frau Elster at a result (`VoidButton`). One a
day; each has a catch, which goes once the two are accomplices or when a friend
of theirs comes along, and each annoys somebody (`RIVAL`). An account is a scene
of its own after the morning screen (`openBill()`), and a favour can be spent to
have somebody else settle it.

`state.favours` belongs to the day and goes through the night in a week
(`overnight()`, `drawBill()`); `mergeFavours()` makes a stored one safe. It keeps
the recipes of what was answered, never sentences, so it follows a language
switch. The prose is `data_favours.js`, by the colleague's id, with the scenes of
a friend who comes along under `duo`. Everything is there in two versions that
take turns (`tellOf()`, `archive.told`). The narrator reads them, so they have no
holes: hours, numbers and items stand under the text as `facts`.

**The team window is a cork board** (`TeamView.svelte`): seven photographs, a
thread to Müller each, green or red, more of them the further it goes, and
beside it the file of whoever is picked (`team/TeamFile.svelte`). `team/board.js`
draws frame, cork and threads on a canvas, in squares in the pixel look and in
round strokes in the classic one; both take their places from `AT`. Its colours
(`CORK`, `FRAME`, `YARN`) are honey and petrol, and the case of the achievements
(`ArchiveView.svelte`, `archive/lining.js`) has the same two the other way round.
The trophies' shelf in the rack is petrol too.

**What exists in the office looks like it, what belongs to the game is a plain
window.** The noticeboard (`BoardView.svelte`) hangs on the same drawing without
threads. Notebook, chronicle, vending machine and the intranet's browser keep one
markup and are dressed for the pixel look by class in `src/stage.css`; the week
suite holds the class names on both sides together. The chronicle's red cloth and
the machine's red case stand as variables on `.book` (`LoreView.svelte`) and
`.glass` (`VendingView.svelte`), both looks draw with them, and `snackMachine()`
paints the same red into the house.

**The house plays them.** `stageFavour()` tells the stage, the scenes are
`stage/src/staging/acts-favours.js` (the second version's under the id with `_2`
behind it), the colleague who takes it badly gets the
corner picture (`stepCross()`, `sim/acts.js`), and what outlasts the scene stands
in `sim/favours.js`: the boss's red car is gone while he golfs, his chair stands
beside Müller's while he watches, Egon's stickers are on everything while he
counts. The week's film names both in the credits and in the cast, the end
screen in `EndFriends.svelte`.

## The excuses (8.2)

Whoever does not want to answer a scene opens a box with three cards
(`ExcuseView.svelte`), three of three different sorts. The forty sentences are
the recorded ones of `data_excuses.js` and stay word for word; the rest is new
and only stands on the screen (`data_alibis.js`): what the card is called, what
he then really does, what the house reports of it later and what he writes about
it in the evening.

`src/engine/excuses.js` is the rules alone, imported by the game, by both
simulators (`tools/excuse-bot.mjs`) and by `lint-data`: which sort each excuse
is, how many minutes it takes, and `BELIEFS`, who falls for what. Everybody has
one sort they love, two they swallow and two they doubt; the same sort twice to
the same person is known. In most scenes nobody of the seven stands in front of
him; in half of those somebody is within earshot (`EARSHOT`, `inEarshot()`), named
in the box, and it counts with them as it does with a listener. Never somebody the
scene speaks of, nor somebody who is out. `engine_excuses.js` is the way of one: the hand that
is dealt (`openExcuseModal()`, the same three until he takes one), the taking
(`takeExcuse()`, which goes through `resolveTerminal()` like any answer) and what
is left of it. `lies` and `fled` belong to the run and go through the nights of
a week; what he has learnt about a colleague is the career's
(`archive.believed`) and stands on the card in pencil.

**The scene is not solved.** It goes back into its pool, a third of those wait
for him (`owedScene()`), and every one of them has a line under its text the next
time (`fledLine()`). Later the ticker reports on it (`lieEcho()`), and most
evenings the diary owns up (`engine_diary.lieOf()`).

**The house plays it.** `stageExcuse()` tells the stage, `fleeAct()`
(`sim/acts.js`) lets him say it, has the listener take it by what they make of it
and run him off, and after `FLIGHT` seconds the excuse's own scene opens. Whoever
overhears it walks into the scene for that (`stage/tools/bench/flee.test.mjs`)
(`stage/src/staging/acts-excuses.js`, one of each of the forty, under
`excuse_<id>`).

## The company portal (8.2)

The browser on Müller's desk (`components/intranet/`, dressed by `portal.css` in
two sets of values, one for each look). Up to 8.2 it was seven dark pages that
said much the same on every visit; now it writes about the day.

Three files share the work. `src/engine/portal.js` is the rules without a word of
text, imported by the game, the linters and both simulators: which scene leads to
which article, when it stands there, how the comments arrive one after the
other, what a day's posts and its survey are, and what the forms are worth.
`src/engine/engine_portal.js` is the window and the booking. `intranet_pages.js`
puts a page together while it is drawn, so it follows a language switch.

**The words** are two pools: `data_intranet.js` (the fixed pages, the personnel
files, the feed) and `data_portal.js` (94 articles with a remark for every
answer, twelve stories in five parts, twenty surveys, sixty headlines, the directory, the rooms, the
search's lexicon). Every article has two voices: the company's, and the
colleagues' underneath, who say how it was.

**What he can do there:** one survey a day, one employee of the month a run, a room
for half an hour in which nobody looks for him, a ticket to himself, stars for the
meal, a search. All of it is `state.portal`, a field of the day; in a week the
night keeps the votes and empties what is once a day. The personnel file, still
behind its password, lists what he searched for, how he voted and what he pinned
up without approval.

**What goes on from day to day (8.3)** follows from where the career stands in its
turn, never from a die. `src/engine/sales.js` is the rules of the sales wall: a deal
a day that wants a word from Müller (`archive.deals`), a pilot on the next, and from
the third what his answer led to. Eight interviews take turns, the CEO in every
second one (`ASKED_TOO` in `portal.js` says who may be asked what beside the printed
questions), and so do twenty vacancies, four mottos of the canteen and eight
greetings of the start page. Behind the login lie four files (`HR_FILES`); Müller's
keeps the signed forms of the development talks (`archive.talks.log`). In a theme
week `themePages` puts a line over five of the pages, and `intranet_pages.js` does
the rest: wrong rooms, blacked-out deals, smaller portions, a status that is well.

## The theme weeks (8.3)

Every second week of the week mode is about something: a visit from headquarters,
an audit, a move, a savings week. `src/engine/themes.js` is the rules without a
word of text, imported by the game, the linters and the week simulator: which
theme comes, which four of its eight cases it hands out from Monday to Thursday,
the one rule it adds (`themed()`), and what becomes of each answer.
`theme_folder.js` puts the folder's sheets together as recipes,
`engine_themes.js` is the window and the wiring, `components/theme/` draws it.
A morning has one line about its new sheet (`SheetSlip.svelte`, both looks), which
opens the folder; the whole sheet lies there alone. `theme.opened` is the sheet that
lay on top when the folder was last open, so each new one brings the yellow mark back.

**A case is a chat** (`sq_visit_*`, `sq_audit_*`, `sq_move_*`, `sq_cuts_*` in
`data_sidequests.js`, marked with `theme`), so nothing of it needs a recording. The
first errand of the day is the case, on Friday one of the theme's two closing chats (`ends`),
so that it comes round with another ending. The sheets, the news and the closing lines are the
pool `data_weeks.js`; the portal and the board each have lines of their own for a
theme. `week.theme` lies in the week's save, `archive.themes` says how far the career
has got, and the end of the week carries the theme to the end screen.

## The development talk (8.3)

Every eight evenings or so Dr. Wichtig asks Müller in and goes through three of the
portal's articles with him. `src/engine/talk.js` is the rules without a word of
text: when it is due, which articles lie on the desk, what the three stances bring,
the twelve targets and how one is judged. `engine_talk.js` is the window and the booking,
`components/talk/` the desk and the form 12/B, `data_talk.js` the words. What Dr. Wichtig
says is read aloud sheet by sheet: `talkLines()` in `spoken.js` says which lines, for the
window, the engine and the recording alike.

**It is made of the diary's pages.** `buildDiary()` writes two things onto each page for
it: `s`, the articles that day brought, and `f`, the day in figures. So a talk is always
about what happened, a career from before 8.3 is asked in once it has written a few
new pages, and `archive.talks` only keeps what has been said already.

It comes the way Friday's meeting does, by the button of the first result past two
o'clock, and is booked in one go when it is signed, as the scene `talk_day`. What
follows from it: the job title on the time card and in the portal, the target on the
portal's self-service page, an entry in the diary, and an open account with whoever
was named.

## The desk at rest (8.3)

What the classic look shows while nothing happens. The words are the pool
`data_standby.js`: 42 notices of apps, and five lines for each way a day can end in
the week.

**The phone has a lock screen** (`src/engine/lockscreen.js`, `LockScreen.svelte`): the
time until he can go home, his steps, the last chat of the day and one notice of an app.
It works everything out from the day and draws no die. Nothing in it hints at what to do
next: which of the four actions comes is the player's whim.

**The panel's bar** has five places that are always there, and what he has found stands
behind them, mounted from `PanelDoors.svelte` at two places: `#panel-found` in the
classic look, `#panel-doors` in the middle of the pixel look's single row.

## The noticeboard (8.2)

Where the portal has the company's version, the board has everybody else's.
`src/engine/board.js` is the rules without a word of text: which answer leads to
which note, what hangs there in general, and in what order. Which notes hang
follows from the day, `state.answers` and where the career stands in its orders,
never from a die, so a page loaded again shows the same wall and the next run
another one (`src/engine/turn.js`, which the portal's posts, headlines and survey
go by as well). Only days that were begun are counted, and the stock is laid out so
that four weeks played to the end say nothing twice; the week suite holds it. `engine_board.js` opens it and books, and
`BoardView.svelte` lays the notes out in columns of its own; one component,
`components/board/Paper.svelte`, draws every kind of note.

**The words** are the pool `data_board.js`, 208 notes a language: 76 that follow an
answer, 76 that simply hang there, six quarrels that grow by a reply a day, twenty
lists with an empty line and thirty notes Müller can write himself.

**What he can do there**, each once a day: pin up a note of his own (honest, polite
or odd), fill the empty line of the list, tear off a slip. Each is answered later
in the day or overnight, on paper taped underneath. All of it is `state.board`, a
field of the day that the night hands on.

## The archive

`ArchiveView.svelte` is an evidence room since 8.1: a rack with the finds, a
case with the achievements, two time cards with the record, and beside them the
sheet for whatever was picked (`components/archive/`). It is laid out in pixels
of the drawing (`--c`), so the rack fits its window without scrolling; on a
phone it scrolls and the sheet comes up from below.

`archive.viewed` maps an id to the grade the player has looked at, and what
`newsIn()` (`engine/archive_news.js`) finds above it wears a mark. A second star
is news again. An archive from before 8.1 counts all it holds as looked at.

A label is narrow, so a word of twelve letters or more needs its break in
`components/archive/names.js`; the week suite names the one that has none.

## The backpack

`InventoryView.svelte` is an open backpack since 8.1 (`components/inventory/`),
and beside it lies `ItemSheet.svelte`: what the picked item does, whether it is
ready, use it or throw it away. The sheet has said it all, so it uses the item
without asking again (`askUseItem(id, true)`); the quick slots open the same
facts alone, as `ItemConfirm.svelte`. `Sheet.svelte` is the paper it shares with
the archive. What an item moves hangs as a band under its picture
(`ItemValues.svelte`), read off `use` and `passive` by `engine/item_values.js`;
`use.desc` is the joke beside it and carries no number. Markus' cupboard shows
the same values, small. The bag is light grey cloth with a compartment for every thing and
petrol where the trophies are; its colours stand on `.bag`, for the drawing and
for the boxes a phone has instead.

## The leaderboards (Steam)

Three Steam boards per mode, one per level, and an "All" tab that merges them
in the game; the window switches between the day and the week like the
worldwide statistics do, and remembers the choice with them (`KEYS.statsTab`). One board
for everything would fill from the top with the easy level: `npm run
sim:week` has a sensible player finishing 83 % of the rested weeks and 27 %
of the hardest. `engine/leaderboard.js` is pure - score, detail values, the
merge - so the tests hold it without a game around it.

The day boards came in 7.1. Until then only a week was scored, and a player
who had played the day mode - the first one the start screen offers - found
the leaderboard empty and took it for broken.

**The score is minutes first.** One point per working minute survived (510
for a day, 2,550 for the week), and a finished run earns up to 300 more for a
calm ending: little aggro, little boss radar, few open tickets. A failed run
is held below its minutes, so it never outranks a finished one. A day is
written in the week's layout, as a week of one day.

**The detail values are a wire format.** Steam keeps up to 64 int32 per entry
and hands them back by position, so a position never changes its meaning: a
new field goes on the end, with a new `FORMAT`, and `decodeDetails()` keeps
reading the old one. `encodeDetails()` writes one value more than the layout
needs, because steamworks-ffi-node (up to 0.13.0) reads the details back with a koffi
call whose last argument is a length rather than an index and loses the final
value (corrected in 0.13.1); `normalizeDetails()` reads either shape, and the
padding stays for the older versions of the game that still read these rows.

**Two paths end a week** - `finishWeek()` and the Friday gala in
`engine_events` - and both call `submitWeekScore()` before `endWeek()`
empties what it reads. **Two end a day of the day mode** - `finishGame()`
and the gala that follows a day - and both call `submitDayScore()`. All of
it lives in `engine_scores.js`. `electron/main.cjs` keeps its own list of the
six board names, each with its ceiling, because it cannot import from
`src/`; the week suite holds the two together.

**The window's size is the shell's** (`electron/window.cjs`): full screen, or
one of a few fixed sizes that fit the screen. The page asks through
`platform.windowMode()`, the display settings show the answer, and the choice is
kept in `window.json` beside the save rather than in it, because the save
travels to the player's other machines. In a browser the answer is null and the
row never appears.

**The Steamworks SDK is not in the repository.** steamworks-ffi-node loads
`steamworks_sdk/redistributable_bin/` from beside the app, and Valve's licence
keeps those binaries out of npm and out of a public repository. Without them,
or without a running Steam, the desktop build starts standalone - like the web
build, leaderboards included.

## Overlays

All twenty-one full-screen windows are switched through the same three functions in
`engine_ui.js`: `showOverlay()`, `hideOverlay()`, `isOverlayOpen()`. Open means:
the class `hidden` is absent.

This is not a question of style. Up to 4.1 the intro and the day selection ran
through `style.display`, and an inline style masks the class without removing
it — the day selection kept its `hidden` while it was visible, and every check
of "is the window open?" answered no. Switch a window any other way than through
these three functions and you build the same bug again.

`STARTUP_OVERLAYS` groups the three windows that stand in front of the game: the
intro, the question about an interrupted day, the day selection. As long as one
of them is up, the game does not run — keys do nothing, Escape closes nothing,
the day cannot be restarted.

### The page behind the window

Windows can sit on top of one another: the key bindings over the settings,
"Use it?" over the backpack. The scroll lock is therefore not a yes/no affair
but a set of named holders — `lockScroll(name)` and `releaseScroll(name)`. The
page is released when the last one lets go.

A counter would do the same, until it slipped out of step once; after that the
page is either locked forever or scrolls behind an open dialogue. With a set,
locking twice has no consequence, and a release by the wrong party changes
nothing.

`showOverlay` and `hideOverlay` handle this as well. Touch the body by hand and
you defeat the bookkeeping. Two exceptions deliberately do not lock and are
opened with `showOverlay(el, false)`: the noticeboard, which should stay
scrollable on a phone, and the tutorial pointer, which is not a window at all.

None of this is visible above 1024 px — beyond that `app.css` keeps the body
still anyway. Bugs in this area do not show up on a desktop.

### The trap in the nested `ui` object

In `engine_ui.js` there is a second, nested `ui` object under `ui:` for export
and import. It is called as `engine.ui.openExportModal()`, so `this` there points
at that inner object and not at the engine. Write `this.showOverlay()` from
there and you are calling `undefined`.

That was exactly the case for two versions: export and import threw on click,
the global error catcher swallowed it, and for the player nothing happened. From
inside the inner object the engine is reached through `engine.`.

## How the shell and the tutorial reach the engine (6.1)

Two places where markup and engine meet, and both used to meet through a
global.

**A button names an intent, it does not carry code.** `index.html` held 66
inline `onclick` handlers until 6.1. Now a button carries
`data-action="openTeam"`, an argument in `data-arg`, and `src/actions.js` holds
the table one delegated listener resolves against. Nothing is evaluated: a name
that is not in the table does nothing and says so in the console. `lint-i18n`
holds every mark against the table in both directions — including marks built at
runtime, which is how the closing screen's button is made — and rejects built
`onclick` outright.

**The engine tells, the tutorial listens.** `tutorial.js` used to overwrite
seven engine methods and never put them back. `engine/engine_hooks.js` gives the
engine an observer list in the shape `onLanguageChange()` already had: `on()`
returns the way to stop, `emit()` says what happened, and the six names in
`ENGINE_EVENTS` are declared so a typo throws.

One of the seven was never a notification. `askUseItem` has to be able to say
NO — at step 8 the lesson refuses every item but the doughnut — so the veto is
its own thing: `setItemGuard()` / `allowsItem()`. A listener list would have
swallowed the refusal with nothing failing.

The engine reads `engine.lesson`, which the tutorial registers itself in at
load. That is what opened the import circle: `tutorial.js → engine.js` is a
line, and no global is left.

## The pixel stage

`stage/` draws the IT floor of GlobalCorp as it lives: the desks, the coffee
machine, the scene of the event that is open, the faces an answer leaves, and
the traces a decision leaves for the rest of the week. It is a separate
program with its own benches (`stage/tools/`, run from `stage/`) and its own
director page (`stage/index.html`); it reads the game's data trees to hold its
lines against them, and it never writes to the game. `node tools/bench/all.mjs`
runs every bench, several at once and at the lowest priority, with each one's
output in `stage/tools/work/bench/`.

The game reaches it through one module, `src/engine/engine_stage.js`, spread
into the engine like the others. It loads `stage/src/embed.js` with a dynamic
import the first time the stage is wanted, so the build makes it a chunk of its
own and a phone, or a player who has switched it off, never downloads it. Until it
has loaded, every call in the bridge does nothing.

The bridge tells the stage what happened, by id only: a new morning, an event
opening (with its pool, character and station), the option or result taken
with its numbers, the terminal going idle, a mail arriving, answered, run out
or closed, the three bars and the tickets, GlobalCorp FM on air, the end of the
day, a language switch. The stage keeps its own clock. Once the player goes on
from a result, the minutes it cost pass in the dark of one cut (`leapStage`),
and everybody stands where they are by then; so the stage follows the clock
without listening to it. Nothing of it goes into a save; a restored day starts
the stage where the game stands.

**Two looks, one game.** `state.stageEnabled` is the switch (Display tab,
`KEYS.stage`), `state.stageLive` says which look is on screen. With the stage
on, which is the default (`STAGE_RELEASED`), it fills the window and the
interface stands on it; switched off, or in a window of 1024 px or less, the
classic look stands there unchanged (`stageFits`). The tutorial runs in either:
its bubble finds its button by id and waits until the stage has hung it up
(`pointAt`), and a look that changes under it points anew (`relook`). The scene components (`EventView`,
`ResultView`, `MorningView`, `StatsHeader`, `ActionBar`, `EmailView`) work
their values out once and hand them to a twin in `src/components/stage/`. `src/stage.css` puts
the containers of `index.html` where the pixel look wants them, by their ids
and only under `body.stage-live`. Its letters are our own drawing
(`tools/make-pixel-font.mjs`). The windows have no twin: the same markup takes
one frame from there, through `.neon-box` inside a dialog. Notebook, noticeboard,
intranet and chronicle keep their own material.

**What a wall may say.** Four notes in the house carry a code an event tells in
passing and another one asks for later. In the game each hangs there only once
its event has told it (`stage/src/sim/known.js`); the director page shows them
all. And where a text has a room empty, its staging line says `empty`, and
whoever is not in the scene is not drawn in there. `stage/tools/bench/known.test.mjs`
holds both.

**What an event tells, in three tables**, all written from the event's text and
read by `stage/src/sim/acts.js`: `staging/acts-*.js` (a script of its own),
`staging/comes.js` (who comes in with an answer, or stands there from the start
without being of the cast) and `staging/displays.js` (what the coffee machine,
the racks, Müller's monitor and, by `desks`, everybody else's show meanwhile).
Müller's face at an answer comes out of its numbers (`sim/reactions.js`);
`staging/faces.js` names it where the text says something else.
Where no event has a say, the
monitors of the house run programs of `art/screens.js`, worked out from the
desk, the day and the minute alone. `acts.test.mjs` and `comes.test.mjs` in
`stage/tools/bench/` play every line.

In the other direction the stage reports two things: where on the screen the
coffee machine, the lift, the stairs, Müller's desk and the two doors are while
the camera rests (`state.stageHome`, where `StageSigns` lays its buttons, folded
down to their keys after the day's first action), and what the camera is over while the player looks around (`state.stageWatching`,
`StageWatch`); whoever is followed takes the camera along in the lift and on
the stairs, and the bar says which door they are behind. The game's clock
stands meanwhile and a mail waits.

Between two scenes the game's clock stands, and people get on with their day
all the same: `stage/src/sim/everyday.js` has them look at their phones, fetch
coffee, talk and go to the toilet, with dice of its own. It runs in the game
only, so the stage's recorded days never see it.

**Things that happen to the house** (`stage/src/sim/goings.js`, drawn by
`render/goings.js`), on the same terms: in the game only, with dice of their
own, and never while a scene stands. Once a morning a parcel van backs up to
the door, the driver brings two to four parcels to the desk and Gabi signs;
she takes them to her corner, and Egon later puts one down beside a desk on
each floor. Dr. Wichtig putts on his green, and now and then somebody gets a
visitor, who asks at the desk, waits on the bench and is fetched. On a dry
day Egon eats his sandwich on the roof bench at lunch and throws the crusts:
pigeons come down onto the deck, peck and fly off once he has gone (`FEED`,
`BIRD`); it is the one thing of the house that reads the sky. The
decisions follow the frame (`tickGoings`) and the walking the house's step
(`stepGoings`), so a leap or a jump begins none. A scene on a floor winds up
what plays there (`endGoingsOn`), and the end of the day all of it.
`stage/tools/bench/goings.test.mjs` holds each.

**What the day left** (`stage/src/traces/lines/days.js`, `MARK_DAYS`). Most
traces follow a story flag across days; a day's line follows an answer until
the evening and needs no flag, so it names its answers itself (`by`: the event
and the option's index, a result's name, or `'*'` for any). It is a thing at a
place - the digger and its trench, the paper on the cupboard and the dark
coffee machine, Sabine's cake on the kitchen table - something worn, or
something a person does (`does`). What they do is `stage/src/sim/noticing.js`,
on the goings' terms: Müller coughs or runs for the toilet, Egon looks in at
the burnt rack, the boss visits his koi, Gabi phones from the meeting room
nobody came to, noses wrinkle near the garlic. Whoever goes for a coffee while
the plug is out turns round at the machine (`withoutCoffee` in
`sim/everyday.js`). A line may carry a second thing elsewhere (`also`: the koi
in the barrel and the empty tank upstairs), and a thing may borrow a drawing
of the scenes (`asScript` in `art/things.js`), so what stands after a scene is
what the scene showed. `marks.test.mjs` and `noticing.test.mjs` hold both
halves. The gala's answers leave their mess the same way, until the lights
go: beer and a blue puddle at the bar, the champagne on the boss's card,
Chantal's drink, the chocolate fountain run over, the ketchup, the flood
under the washroom door. A day's line always shows; it fills the room's
share of `ROOM_MARKS`, so older lines give way, but is never left out itself.

**What Müller has, and how he is.** The bridge also hands over the ids in the
backpack and the reputation by name. The quest items stand at his desk, on
the wall behind it and on the window sill (`stage/src/art/trophies.js`, keyed
by item id). `stage/src/sim/bars.js` turns the bars into the house: mugs pile
up on the desk with laziness, one at a time and gone by morning, and at high
aggro whoever passes his place walks round it along the front (`berth`, a
hook in `life.js` that only the game sets). In passing, colleagues show what
they think of him (`inPassing` in `sim/noticing.js`). `desk.test.mjs` holds
the places against everything a decision can leave on the IT floor.

**What the station and the sky bring in.** The bridge sends the id of the
spot on air with the radio, and `heardOnAir` (`sim/noticing.js`, a hook the
game alone sets) puts what a spot announces into the house: GlobalCorp FM's
cake stands on the kitchen table with two pieces gone, and the IT floor goes
for the rest. A rainy day leaves puddles on the car park and umbrellas by the
way in (`stage/src/art/wet.js`), drawn only, like the weather; `wet.test.mjs`
holds them clear of the furniture and of every trace on the ground floor.

**The tracks people carry in.** Whoever comes off the wet car park leaves a
print where a foot really lands, in the sole of their own shoes
(`stage/src/sim/tracks.js`: `SHOE`, `CARE`): mud by the door, then only water,
a few wet ones out of the lift upstairs. Water dries by the game's clock, mud
stays until a mop has been over it - any mop in anybody's hands. Mopped tiles
are damp for a while, and whoever crosses them has wet soles again. Egon comes
up for the mud (`mud` in `stage/src/lives/egon.js`), leans on the mop and
catches the first to walk across; the house cat comes in out of the rain and
leaves her paws (`cat_in`, `stage/src/sim/moments.js`). `stage/src/render/tracks.js`
paints each floor's onto one sheet; `tracks.test.mjs` plays all of it.

**Snow.** In December, January and February some of the grey and the rainy
days have snow instead (`snowsOn`, `stage/src/sim/weather.js`), and what the
morning screen says about the sky goes before it. `stage/src/sim/snow.js`
knows how deep it lies by the clock, on each kind of day (`COURSE`): a dusting
on the first morning and a blanket by noon, three deep with icicles after two
days of it, melting under rain. On a deep morning Egon shovels a path to the
cars (`snow` in `stage/src/lives/egon.js`); on a day with enough of it Lena and
Torben build one of three snowmen after lunch (`stage/src/lives/snowman.js`),
who melts through the afternoon. `stage/src/sim/snowprints.js` keeps what feet,
paws and wheels leave in it until it is snowed over. `stage/src/art/snow.js`
paints, `stage/src/render/snow.js` puts it into the picture: two sheets for
the ground, the flakes as tiles. The town, the windows and whoever drives by
get their white where they are painted. `snow.test.mjs` plays all of it.

**The thunderstorm.** Some of the days that begin with rain bring one after
noon, mostly in summer, unless the morning screen speaks of a drizzle.
`stage/src/sim/storm.js` says when, how near it stands and when it flashes:
far off the clouds light up, near there is a bolt behind the town, and once at
most the mast on the roof is hit and the house is dark for some seconds.
`stage/src/sim/shelter.js` is what the house does about it, Egon sees to the
fuse (`outage` in `stage/src/lives/egon.js`), and nobody goes out on the roof
(`stage/src/sim/broken.js`). `stage/src/render/storm.js` draws the flash, its
light through the windows and the dark. The thunder is synthesised
(`SKY_VOICES`, `src/engine/engine_audio.js`) and gives way to every voice and
window (`stageSounded`, `src/engine/engine_stage.js`). `storm.test.mjs` plays
all of it.

**The time of the year.** `stage/src/sim/season.js` knows which month it is out
there: the one a text names, else the one the game began its day with. Three
trees stand behind the car park's wall (`stage/src/art/trees.js`), in bud, in
blossom, green, gold or bare, and so do the ones in the windows' town. What
they let fall lies on the asphalt (`stage/src/sim/leaves.js`): petals in April,
leaves from September on. In October and November Egon sweeps them into a heap
(`stage/src/lives/leaves.js`), and it never lasts: Lena jumps in, the house cat
hides in it or a gust takes it, on a Wednesday the boss drives through what he
has swept up again. From June to August three fans stand in the offices
(`stage/src/sim/fans.js`), the one between Müller and Kevin fought over.
`stage/src/render/season.js` draws it, `stage/src/art/leaves.js` paints, and
`season.test.mjs` plays all of it and reads the texts for months and cold
rooms.

**What a day leaves on the desks.** `stage/src/sim/desk.js` counts it: a note on
Müller's monitor for every open ticket, a ring on his pad for every coffee, and
everybody's waste paper by the hour. A ticket solved is a note peeled off,
crumpled and thrown over the shoulder at the basket between his desk and
Kevin's. Kevin throws cans, the whiteboard keeps the count, and Egon empties the
basket in the afternoon (`basket` in `stage/src/lives/egon.js`), unless Müller
has fallen out with him. `stage/src/render/desk.js` draws it,
`stage/src/art/desk.js` paints. `clutter.test.mjs` plays all of it and holds
every piece against whatever a decision can leave on the same spot
(`stage/tools/bench/forms.mjs`, shared with `desk.test.mjs`).

**Three things to come across.** Hubert, the ficus in the second floor's
corridor, wilts over the week (`stage/src/sim/hubert.js`) unless the player
clicks him: then Müller comes with the can, and whoever keeps it up has a tree.
He turns away when two talk about him, and Egon carries his can past him to the
plastic one. Kevin's paper plane (`stage/src/sim/paperplane.js`) goes into the
IT office's lamp on Monday, Egon's ladder is too short for it on Wednesday, and
on Friday it comes down on the boss's car. A rubber duck
(`stage/src/sim/duck.js`) sits somewhere else every day and squeaks; found on
five days, she has three ducklings on Müller's windowsill. The days are the
career's (`stageKept()` in `engine_stage.js`). `stage/src/render/finds.js` draws
and finds them, `stage/src/art/finds.js` paints, and `finds.test.mjs` plays all
of it.

**The evening behind the time card.** A day that ends at half past four or later
goes on behind its card (`stage/src/sim/evening.js`): everybody goes home, a
room's light goes out once nobody needs it, Frau Elster looks twice whether hers
is off, and Egon makes his round with the torch
(`stage/src/render/evening.js` lights it). Sales stays lit. The camera glides
along the house (`stageEvening()` in `stage/src/embed.js`), and a button puts the
card away (`stageEveningOn()` in `engine_stage.js`). The start screen stands at
the hour of whoever sits before it: whoever has gone home by then has gone, and
at night only sales is lit. `evening.test.mjs` plays four evenings and the
hours.

**A cold, and a fly.** One winter week in three somebody comes in with a cold
(`stage/src/sim/cold.js`): Kevin on Monday, half the floor by Friday, and then
the boss. Click whoever has it while looking around, and Müller blesses them.
Frau Elster sticks a line on the floor on Wednesday, Gabi makes tea on Thursday.
On one summer day in three a fly has got in (`stage/src/sim/fly.js`): she
goes through the house by the clock, sits on people, and leaves by the IT
office's window. `stage/src/render/cold.js` and `render/fly.js` draw them,
`stage/src/art/cold.js` paints, `cold.test.mjs` and `fly.test.mjs` play both.

**The morning and the start screen.** While the boot lines run and the morning
screen stands there, Müller comes to work (`stage/src/sim/arrival.js`): from
his car past Gabi to the time clock, and up in the lift. The morning screen
puts his card in (`stageClockIn`). Whoever goes on before he is at his desk
passes the rest in the dark. How he comes is `stage/src/sim/coming.js`, the
game's only: by car, by bus, by bike, on foot or with the car already there,
each once in five mornings, in the manner of the mood the morning screen will
show (`comingMood()` draws it before he sets off) and under an umbrella in the
rain. `stage/src/render/coming.js` draws what he comes with, and
`coming.test.mjs` plays every way in every mood and weather. On Monday, Wednesday and Friday the cleaner is
still mopping the way in (`stage/src/sim/mopping.js`): Müller walks across the
wet tiles, the cleaner glares, goes over his prints once more and goes home
with the bucket. The figure is the walk-on of the cleaner's evening round,
lent for the morning; the floor is drawn from `mopView()` by
`stage/src/art/wet.js`, and `arrival.test.mjs` plays it. Behind the start screen the house lives on a
bright morning of its own (`frontStage`, `body.stage-front`), which the first
day replaces.

**Things that answer a poke.** While the player looks around, a click on a
thing of the house makes it answer for a moment (`stage/src/render/pokes.js`):
the water cooler bubbles, the coffee machine hisses and puts a word on its
display, the fridge opens, the printer prints or will not, the old copier
makes a black copy, the koi dart, a rack's lights panic and H.A.L.G.E.R.D.'s
lens looks back, the time clock shows the minute, Müller's car blinks and
puts its headlights on, the boss's honks, a plant drops a leaf, and the old
snack machine at the back of the third floor rings under a knock on its glass
(every fourth knock, what is stuck in C4 slides and catches again). The stage
hands back the name of a sound, which the game plays from `STAGE_VOICES` in
`src/engine/engine_audio.js`. `stageHit()` looks for a thing only while the
player watches, and after the people; nothing of it draws a die or writes the
world. `stage/tools/bench/pokes.test.mjs` holds the sounds against the game's,
the IT floor's things against the colours `art/rooms.js` paints there, the
snack machine against its place in `RENO` (`art/floors.js`) and the plants
against the floors' pots. The machine's coils stand in `SNACK`
(`art/furniture.js`), which the paint and the poke both read; what lies on them
follows the window of `src/components/VendingView.svelte`.

What a theme week leaves standing answers as well while it stands
(`stage/src/render/pokes-theme.js`): a hen flutters up and lays an egg, the
cock crows, the fish sings, the pinball machine tilts, the pool goes over, one
of sixty gnomes hops, the robot is sorry. What hops or sings is drawn by the
thing itself, which asks `themeLook()`; `theme.test.mjs` holds them.

The rooms that had nothing but a plant have theirs in
`stage/src/render/pokes-rooms.js`: the anteroom's landscape hangs crooked and
comes off its nail (there is a safe behind it), its cabinet lets golf balls
out, the boss's portrait winks, his VISION goes out of focus; the employee of
the month is replaced, a card on Torben's board is sent back, FAIL FAST falls
fast, paper flies at his hoop; the third floor's network goes down, its two
bins swap a bag; in the IT office a letter of the whiteboard is wiped, a poke
is a ticket, the cable drawer swells and the radiator goes from five to two;
the neon sign of marketing keeps a word of its own (`sign.mindset_left`), the
softbox flashes, the award loses its seal and room 1.14 turns its light off
(`ROOM_114.dark`, `render/house.js`). The lift's button lights on every floor
and is dead while the lift is out of order (`elevBroken()`). What both files
share, who looks round and what a display spells, is `render/poke-help.js`.

**The roof.** `stage/src/render/roof.js` draws what the roof shows of the day:
the GlobalCorp sign lights up outside the day, its second O stuttering and
going out on hashes of the clock (`SIGN_FLICKER`, no die), and the aerial
blinks red at night and sends rings while a spot is on air (`W.radio`). The
sign's numbers stand once, in `SIGN` (`art/building.js`), and the machines'
and the mast's in `ROOF` (`art/floors.js`); the paint and the pokes both read
them. Poked, the aerial crackles, a machine starts its fan (not the one the
pigeons sit on) and the ashtray smoulders. Bernd and Jürgen go up for a smoke
twice a day, rounds of `sim/guests.js` that take drags (`smokes`, `puffs()`).
Looking around, the camera stands `ROOF_SKY` higher over the roof
(`src/embed.js`), so the sign is in the picture; `pokes.test.mjs` holds that,
the sign, the rings and the machines against their colours.

**The street and the signs of life.** `stage/src/render/street.js` sends
cars, taxis, now and then the police, the city's bus (line 8) and cyclists
past the back of the car park, behind its low wall: more on the way in and
home, few at night, with their lamps lit in the dark and in the light pass.
`stage/src/art/lived.js` has a cup steam while somebody sits at it over a
fresh coffee, the canteen's dishes steam at lunch, the basement corridor's
tube stutter (its light with it) and the IT floor's water cooler gulp. All of
it is read off the clock with `slotOf()`, never off a die, and drawn in the
game only (`LIVED.on`, set in `mountStage`), so the recorded pages keep their
pixels. The street is cut away where the painter put the wall, the pillars,
the lamp and the reserved sign (`IN_FRONT`); `stage/tools/bench/lived.test.mjs`
holds those numbers against `art/floors.js` and `art/furniture.js`.

**Out past the car park.** Who comes from outside or goes home does it past
the edge of the picture: the drive and its low wall go on beyond the last
pillar (`art/building.js drive()`), and lift B's steel is drawn once more over
whoever goes by behind it (`hoistFrame`, `render/house.js drawHoist`). The end
of the way is `OUTSIDE` in `sim/places.js`; the game moves it out
(`throughTheGate()`), the recorded days keep it just past the wall. A script
sends somebody out with `@980,… hide`. `gate.test.mjs` plays three days for it.

**What a picture costs.** Up to the audit before 8.0 every figure was painted
pixel by pixel in every frame: 13,500 calls for a quiet office, 17,300 for the
car park, at whatever rate the monitor asked. Now a sheet of a figure (a head,
its hair, a torso) is painted once per palette and side and put down whole
(`SHEETS`, `sheetOf()` in `stage/src/art/sprites.js`); the IT floor is painted
only for a picture that shows it (`itFloor()` in `render/live.js`); a monitor
over 75 Hz gets every second or fourth frame, and while nothing travels
through the picture 60 Hz gets every second one (`PACE` in `core/frame.js`,
`stageTravels()` in `embed.js`); and the wall in a shining floor is copied ten
times a second (`STRIP` in `render/gloss.js`). All of it in the game only.
`sheets.test.mjs` compares both ways of painting pixel by pixel, for everybody
in every pose; `cost.test.mjs` counts the calls and the pictures.

**The player may turn it down** (Settings, Display, Graphics quality).
`DETAILS` in `core/frame.js` holds the two levels ('light' is what the page calls Low), `stageDetail()` in `embed.js`
puts one on: full draws at most 2560 pixels across, light 1280, every second
picture and no gloss; the browser scales the canvas up to the window.

**Every window has a view of its own** (`stage/src/art/town.js`). There is one
town, laid out along the house; a window shows the stretch of it that lies
before it, from the height of its floor: the houses behind the courtyard in the
canteen, the street from the first floor on, the roofs from the fifth.
`windowAt()` therefore takes the floor, and `town.test.mjs` fails on a window
without one, on two windows with the same view and on a pixel outside the glass.

**How people show what they feel** (`stage/src/art/moods.js`). A script says
`cheer`, `yell`, `cross`, `thumbs` ... and up to 8.0 that was one picture for
everybody, so two angry people shook the same fist in step. Every such pose
(`POSE_MOVES`) and every bubble or mood over idle hands (`MOOD_MOVES`) has
several moves, each a function of the seconds since it began: where the hands
go, and what the head, the feet and the legs do along with it. Everybody has
their own favourites (`STYLE`), takes the next one the next time (`DONE`) and
never the one somebody near them is making. `up` marks a move that needs legs,
`free` one that needs both hands; sitters and people holding something get the
others. Drawn only and in the game only (`MOODS.on`), without a die:
`moods.test.mjs` holds the tables, `acts.test.mjs` looks at every pair in every
scene.

**Whose hands go where** (`stage/src/art/hands.js`). A pose says where a hand
is; up to 8.1 it was there in the next picture, and so was whatever it held. In
the game the arm travels, and a thing is fetched from where it is kept
(`COMES_FROM`): the phone out of the pocket, a letter out of the jacket, a box
off the floor with bent knees. Between two people who stand together it goes
from hand to hand. Drawn only (`HANDS.on`), kept by figure and forgotten after a
cut; `hands.test.mjs` holds that no hand jumps and that each arrives at the pose
itself.

**What the talk is about** (`stage/src/sim/topics.js`, drawn by
`stage/src/render/topics.js`, painted by `stage/src/art/topics.js`). Whoever
speaks now and then has a bubble with a picture of the subject: in a scene the
one `src/engine/motifs.js` names, which the bridge hands over with the event
(`about`), on an ordinary day something they always have on their mind
(`ON_THEIR_MIND`). In a call's corner it hangs beside the head, and a caller
nobody sees has one with a jagged edge out of the receiver. One at a time, never
with a feeling. `topics.test.mjs` plays every sixth scene, `--all` every one.

**How Müller sits through a call** (`stage/src/staging/phone.js`). The calls are
sorted by their text (shouted, long, grave, hushed, looked up meanwhile), and
each list has its manners: the receiver away from the ear, small circles on the
pad, the cord round a finger. `sim/acts.js` (`onThePhone()`) picks one while the
script has nothing for him, never the same twice running; the scripts in
`acts-calls.js` ask for one by name. `phone.test.mjs` holds the lists and that no
manner outlives its call.

**Not My Department.** A poke the house answers (a sound came back) reports
its floor to `engine_stage.stagePoked()`, which keeps the floors in
`archive.pokedFloors` across days and machines; all eight (`STAGE_FLOORS`,
held against the stage's `FLOORS` by the week suite) earn `ach_department`.
Steamworks knows it as index 27, appended in `tools/make-steam-achievements.mjs`.

**The room sound (8.0).** While the player looks around, the picture is heard.
`stage/src/render/ears.js` says what the camera hears, by ids: each drawn room
has a kind (`ROOM_KIND`), each kind a mix of eight **beds** (air, hum,
servers, fridge, buzz, wind, traffic, rain) and at most one **texture**
(office, canteen, kitchen, workshop, roof) as full as the room is of people
(`crowd`). A room counts by its share of the picture, so three rooms are no
louder than one; the night quietens the town and the empty rooms, the rain is
loud on the roof and the car park and faint at the windows, the basement's
tube buzzes only while it is lit, and the cars behind the car park are heard
where they are, panned, with a little pitch coming and going. It reads the
clock and the same lists the picture is drawn from, and draws no die.

The game asks it five times a second (`stageEars()`, `engine_ambience.js`)
and plays it: the beds are synthesised (`ambience_voices.js`, no files, every
bed levelled to `BED_LUFS` by its measured `BED_TRIM`), a texture is a bought
loop that is played only once its file is in `ambience_files.js`. The room
takes the effects slider and switch, steps back to half under GlobalCorp FM
and under the narrator, and is silent behind a window, a mail and a hidden
tab; the band ducks to `DUCK.watching` while it plays, except at the gala,
where the band is the hall. Watching ends, the room fades and its graph is
taken down after `AMBIENCE_LINGER_MS`. `stage/tools/bench/ears.test.mjs`
holds the stage's half, the week suite the game's.

**The day's film (8.1).** After a day survived, the interface slides away and
the house shows the day once more: the answer that went best, the one that went
worst, what is left of it all, and the lights go out; then the day's window
comes. `src/engine/engine_film.js` picks the scenes (`filmPicks()`: the least
and the most aggro and radar), has the words and the music and decides when it
runs (`filmWanted()`); `stage/src/film.js` is the picture. Nothing in it is
recorded: the stage plays the day again, answer by answer at its own minute, in
the dark before each cut, so what stands in the house at the end is what the
day put there. That is what the third element of `state.answers` is for, the
minute an answer was given at; one without it (a day begun before 8.1) is left
out.

The day is booked, scored and cleared before the first picture, so a page
closed in the middle loses nothing. Space, Escape and the button lead straight
to the window, as do a hidden tab, a window grown narrow and a picture that
does not come (`filmDue()`). `state.film` is what is shown while it runs, and
`windowOverTerminal()` is true for it. The switch is "End-of-day film" in the
Display tab (pixel look only); the button "Watch the film" in the day's window
stays when it is off, and is there after a lost day too.

**The week's film (8.1)** comes after every week, won, lost or ended at the
gala: a moment of each day (`weekPicks()`), the worst of the week in slow
motion while the band is silent and the room is heard, the seven colleagues
with what they think of the player, sorted from the least to the most, and
the credits beside the one lit window. A lost week halts at the answer it ended
with and has neither cast nor Miller at his desk. The reel (`filmReelOf()`) is a
list of days, each with what it began with, and what comes after them; the
week itself is cleared by then, so its numbers come with the end the window
shows. The credits are a pool of their own (`data_credits.js`, both trees):
`filmCredits()` takes a line for what was answered this week, one for whoever did
him a favour or settled an account (from two on they have a page of their own),
crew for the rest, the week's figures and the closing line for how it ended. How a colleague
stands is named in `src/engine/standing.js`, for the team window as well.

It is cut to the last bars of `day_3`: `FILM_MUSIC` counts back from the bar
the piece ends with, `FILM_BAR` is a bar on the stage's side, and the week
suite holds the two together. `stage/tools/bench/film.test.mjs` holds the cuts
(dark for the eighth before one, for a quarter where the house has more than two
hours to go; in a week the words come first and the picture with the next
beat), the camera, what is left, each day of the week as it was, the slow
motion, the cast and the evening after every way of leaving.

**Müller drunk.** After the whisky with Bernd or the rum cake,
`drunkEndTime` stands an hour past the drinking, and `drunkLevel()`
(`src/engine/engine_ui.js`) falls from 1 to 0 over that hour. The classic
look blurs the terminal, the phone and the mail (`drunkBlur()`); the pixel
look keeps the words sharp, since the narrator reads them, and the bridge
tells the stage how drunk instead (`stageValues`, with the screen shake
setting; the value stands in `stage/src/core/drunk.js`, which imports
nothing). `stage/src/render/drunk.js` sways the whole picture and lays a
second one over it, and leans and hiccups Müller, drawn only and off the
clock; the game sets its three hooks in `mountStage`, so the recorded days
never see them. Without screen shake, or with the system asking for reduced
motion, the picture holds still and only Müller staggers.
`stage/tools/bench/drunk.test.mjs` holds the stage's half, the week suite
the bridge's.

**What an event tells is played.** While an event stands on the screen, its
script runs behind it: the excavator comes for the hole, the raccoon sits on
the switch, the rack leans. `stage/src/staging/acts-*.js` holds one line per
event - who walks where and does what, the things and strangers it brings, and
a part of its own for an answer; `stage/src/sim/acts.js` plays them and says how
a line is read, `stage/src/art/site.js` and `effects.js` draw what is not
furniture. An event without a line still lives: whoever is in it talks in turns,
looks about and paces. `stage/tools/bench/acts.test.mjs` plays every script with
every answer, or with `'call_'` only those whose ids begin that way.

**Every call has a script** (`acts-calls.js`). Müller is in the picture, whoever
rings is in its corner (`SCENE.line`, `drawInset()`), so the corner's window has
to hold what is played there, in height as well as in width; the bench measures
both. A caller who is nobody of the house (`art/voices.js`) sits at a desk of
the house, and an extra that `rings` or `owns` it has it alone: whoever works
there is not drawn until they are a few steps away.

**Floors that shine** (`stage/src/render/gloss.js`): the wall and whoever stands
on a polished floor, upside down and faint, and a bloom around what is bright.
A reflection fades downwards. In the game only, like everything behind a flag in
`mountStage()`.

**Sun, shadows, desks and winter clothes** (8.3, the game only): `render/sun.js`
lets the sun in through every window, `art/shade.js` puts a shadow under the
furniture, `art/own.js` something of their own on the colleagues' desks, and
`render/winter.js` a scarf and a cap on whoever goes out in winter. Benches:
`light`, `own`, `winter`.

`STAGE_RELEASED` in the bridge decides the default for a player who never
touched the switch.

## What deliberately does not live in components

The **positioning of the tutorial pointer** in `tutorial.js` measures with
`getBoundingClientRect()` where an element actually ended up — that can only
happen against the rendered document.

The tutorial's **glow rings** act on elements of several components. Going
through the state would mean each of them has to know about the tutorial. With
`ActionBar` it would be harmful as well: the component deliberately keeps
nothing state-dependent in the `class` attribute, because Svelte would otherwise
rewrite it on every change and remove the rings.

## Language in the repository

| What | Language |
|---|---|
| Code, comments, identifiers, file names | **English**, without exception |
| Game texts | **German and English** — `src/data/de/` is the source, `src/data/en/` the version beside it |
| Interface strings | both, in `src/i18n/de.js` and `en.js` |
| Documentation (`README`, `STRUCTURE`, `EVENTS`, `TOOLS`, `changelog`) | **English** |
| Tool output (linters, simulators, reports) | **English** since 6.1 — see below |
| Commit messages | **English** since 6.0, format `type(scope): description` |

The game is set in a German office, and writing starts in German — the German
tree is the source, the English one the translation. Commit messages went English
with 6.0, because they stand on GitHub next to the code and the documentation;
commits from before that stay as they are.

**Everything under `tools/` followed with 6.1**, including what the tools print:
comments, test names, assertion messages, linter findings, the console helper's
menu. Up to then the rule here read „tool output: German — nobody outside
development reads it", which stopped being true the moment the repository went
to GitHub, where a stranger met 164 German comments around English code. The
**only** German that stays is German that is the SUBJECT: the phrase patterns
`lint-data`, `report-prose` and `scan-fields` search German prose with, and
German examples quoted inside a comment or asserted in a test.
