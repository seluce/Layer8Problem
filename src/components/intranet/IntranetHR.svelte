<!--
  Human Capital.

  Four files sit behind one password (two of them since 8.3), and the user name
  of each has to be found somewhere in the house. The credentials are broadcast over the
  news ticker for Schnösel, but GlobalCorp hands out the same initial password
  for every account and has never changed it - the policy note on the login
  card says so outright, and the IT is to blame for it, which is to say: you
  are. The account name for the second file is in the support line at the
  bottom of Schnösel's record - and in the onboarding mail that reaches the
  wrong inbox. Stefan the stone has his address in Chantal's post about him,
  and whom he reports to stands in his own file. Whoever has read all four has
  earned ach_files.

  Müller's file reads the archive: reprimands, days left without notice,
  survived workdays - and since 8.2 what he looked up on the portal and how he
  voted in its anonymous surveys, since 8.3 the forms and titles of his
  development talks, the jobs he applied for and what he signed off for sales.

  CAUTION: `state` would shadow the $state rune below, so nothing here imports it.
-->
<script>
    import { intranetPages } from '../../engine/intranet_pages.js';
    import { portalPicture } from '../../engine/portal.js';
    import { engine } from '../../engine.js';

    const pages  = $derived(intranetPages());
    const data   = $derived(pages?.hr ?? null);
    const page   = $derived(data?.page ?? null);
    const words  = $derived(pages?.words.page ?? null);
    const traces = $derived(pages?.traces ?? { asked: [], votes: [], pinned: [] });
    const applied = $derived(data?.applied ?? []), cleared = $derived(data?.cleared ?? []);
    const job     = $derived(data?.job ?? null);

    // Both records render through the same blocks below. Schnösel's is fixed
    // and comes from the data file, Müller's is assembled from the archive -
    // the shape is identical, which is why there is one renderer and not two.
    const mueller = $derived(page && data ? {
        ...page.mueller,
        status: page.mueller.statusTemplate.replace('{month}', data.probation),
        master: [
            { label: page.mueller.salaryLabel,  value: data.salary, tone: 'amber', note: data.salaryNote },
            ...(data.titles.length ? [{ label: page.titlesLabel, lines: data.titles }] : []),
            { label: page.mueller.standbyLabel, value: page.mueller.standbyValue, tone: 'red' },
            { label: page.mueller.holidayLabel, value: page.mueller.holidayValue, note: page.mueller.holidayNote },
            { label: page.mueller.loyaltyLabel, value: data.loyalty.label, strong: true, note: data.loyalty.text }
        ],
        documents: data.documents,
        notes: data.notes,
        traces: [traces.asked, traces.votes, traces.pinned, applied, cleared].some(list => list.length) ? traces : null
    } : null);

    // One password for everyone. That is the joke, and it is also the policy.
    // It stays here rather than in the data file precisely because it must be
    // identical in both languages - one place, no way to drift.
    const PASSWORD = 'Synergy123!';

    // The user names DO differ by language: the second one is read off the
    // support line under Schnösel's record, so it moves with the player's
    // name. See data_intranet.js.
    const accounts = $derived(page?.accounts ?? []);

    // Whole class names, mapped from a key in the data file.
    const NOTE_TONE = { good: 'gc-good', bad: 'gc-bad', neutral: 'gc-warn' };
    const VALUE_TONE = { amber: 'gc-warn', red: 'gc-bad' };

    let user = $state('');
    let pass = $state('');
    let failed = $state(false);
    let file = $state(null);

    function attemptLogin() {
        const name = user.trim().toLowerCase();
        const account = accounts.find(a => a.user === name);
        if (account && pass.trim() === PASSWORD) {
            file = account.record;
            failed = false;
            engine.noteHrRecord(account.record);   // tonight's diary knows
        } else {
            failed = true;
            pass = '';
        }
    }

    function logout() {
        user = '';
        pass = '';
        failed = false;
        file = null;
    }

    // Enter submits, as on any login form. No <form> element: the game runs in
    // one document and a stray submit would reload it.
    function onKey(e) {
        if (e.key === 'Enter') attemptLogin();
    }
</script>

