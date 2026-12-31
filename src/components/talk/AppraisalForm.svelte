<!--
  The form at the end of the development talk (8.3): three skills with a cross
  and a remark each, the reference, the new title instead of money, and the
  target. Under it what the talk brings, and Müller's signature.
-->
<script>
    import { engine } from '../../engine.js';
    import { STANCES } from '../../engine/talk.js';
    import { t } from '../../i18n/i18n.svelte.js';
    import { portalFace } from '../../engine/portal.js';
    import { signed } from '../../engine/item_values.js';
    import ItemValues from '../ItemValues.svelte';

    let { talk, words } = $props();

    const { a, b, rep } = $derived(engine.talkSum());
    const end = $derived(talk.closing);
    // i18n-uses: talk.col.own, talk.col.house, talk.col.other
</script>

<article class="form">
    <h3>{t('talk.form')}</h3>
    <table>
        <thead><tr><th scope="col">{t('talk.sheet.skill')}</th>{#each STANCES as s (s)}<th scope="col" class="tick">{t(`talk.col.${s}`)}</th>{/each}<th scope="col" class="remark">{t('talk.sheet.note')}</th></tr></thead>
        <tbody>
            {#each talk.cases as row, i (row.id)}
                {const said = $derived(talk.answers[i])}
                <tr>
                    <th scope="row">{words.cases[row.id].skill}</th>
                    {#each STANCES as s (s)}<td class="tick font-hand" aria-label={s === said ? t(`talk.col.${s}`) : null}>{s === said ? '✗' : ''}</td>{/each}
                    <td class="remark font-hand">{words.cases[row.id][said]}</td>
                </tr>
            {/each}
        </tbody>
    </table>
    <dl>
        <div class="wide"><dt>{t('talk.sheet.verdict')}</dt><dd>{words.verdicts[end.key][end.verdict]}</dd></div>
        <div><dt>{t('talk.sheet.title')}</dt><dd class="title">{words.titles[end.lean][end.title]}</dd></div>
        <div><dt>{t('talk.sheet.pay')}</dt><dd>{words.pay[end.pay]}</dd></div>
        <div class="wide"><dt>{t('talk.sheet.aim')}</dt><dd>{words.goals[talk.goal].name}</dd></div>
    </dl>
    <footer>
        <div class="brings">
            <span class="cap">{t('talk.sheet.sum')}</span>
            <span class="dark"><ItemValues item={{ use: { a, b } }} small />
            {#each Object.entries(rep) as [id, by] (id)}<span class="who"><img src={portalFace(id)} alt={t(`favour.name.${id}`)} width="24" height="24"><b>{signed(by)}</b></span>{/each}
            {#if !a && !b && !Object.keys(rep).length}<span class="who">{t('talk.sheet.nothing')}</span>{/if}</span>
        </div>
        <button type="button" data-talk-go onclick={() => engine.talkSign()}><span class="line font-hand" aria-hidden="true">✗</span>{t('talk.sign')}</button>
    </footer>
</article>

<style>
    .form { display: flex; flex-direction: column; min-height: 100%; padding: 1rem 1.25rem 1.125rem; background: #fdfbf4; color: #29324a; }
    :global(.talk-classic) .form { border-radius: 4px; box-shadow: 0 2px 6px rgb(74 48 12 / 0.35); }
    :global(.talk-px) .form { box-shadow: 0 0 0 3px #14141f; }
    h3 { margin-bottom: 0.5rem; color: #1b2338; font-size: 1.125rem; font-weight: 800; }
    :global(.talk-px) h3 { font: 700 1.25rem/1.2 var(--px-font); }

    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 0.4375rem 0.625rem; border: 1px solid #b9b19c; text-align: left; vertical-align: middle; }
    thead th { background: #ece5d2; color: #475069; font-size: 0.8125rem; font-weight: 700; line-height: 1.2; }
    tbody th { width: 24%; color: #1b2338; font-weight: 700; line-height: 1.3; overflow-wrap: break-word; hyphens: auto; }
    .tick { width: 5.25rem; text-align: center; }
    td.tick { color: #243b7a; font-size: 1.625rem; line-height: 1; }
    td.remark { color: #243b7a; font-size: 1.0625rem; line-height: 1.35; }

    dl { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr); border: 1px solid #b9b19c; border-top: 0; }
    dl > div { padding: 0.4375rem 0.625rem 0.5rem; border-top: 1px solid #b9b19c; }
    dl > div:nth-child(3) { border-left: 1px solid #b9b19c; }
    dl > div:first-child { border-top: 0; }
    .wide { grid-column: 1 / -1; }
    dt { color: #55617c; font-size: 0.8125rem; font-weight: 700; }
    dd { color: #29324a; line-height: 1.4; }
    .title { color: #1b2338; font-size: 1.125rem; font-weight: 800; }

    footer { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem 1.25rem; margin-top: auto; padding-top: 0.875rem; }
    .brings { display: flex; flex-wrap: wrap; align-items: center; gap: 0.375rem 0.625rem; }
    .cap { color: #55617c; font-size: 0.8125rem; font-weight: 700; }
    .dark { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 0.25rem 0.5rem; padding: 0.375rem 0.75rem; background: #232a3d; }
    .who { display: inline-flex; align-items: center; gap: 0.3125rem; color: #dfe5f0; font-size: 0.875rem; }
    .who img { width: 1.5rem; height: 1.5rem; object-fit: cover; background: #5b7290; }
    .who b { color: #ff9a8c; }
    button { display: inline-flex; align-items: center; gap: 0.75rem; padding: 0.6875rem 1.5rem 0.75rem; background: #2f3b63; color: #fff; font-size: 1.0625rem; font-weight: 800; line-height: 1.2; }
    button:is(:hover, :focus-visible) { background: #3d4d80; }
    .line { color: #f2c14e; font-size: 1.5rem; line-height: 1; }
    :global(.talk-px) button { font: 700 1.25rem/1 var(--px-font); box-shadow: 0 0 0 3px #14141f, inset 0 4px 0 0 #54659b, inset 0 -4px 0 0 #1f2947; }
    :global(.talk-classic) button, :global(.talk-classic) .dark { border-radius: 4px; }

    @media (max-width: 767px) {
        .form { padding: 0.75rem; }
        thead { display: none; }
        tr { display: block; border: 1px solid #b9b19c; border-bottom: 0; }
        th, td { display: block; width: auto; border: 0; padding: 0.375rem 0.625rem; }
        tbody th { width: auto; }
        td.tick { display: none; }
        td.remark { padding-top: 0; }
        dl { grid-template-columns: minmax(0, 1fr); border-top: 1px solid #b9b19c; }
        dl > div:nth-child(3) { border-left: 0; }
        button { width: 100%; justify-content: center; }
    }
</style>
