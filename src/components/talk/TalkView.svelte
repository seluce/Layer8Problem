<!--
  The development talk (8.3) on Dr. Wichtig's desk. It is held in writing: he
  has read that people listen to each other better that way.

  A cover with what became of the last target, three of the portal's articles
  with Müller's own memory of them beside each, the next target, and the form to
  sign. What lies on the desk is state.talk (engine/talk.js), the words are
  data_talk.js; nothing is booked before it is signed, and it cannot be put
  away unsigned.
-->
<script>
    import { state as game } from '../../engine/engine_state.svelte.js';
    import { engine } from '../../engine.js';
    import { pathOf, sinceValue } from '../../engine/diary_page.js';
    import { NEWS, portalFace, portalPicture } from '../../engine/portal.js';
    import { renderRecipe } from '../../engine/recipe.js';
    import { talkLines } from '../../engine/spoken.js';
    import { STANCES } from '../../engine/talk.js';
    import { language, t, tf, tree } from '../../i18n/i18n.svelte.js';
    import ItemValues from '../ItemValues.svelte';
    import AppraisalForm from './AppraisalForm.svelte';

    const talk = $derived(game.talk);
    const words = $derived(talk ? tree().talk : null);
    const ends = $derived(talk ? talk.cases.length + 1 : 0);
    const nameOf = (id) => t(`favour.name.${id}`);

    // The article on the desk, what the diary says about it, and his answer.
    const one = $derived(talk?.cases[talk.step - 1] ?? null);
    const article = $derived(one ? tree().portal?.news[one.id] : null);
    const mine = $derived(one ? [0, 1].map(i => renderRecipe({ ref: { i: one.ev, path: [...pathOf(one.key), 'd', i] }, v: { since: sinceValue(one.since) } })) : []);
    const given = $derived(one ? talk.answers[talk.step - 1] ?? null : null);

    // What he says, and on the first sheet what he has heard: the lines that are read aloud.
    const [speech, heard] = $derived(talkLines(talk, words));

    // i18n-uses: talk.say.own, talk.say.house, talk.say.other, talk.say.you
    const sayOf = (stance) => (stance !== 'other' ? t(`talk.say.${stance}`) : one.who === 'wichtig' ? t('talk.say.you') : tf('talk.say.other', { name: nameOf(one.who) }));
    // i18n-uses: talk.col.own, talk.col.house, talk.col.other

    // Every sheet begins at its top.
    let desk = $state(null);
    $effect(() => { if (talk?.step !== undefined && desk) desk.scrollTop = 0; });
</script>