{#snippet record(rec)}
    <div class="gc-row" style="justify-content: space-between; margin-bottom: 0.75rem">
        <h1 class="gc-title">{page.fileTitle} {rec.recordId}</h1>
        <button type="button" class="gc-btn" onclick={logout}>{page.logout}</button>
    </div>
    <div class="gc-cols gc-file">
        <div>
            <section class="gc-box">
                <div class="gc-in" style="text-align: center">
                    <img class="gc-face gc-big" style="margin-inline: auto" src={portalPicture(rec.pic)} alt="">
                    <h2>{rec.name}</h2>
                    <p>{rec.role}</p>
                    <span class="gc-badge gc-warn">{rec.status}</span>
                </div>
            </section>
            <section class="gc-box">
                <h3>{page.sectionMaster}</h3>
                <div class="gc-in">
                    {#each rec.master as row (row.label)}
                        <p><span class="gc-small">{row.label}</span><br>
                        {#if row.lines}{#each row.lines as line, j (j)}{line}<br>{/each}
                        {:else}<span class={[VALUE_TONE[row.tone], { 'gc-mine': row.strong }]}>{row.value}</span><br>{/if}
                        {#if row.note}<span class="gc-note">{row.note}</span>{/if}</p>
                    {/each}
                </div>
            </section>
        </div>
        <div>
            <section class="gc-box">
                <h3>{page.sectionDocuments}</h3>
                <div class="gc-in">
                    {#each rec.documents as doc (doc.id)}
                        <details>
                            <summary><img src={portalPicture(doc.pic)} alt="">{doc.name}</summary>
                            <div class="gc-sheet" style="border: 0">
                                {#if doc.intro}<p class="gc-bad">{doc.intro}</p>{/if}
                                {#if doc.lead}<p class="gc-small">{doc.lead}</p>{/if}
                                {#if doc.items}<ol>{#each doc.items as item, i (i)}<li>{@html item}</li>{/each}</ol>{/if}
                                {#each doc.paragraphs ?? [] as text, i (i)}<p>{@html text}</p>{/each}
                            </div>
                        </details>
                    {/each}
                </div>
            </section>
            <section class="gc-box">
                <h3>{page.sectionBehaviour}</h3>
                <div class="gc-in">
                    {#each rec.notes as note (note.title)}
                        <p><b class={NOTE_TONE[note.tone]}>{note.title}</b><br>{note.text}</p>
                    {/each}
                </div>
            </section>
            {#if rec.traces}
                <section class="gc-box">
                    <h3>{words.tracesTitle}</h3>
                    <div class="gc-in">
                        {#if rec.traces.asked.length}<p><b>{words.searchLog}:</b> {rec.traces.asked.join(', ')}</p>{/if}
                        {#each rec.traces.votes as v, i (i)}<p><b>{words.voteLog}:</b> {v.q} – {v.a}</p>{/each}
                        {#each rec.traces.pinned as title (title)}<p><b>{words.pinLog}:</b> {title}</p>{/each}
                        {#if applied.length}<p><b>{page.jobLog}:</b> {applied.join(', ')}</p>{/if}
                        {#if cleared.length}<p><b>{page.dealLog}:</b> {cleared.join(', ')}</p>{/if}
                    </div>
                </section>
            {/if}
            {#if data.support}<p class="gc-small" style="text-align: right">{data.support}</p>{/if}
        </div>
    </div>
{/snippet}

{#if page}
    {#if !file}
        <div class="gc-cards gc-narrow" style="align-items: start; margin-block: 0.75rem">
        <section class="gc-box">
            <h2>{page.login.title}</h2>
            <div class="gc-in">
                <p>{page.login.subtitle}</p>
                <label class="gc-field"><span>{page.login.userLabel}</span>
                    <input type="text" id="hr-user" bind:value={user} onkeydown={onKey} autocomplete="off"></label>
                <label class="gc-field"><span>{page.login.passLabel}</span>
                    <input type="password" id="hr-pass" bind:value={pass} onkeydown={onKey} autocomplete="off"></label>
                <p class="gc-bad" role="status" style="min-height: 1.25rem">{failed ? page.login.denied : ''}</p>
                <button type="button" class="gc-btn" onclick={attemptLogin}>{page.login.submit}</button>
                {#if data.policy}<p class="gc-note">{data.policy}</p>{/if}
            </div>
        </section>
        <section class="gc-box gc-green">
            <h2>{page.jobTitle}</h2>
            <div class="gc-in">
                <h3>{job.title}</h3>
                <p class="gc-small">{job.dept}</p>
                <p>{job.text}</p>
                {#if applied.includes(job.title)}<p class="gc-reply">{job.r}</p>
                {:else}<button type="button" class="gc-btn" onclick={() => engine.portalApply(job.id)}>{page.jobApply}</button>{/if}
            </div>
        </section>
        </div>
    {:else if file === 'mueller'}
        {@render record(mueller)}
    {:else}
        {@render record(page[file])}
    {/if}
{/if}
