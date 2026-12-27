<!--
  The file of one colleague beside the board (TeamView.svelte): how they stand,
  what they would do for him and what it costs, how they pay him back, what
  was last, and what comes next. His own says how all of it works.
-->
<script>
    import { state } from '../../engine/engine_state.svelte.js';
    import { engine } from '../../engine.js';
    import { t, tf } from '../../i18n/i18n.svelte.js';
    import { renderRecipe } from '../../engine/recipe.js';
    import { LEVELS } from '../../engine/standing.js';
    import { FRIENDS, RIVAL, RIVAL_COST, OWE_FROM, OPEN_MAX, goingOn } from '../../engine/favours.js';
    import { ICON_OF, catchOf, lineOf } from '../../engine/favour_view.js';
    import { nameValue, effectLine } from '../../engine/engine_favours.js';

    let { member, houseWon = false } = $props();
    const id = $derived(member.id), me = $derived(id === 'mueller');
    const name = (who) => renderRecipe(nameValue(who));

    // -100..100 across the bar, with a tick where each rung begins.
    const across = (v) => (v + 100) / 2;
    const TICKS = [-89, -59, -19, 20, 60, 90];
    const signed = (v) => (v > 0 ? '+' : v < 0 ? '−' : '±') + Math.abs(v);

    const next = $derived(LEVELS.filter(l => l.min > member.rep).at(-1) ?? null);
    // i18n-uses: favour.next.friendly, favour.next.allied, favour.next.accomplice, favour.next.neutral, favour.next.worse
    const nextWhat = $derived(next && t(`favour.next.${['friendly', 'allied', 'accomplice', 'neutral'].includes(next.key) ? next.key : 'worse'}`));
    const nextIs = $derived(next && (state.blindStats ? tf('favour.file.nextBlind', { level: t(`team.level.${next.key}`) })
        : tf('favour.file.next', { level: t(`team.level.${next.key}`), gap: next.min - member.rep })));

    const favour = $derived(me ? null : catchOf(id));
    const friends = $derived((FRIENDS[id] ?? []).map(name).join(', '));
    const last = $derived.by(() => {
        const entry = me ? null : state.favours?.book?.[id], title = entry ? engine.sceneTitle(entry.src) : null;
        return title ? { title, d: entry.d } : null;
    });

    /** How many favours may be open at a time, on this difficulty. */
    const atOnce = $derived(OPEN_MAX[engine.difficultyTier()]);
    const full = $derived((state.favours?.owed.length ?? 0) >= atOnce);

    // What is between the two of them right now, in one box at the foot.
    // i18n-uses: favour.where.kevin, favour.where.chantal, favour.where.wichtig, favour.where.egon
    // i18n-uses: favour.where.elster, favour.where.markus, favour.where.gabi
    // i18n-uses: favour.state.owes, favour.state.sore, favour.state.good, favour.state.flat, favour.state.bad
    // i18n-uses: favour.state.full
    const doing = $derived(me || !state.favours ? null : goingOn(state.favours, state.time).find(g => g.who === id) ?? null);
    const now = $derived(member.owes ? { tone: 'owed', text: `${t('favour.state.owes')} ${t(`favour.where.${id}`)}` }
        : doing ? { tone: doing.kind === 'calm' ? 'calm' : 'sore', text: renderRecipe(effectLine(doing)) }
        : member.sore ? { tone: 'sore', text: t('favour.state.sore') }
        : { tone: 'none', text: t(`favour.state.${member.pull[0] > 0 ? (full ? 'full' : 'good') : member.pull[0] < 0 ? 'bad' : 'flat'}`) });
    const ready = $derived(!me && member.owes && ICON_OF[id] && !['egon', 'elster'].includes(id) && engine.favourReady(id));
    function redeem() { engine.closeTeam(); engine.redeemFavour(id); }
</script>