{#if talk && words}
<div class={['talk', game.stageLive ? 'talk-px' : 'talk-classic']}>
    <header>
        <h2>{t('talk.title')}</h2>
        <span class="no">{tf('talk.nth', { n: talk.nth })}</span>
    </header>

    {#if talk.step > ends}
        <div class="desk" bind:this={desk}><AppraisalForm {talk} {words} /></div>
    {:else}
    <div class="desk two" bind:this={desk}>
        <aside>
            <img class="boss" src={portalFace('wichtig')} alt={nameOf('wichtig')} width="200" height="200">
            <!-- How far the form has got. -->
            <ol>
                <li class={{ on: talk.step === 0 }}><span>{t('talk.step.back')}</span></li>
                {#each talk.cases as row, i (row.id)}
                    <li class={{ on: talk.step === i + 1 }}>
                        <span>{talk.step > i ? words.cases[row.id].skill : '…'}</span>
                        {#if talk.answers[i]}<b class={talk.answers[i]}>{t(`talk.col.${talk.answers[i]}`)}</b>{/if}
                    </li>
                {/each}
                <li class={{ on: talk.step === ends }}><span>{t('talk.step.aim')}</span></li>
            </ol>
        </aside>

        <section aria-live="polite">
            <p class="speech">{speech}</p>

            {#if talk.step === 0}
                {#if talk.stand}
                    {const goal = $derived(words.goals[talk.stand.id])}
                    <div class="slip">
                        <h3>{t('talk.lastGoal')}</h3>
                        <span class={['stamp', { good: talk.stand.met }]}>{t(talk.stand.met ? 'talk.met' : 'talk.missed')}</span>
                        <p class="strong">{goal.name}</p>
                        <p>{goal[talk.stand.met ? 'done' : 'missed'].replace('{n}', talk.stand.n.toLocaleString(language())).replace('{d}', talk.stand.d)}</p>
                    </div>
                {/if}
                <div class="slip heard">
                    <h3>{t('talk.heard')}</h3>
                    {#if talk.word.who}<img src={portalFace(talk.word.who)} alt="" width="64" height="64">{/if}
                    <p>{heard}</p>
                </div>
                <button type="button" class="go" data-talk-go onclick={() => engine.talkOn()}>{t('talk.start')}</button>

            {:else if one}
                <div class="papers">
                    <article class="press">
                        <h3><img src={portalPicture(NEWS[one.id][0])} alt="" width="28" height="28">{t('talk.portal')}</h3>
                        <p class="strong">{article?.head}</p>
                        <p>{article?.text}</p>
                    </article>
                    <article class="mine">
                        <h3>{one.told ? tf('talk.yours', { no: one.no }) : t('talk.yours.untold')}</h3>
                        <p class="font-hand strong">{mine[0]}</p>
                        <p class="font-hand">{mine[1]}</p>
                    </article>
                </div>
                {#if given}
                    <div class="note">
                        <h3>{t('talk.notes')} <b class={given}>{t(`talk.col.${given}`)}</b></h3>
                        <p class="font-hand">{words.cases[one.id][given]}</p>
                    </div>
                    <button type="button" class="go" data-talk-go onclick={() => engine.talkOn()}>{t('talk.next')}</button>
                {:else}
                    <div class="answers">
                        {#each STANCES as stance, i (stance)}
                            <button type="button" class="answer" data-talk-option onclick={() => engine.talkAnswer(stance)}>
                                <i aria-hidden="true">{i + 1}</i>
                                <span class="said">{sayOf(stance)}{#if stance === 'other'}<small>{one.who === 'wichtig' ? t('talk.hears.you') : tf('talk.hears', { name: nameOf(one.who) })}</small>{/if}</span>
                                <ItemValues item={{ use: engine.talkGives(stance) }} small />
                            </button>
                        {/each}
                    </div>
                {/if}

            {:else}
                <h3 class="aims">{t('talk.aimsHead')}</h3>
                <div class="answers">
                    {#each talk.offers as id, i (id)}
                        <button type="button" class="answer" data-talk-option onclick={() => engine.talkAim(id)}>
                            <i aria-hidden="true">{i + 1}</i>
                            <span class="said">{words.goals[id].name}<small>{words.goals[id].why}</small></span>
                        </button>
                    {/each}
                </div>
            {/if}
        </section>
    </div>
    {/if}
</div>
{/if}

<style>
    /* A desk of light oak with white paper on it, the boss's slate blue around his picture. */
    .talk { --oak: #dcb27c; --lit: #ecca9b; --dim: #b48850; --ink: #14141f; --paper: #fdfbf4; --go: #2f3b63; position: relative; display: flex; flex-direction: column; width: min(66rem, 100%); height: min(41rem, 100dvh - 1.5rem); padding: 0 1.25rem 1.25rem; background: var(--oak); color: #29324a; font-size: 0.9375rem; line-height: 1.45; }
    .talk-classic { border-radius: 6px; box-shadow: 0 18px 50px rgb(0 0 0 / 0.55), inset 0 2px 0 var(--lit); }
    .talk-px { box-shadow: 0 0 0 4px var(--ink), inset 0 4px 0 0 var(--lit), inset 0 -4px 0 0 var(--dim); }

    header { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; padding: 0.875rem 0 0.75rem; color: #2a1c08; }
    h2 { font-size: 1.375rem; font-weight: 800; line-height: 1.2; }
    .no { font-weight: 700; }
    .talk-px :is(h2, .no) { font: 700 1.5rem/1.1 var(--px-font); }
    .talk-px .no { font-size: 1.25rem; }

    .desk { flex: 1; min-height: 0; overflow: hidden auto; overscroll-behavior: contain; padding: 0.375rem 0.5rem 0.5rem 0.375rem; scrollbar-width: thin; scrollbar-color: var(--dim) transparent; }
    .two { display: grid; grid-template-columns: 12.5rem minmax(0, 1fr); gap: 1.25rem; }

    aside { min-width: 0; }
    .boss { width: 100%; height: auto; aspect-ratio: 1; object-fit: cover; background: #5b7290; border: 0.375rem solid var(--paper); }
    ol { margin-top: 0.75rem; background: var(--paper); }
    li { padding: 0.4375rem 0.625rem; border-bottom: 1px solid #d9d2c0; color: #55617c; font-size: 0.875rem; line-height: 1.3; }
    li:last-child { border-bottom: 0; }
    li span { display: block; overflow-wrap: break-word; hyphens: auto; }
    li.on { background: #fff1bf; color: #1b2338; font-weight: 700; }
    b.own { color: #a3262c; } b.house { color: #1c6b3c; } b.other { color: #8a4b00; }
    li b { font-size: 0.8125rem; font-weight: 700; }

    section { min-width: 0; display: flex; flex-direction: column; gap: 0.875rem; }
    .speech { position: relative; padding: 0.75rem 1rem 0.875rem; background: #fff; color: #1b2338; font-size: 1.125rem; font-weight: 600; line-height: 1.4; }
    .speech::before { content: ''; position: absolute; left: -0.75rem; top: 1.25rem; border: 0.4375rem solid transparent; border-right-color: #fff; border-left-width: 0; border-right-width: 0.8125rem; }
    .talk-classic :is(.speech, .slip, .press, .mine, .note, ol, .boss) { border-radius: 4px; box-shadow: 0 2px 6px rgb(74 48 12 / 0.35); }
    .talk-px :is(.speech, .slip, .press, .mine, .note, ol, .boss) { box-shadow: 0 0 0 3px var(--ink); }

    h3 { display: flex; align-items: center; flex-wrap: wrap; gap: 0.375rem 0.5rem; margin-bottom: 0.3125rem; color: #55617c; font-size: 0.8125rem; font-weight: 700; line-height: 1.3; }
    h3 img { width: 1.75rem; height: 1.75rem; }
    h3.aims { margin: 0; color: #3a2609; font-size: 1rem; }
    .strong { color: #1b2338; font-weight: 800; }

    .slip { position: relative; padding: 0.75rem 1rem 0.875rem; background: var(--paper); }
    .heard { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 0.25rem 0.875rem; align-items: center; }
    .heard h3 { grid-column: 1 / -1; margin: 0; }
    .heard img { width: 4rem; height: 4rem; object-fit: cover; background: #5b7290; }
    .heard p { grid-column: 2; }
    .heard p:nth-child(2) { grid-column: 1 / -1; }
    .stamp { position: absolute; right: 0.875rem; top: 0.75rem; padding: 0.1875rem 0.5rem 0.25rem; border: 3px solid currentcolor; color: #a3262c; font-size: 0.875rem; font-weight: 800; line-height: 1.1; rotate: -4deg; }
    .stamp.good { color: #1c6b3c; }
    .talk-px .stamp { font: 700 1rem/1 var(--px-font); }
    .slip:has(.stamp) .strong { padding-right: 6rem; }

    .papers { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
    .press { padding: 0.75rem 1rem 0.875rem; background: #eef4ff; border-top: 0.375rem solid #2a62b8; }
    .mine { padding: 0.75rem 1rem 0.875rem 1.25rem; background: #fff6d6; border-left: 0.25rem solid #e08a7c; }
    .mine .font-hand { color: #22386f; font-size: 1.0625rem; line-height: 1.4; }
    .note { padding: 0.625rem 1rem 0.75rem; background: var(--paper); }
    .note .font-hand { color: #243b7a; font-size: 1.25rem; line-height: 1.4; }

    .answers { display: grid; gap: 0.625rem; }
    .answer { display: flex; align-items: center; gap: 0.875rem; width: 100%; padding: 0.625rem 0.875rem; background: var(--go); color: #f6efdc; text-align: left; }
    .answer:is(:hover, :focus-visible), .go:is(:hover, :focus-visible) { background: #3d4d80; }
    .answer i { flex: none; width: 1.75rem; height: 1.75rem; display: grid; place-items: center; background: #f2c14e; color: #2a1c08; font-style: normal; font-weight: 800; line-height: 1; }
    .said { flex: 1; min-width: 0; font-size: 1.0625rem; font-weight: 700; line-height: 1.3; }
    .said small { display: block; color: #cfd8ee; font-size: 0.875rem; font-weight: 500; }
    .go { align-self: flex-end; margin-top: auto; min-width: 11rem; padding: 0.6875rem 1.5rem 0.75rem; background: var(--go); color: #fff; font-size: 1.0625rem; font-weight: 800; line-height: 1.2; }
    .talk-classic :is(.answer, .go, .answer i) { border-radius: 4px; }
    .talk-px :is(.answer, .go) { box-shadow: 0 0 0 3px var(--ink), inset 0 4px 0 0 #54659b, inset 0 -4px 0 0 #1f2947; }
    .talk-px .answers { gap: 0.875rem; }
    .talk-px :is(.go, .answer i) { font: 700 1.25rem/1 var(--px-font); }

    @media (max-width: 767px) {
        .talk { height: 100dvh; padding: 0 0.75rem 0.75rem; }
        .two { grid-template-columns: minmax(0, 1fr); align-content: start; }
        aside { display: grid; grid-template-columns: 5.5rem minmax(0, 1fr); gap: 0.75rem; align-items: center; }
        aside ol { margin: 0; }
        aside li:not(.on) { display: none; }
        .speech::before { left: 2.25rem; top: -0.75rem; border: 0.4375rem solid transparent; border-bottom-color: #fff; border-top-width: 0; border-bottom-width: 0.8125rem; }
        .papers { grid-template-columns: minmax(0, 1fr); }
        /* What he says over the whole line, what it gives under it. */
        .answer { flex-wrap: wrap; row-gap: 0.25rem; }
        .said { flex-basis: calc(100% - 2.625rem); }
        .answer :global(.values) { margin-left: 2.625rem; }
        .go { align-self: stretch; }
    }
</style>