<article class={['file', state.stageLive ? 'file-px' : 'file-classic']}>
    <button type="button" class="shut" data-action="closeTeam" aria-label={t('common.close')} title={t('common.close')}>✕</button>
    <div class="pages">
        <header>
            <h3>{tf('favour.file', { name: member.char.name })}</h3>
            <p class="role">{member.char.role}</p>
            <p class="about">{member.char.desc}</p>
        </header>

        {#if me}
            <section><h4><img src="assets/img/ui/ui_team.webp" alt="">{t('team.subtitle')}</h4><p>{t('favour.how.threads')}</p></section>
            <section><h4><img src="assets/img/actions/act_favour.webp" alt="">{t('favour.file.favour')}</h4><p>{tf('favour.how.owes', { n: OWE_FROM, max: atOnce })}</p><p class="aside">{tf('favour.how.rival', { n: RIVAL_COST })}</p></section>
            <section><h4><img src="assets/img/actions/act_bill.webp" alt="">{t('favour.file.bill')}</h4><p>{t('favour.how.sore')}</p></section>
            {#if houseWon}<p class="now calm">{t('team.houseWon')}</p>{/if}
        {:else}
            <div class="gauge" role="img" aria-label={t(`team.level.${member.level}`)}>
                {#if !state.blindStats}
                    <i style={member.rep >= 0 ? `left: 50%; width: ${member.rep / 2}%; background: #2f9d55` : `right: 50%; width: ${-member.rep / 2}%; background: #c0392f`}></i>
                    {#each TICKS as tick (tick)}<u style="left: {across(tick)}%"></u>{/each}
                    <u class="zero" style="left: 50%"></u>
                {:else}
                    <i style="left: {across(LEVELS.find(l => l.key === member.level).min)}%; width: {member.level === 'neutral' ? 19 : 15}%; background: {member.pull[0] > 0 ? '#2f9d55' : member.pull[0] < 0 ? '#c0392f' : '#8b8171'}"></i>
                {/if}
            </div>
            <p class="stands"><b>{t(`team.level.${member.level}`)}</b>{#if !state.blindStats}<b>{signed(member.rep)}</b>{/if}
                {#if member.today}<span class={{ up: member.today > 0, down: member.today < 0 }} title={t('team.todayChange')}>{member.today > 0 ? '▲' : '▼'}{state.blindStats ? '' : Math.abs(member.today)}</span>{/if}</p>

            <section>
                <h4><img src={ICON_OF[id]} alt="">{t('favour.file.favour')}</h4>
                <p>{lineOf(id, 'can')}</p>
                <p class={favour.none ? 'free' : 'hook'}><b>{t('favour.tip.catch')}</b> {favour.text}</p>
                {#if !favour.pal}<p class="aside">{lineOf(id, 'vex')} <b>{name(RIVAL[id])}{state.blindStats ? '\u00a0▼' : `\u00a0−${RIVAL_COST}`}</b></p>
                    <p class="aside">{tf('favour.file.friend', { name: friends })}</p>{/if}
            </section>
            <section><h4><img src="assets/img/actions/act_bill.webp" alt="">{t('favour.file.bill')}</h4><p>{lineOf(id, 'bad')}</p></section>
            <section><h4><img src="assets/img/ui/ui_clock.webp" alt="">{t('favour.file.last')}</h4>
                <p>{#if last}{last.title} <b class={last.d > 0 ? 'up' : 'down'}>{state.blindStats ? (last.d > 0 ? '▲' : '▼') : signed(last.d)}</b>{:else}{t('favour.file.nothing')}{/if}</p></section>
            {#if next}<section><h4><img src="assets/img/ui/ui_team.webp" alt=""><span class="rung-name">{nextIs}</span></h4><p>{nextWhat}</p></section>{/if}
        {/if}
    </div>
    <footer>
        {#if !me}<p class="now {now.tone}">{now.text}</p>{/if}
        <div class="ways">
            <button type="button" class="back" data-action="closeTeam">{t('team.close')}</button>
            {#if ready}<button type="button" class="go" onclick={redeem}>{t('favour.tip.redeem')}</button>{/if}
        </div>
    </footer>
</article>

<style>
    .file { position: relative; display: flex; flex-direction: column; width: 100%; min-height: 0; background: #efe6cf; color: #2b2430; font-size: 0.9375rem; line-height: 1.42; }
    .file-px { box-shadow: 0 0 0 4px #14141f, inset 0 -5px 0 0 #cdbf9c; }
    .file-classic { border-radius: 4px; background: linear-gradient(#f5eeda, #ebe1c6); box-shadow: 0 18px 40px rgb(0 0 0 / 0.55), 0 1px 0 #fff inset; }
    .pages { flex: 1 1 auto; min-height: 0; overflow-y: auto; scrollbar-width: thin; scrollbar-color: #b9a97c transparent; padding: 1.25rem 1.375rem 0.5rem; display: flex; flex-direction: column; gap: 0.625rem; }
    h3 { padding-right: 2.5rem; color: #8f3f2a; font-weight: 700; font-size: 1.375rem; line-height: 1.15; text-transform: uppercase; }
    h4 { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.25rem; font-weight: 700; font-size: 1rem; line-height: 1.15; }
    h4 img { flex: none; width: 1.25rem; height: 1.25rem; object-fit: contain; }
    .file-px :is(h3, h4, .stands, .go, .back) { font-family: var(--px-font); }
    .file-px h3 { font-size: 1.5rem; }
    .role { margin-top: 0.1875rem; color: #5f5560; font-size: 0.875rem; }
    .about { margin-top: 0.375rem; color: #5f5560; font-size: 0.8125rem; font-style: italic; line-height: 1.4; }
    section { padding-top: 0.5rem; border-top: 4px solid #d5c8a5; }
    .file-classic section { border-top: 1px solid #c9bb95; }
    section p + p { margin-top: 0.25rem; }
    .hook { color: #9a2f22; }
    .free { color: #1f6a35; }
    .aside { color: #5f5560; font-size: 0.8125rem; }
    .up { color: #1f6a35; }
    .down { color: #9a2f22; }

    .gauge { position: relative; flex: none; height: 1.125rem; margin: 0.1875rem 3px 0; background: #cdbf9c; box-shadow: 0 0 0 3px #14141f; }
    .file-classic .gauge { height: 0.75rem; margin: 0; border-radius: 999px; box-shadow: inset 0 1px 3px rgb(60 40 20 / 0.45); }
    .gauge i { position: absolute; top: 0; bottom: 0; }
    .gauge u { position: absolute; top: 0; bottom: 0; width: 3px; margin-left: -1.5px; background: rgb(20 20 31 / 0.45); }
    .gauge u.zero { top: -0.375rem; bottom: -0.375rem; background: #2b2430; }
    .file-classic .gauge u { width: 1px; margin-left: 0; }
    .file-classic .gauge u.zero { width: 2px; top: -3px; bottom: -3px; }
    .stands { display: flex; gap: 0.625rem; align-items: baseline; margin-top: -0.25rem; }
    .stands b:first-child, .rung-name { display: inline-block; text-transform: lowercase; }
    .stands b:first-child::first-letter, .rung-name::first-letter { text-transform: uppercase; }

    footer { flex: none; display: flex; flex-direction: column; gap: 0.5rem; padding: 0.5rem 1.375rem 0.625rem; }
    .now { padding: 0.625rem 0.875rem 0.6875rem; font-size: 0.875rem; background: #ddd2b3; color: #5b5145; }
    .file-px .now { box-shadow: 0 0 0 3px #14141f; }
    .file-classic .now { border-radius: 4px; }
    .now.owed { background: #ffd166; color: #14141f; font-weight: 700; }
    .now.sore { background: #a32a26; color: #fff; font-weight: 700; }
    .now.calm { background: #cfe8d2; color: #14532d; font-weight: 700; }
    .shut { position: absolute; right: 0.75rem; top: 0.75rem; z-index: 1; width: 2.25rem; height: 2.25rem; display: flex; align-items: center; justify-content: center; color: #5f5560; font-size: 1.125rem; line-height: 1; }
    .shut:is(:hover, :focus-visible) { background: #d5c8a5; color: #14141f; }
    .go, .back { padding: 0.5625rem 1rem 0.625rem; font-weight: 700; line-height: 1.2; }
    .ways { display: flex; gap: 0.75rem; }
    .ways > * { flex: 1 1 auto; }
    .go { background: #2f3b63; color: #f3ead2; }
    .go:is(:hover, :focus-visible) { background: #3d4d80; }
    .back { padding-inline: 0.5rem; background: none; color: #5f5560; font-size: 0.875rem; white-space: nowrap; }
    .back:is(:hover, :focus-visible) { background: #d5c8a5; color: #14141f; }
    .file-px .go { box-shadow: 0 0 0 3px #14141f, inset 0 4px 0 0 #54659b, inset 0 -4px 0 0 #1f2947; }
    .file-classic :is(.go, .back) { border-radius: 4px; }
    :is(.go, .back, .shut):focus-visible { outline: 3px solid #b45309; outline-offset: 2px; }
    @media (max-width: 1024px) { .pages { overflow: visible; } }
    /* a low window: closer lines before anybody has to scroll */
    @media (min-width: 1025px) and (max-height: 820px) {
        .file { font-size: 0.875rem; line-height: 1.35; }
        .pages { gap: 0.4375rem; padding-block: 0.875rem 0.25rem; }
        section { padding-top: 0.375rem; border-top-width: 3px; }
        .role { margin-top: 0; }
        .about, .aside { font-size: 0.78125rem; line-height: 1.32; }
        section p + p { margin-top: 0.125rem; }
        h4 { margin-bottom: 0.125rem; font-size: 0.9375rem; }
        .now { padding-block: 0.4375rem 0.5rem; font-size: 0.8125rem; }
        footer { gap: 0.25rem; }
    }
</style>
