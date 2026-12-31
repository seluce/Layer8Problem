<!--
  The start page: the latest article, the house's post, and the boxes down both
  sides. What it picks and what it follows from is engine/intranet_pages.js.
-->
<script>
    import { intranetPages } from '../../engine/intranet_pages.js';
    import { engine } from '../../engine.js';
    import ItemValues from '../ItemValues.svelte';
    import Article from './Article.svelte';
    import Comments from './Comments.svelte';

    let { go } = $props();

    const data  = $derived(intranetPages());
    const page  = $derived(data?.dashboard?.page ?? null);
    const words = $derived(data?.words.page ?? null);
    const lead  = $derived(data?.news[0] ?? null);
    const headlines = $derived(data?.news.slice(1, 5) ?? []);

    // The post of the last hours; the rest of the day behind a button.
    const SHOWN = 4;
    let all = $state(false);
    const posts = $derived(all ? data?.feed ?? [] : data?.feed.slice(0, SHOWN) ?? []);

    // Whole class names, mapped from a key that comes out of the data file.
    const STATUS_TONE = { good: 'gc-good', warn: 'gc-warn', bad: 'gc-bad', neutral: 'gc-neutral' };
    const digits = (n) => String(n).padStart(3, '0').split('');
</script>

{#if data}
<div class="gc-cols gc-three">
    <div>
        <section class="gc-box">
            <h3>{words.quickTitle}</h3>
            <div class="gc-in gc-links">
                <button type="button" class="gc-link" onclick={() => go('people')}>{words.quick.people}</button>
                <button type="button" class="gc-link" onclick={() => go('desk')}>{words.quick.room}</button>
                <button type="button" class="gc-link" onclick={() => go('desk')}>{words.quick.ticket}</button>
                <button type="button" class="gc-link" onclick={() => go('canteen')}>{words.quick.canteen}</button>
                <button type="button" class="gc-link" onclick={() => go('impressum')}>{words.quick.impressum}</button>
            </div>
        </section>

        {#if data.canteen.dish}
            <section class="gc-box gc-amber">
                <h3>{words.lunchTitle}</h3>
                <div class="gc-in">
                    <p><b>{data.canteen.dish.classic.name}</b><br>{data.canteen.dish.classic.note}</p>
                    <p><b>{data.canteen.dish.veggie.name}</b></p>
                </div>
            </section>
        {/if}

        <section class="gc-box">
            <h3>{page.incidentLabel.join(' ').replace(/:$/, '')}</h3>
            <div class="gc-in" style="text-align: center">
                <span class="gc-digits">{#each digits(data.incident.days) as d, i (i)}<i>{d}</i>{/each}</span>
                <p class="gc-note">{data.incident.note}</p>
            </div>
        </section>

        <section class="gc-box">
            <h3>{words.visitors}</h3>
            <div class="gc-in" style="text-align: center">
                <span class="gc-digits">{#each '1000000'.split('') as d, i (i)}<i>{d}</i>{/each}</span>
                <p class="gc-note">{words.visitorsNote}</p>
            </div>
        </section>
    </div>

    <div>
        <section class="gc-box">
            <h2>{lead ? words.leadTitle : data.dashboard.welcome.title}</h2>
            <div class="gc-in">
                {#if lead}
                    <Article article={lead} {words} />
                    {#if headlines.length}
                        <ul class="gc-links" style="padding-top: 0.5rem; border-top: 1px solid var(--hair)">
                            {#each headlines as n (n.id)}
                                <li><button type="button" class="gc-link" onclick={() => go('news', n.id)}>{n.head}</button>
                                    <span class="gc-small gc-whole">{n.counted}</span>
                                    {#if n.fresh}<span class="gc-new">{words.fresh}</span>{/if}</li>
                            {/each}
                        </ul>
                    {/if}
                    <button type="button" class="gc-btn" onclick={() => go('news')}>{words.moreNews}</button>
                {:else}
                    <p>{data.dashboard.welcome.text}</p>
                    <p class="gc-reply"><b>{page.facilityTitle}</b><br>{data.dashboard.facility}</p>
                {/if}
            </div>
        </section>

        <section class="gc-box">
            <h2>{page.feedTitle}</h2>
            <div class="gc-in">
                <ul class="gc-posts">
                    {#each posts as post (post.key)}
                        <li class="gc-row">
                            <img class="gc-face" src={post.face} alt="">
                            <div>
                                <p><span class="gc-who">{post.name}</span> <span class="gc-small">{post.time}</span></p>
                                <p>{post.text}</p>
                                <button type="button" class="gc-link gc-small" aria-pressed={post.liked} onclick={() => engine.portalLike(post.key)}>{post.liked ? words.liked : words.like}</button>
                                <span class="gc-small">· {post.likes}</span>
                                <Comments list={post.comments} />
                            </div>
                        </li>
                    {/each}
                </ul>
                {#if !all && data.feed.length > SHOWN}
                    <button type="button" class="gc-btn" onclick={() => (all = true)}>{words.older}</button>
                {/if}
            </div>
        </section>
    </div>

    <div>
        <section class="gc-box gc-amber">
            <h3>{words.surveyTitle}</h3>
            <div class="gc-in">
                <p><b>{data.survey.q}</b></p>
                {#if data.survey.voted == null}
                    <div class="gc-answers">
                        {#each data.survey.opts as opt, i (i)}
                            <button type="button" class="gc-btn" disabled={!engine.portalServes()} onclick={() => engine.portalVote(i)}>{opt.text}</button>
                        {/each}
                    </div>
                {:else}
                    <p class="gc-reply">{data.survey.reply}</p>
                    <div class="gc-gives"><ItemValues item={{ use: data.survey.gives }} small /></div>
                    <p class="gc-small">{words.surveyResult}</p>
                    <div class="gc-answers">
                        {#each data.survey.opts as opt, i (i)}
                            <div><p class={[{ 'gc-mine': i === data.survey.voted }]}>{opt.text} {opt.shown}</p>
                                <div class="gc-bar" aria-hidden="true"><i style="width: {opt.share}%"></i></div></div>
                        {/each}
                    </div>
                    <p class="gc-note">{words.surveyThanks}</p>
                {/if}
            </div>
        </section>

        <section class="gc-box gc-green">
            <h3>{page.employeeTitle}</h3>
            <div class="gc-in">
                <div class="gc-row">
                    <img class="gc-face gc-big" src={data.employee.img ?? 'assets/img/motifs/question.svg'} alt="">
                    <div><p><b>{data.employee.name}</b></p>
                        {#if data.employee.role}<p class="gc-small">{data.employee.role}</p>{/if}</div>
                </div>
                <p>{data.employee.reason}</p>
            </div>
        </section>

        <section class="gc-box">
            <h3>{page.statusTitle}</h3>
            <div class="gc-in">
                <table class="gc-table"><tbody>
                    {#each data.status as row (row.label)}
                        <tr><th scope="row" style="font-weight: 400">{row.label}</th><td class={STATUS_TONE[row.tone]}>{row.value}</td></tr>
                    {/each}
                    <tr><th scope="row" style="font-weight: 400">{page.kpiLabel}</th><td><b>{data.kpi.value}</b> <span class="gc-small">({page.kpiTargetLabel} {page.kpiTarget})</span></td></tr>
                </tbody></table>
                <p class="gc-note">{data.kpi.text}</p>
            </div>
        </section>

        {#if data.vision_quote}
            <section class="gc-box">
                <h3>{page.visionTitle}</h3>
                <div class="gc-in gc-row">
                    <img class="gc-face" src="assets/img/chars/wichtig.webp" alt="">
                    <div><p>"{data.vision_quote}"</p><p class="gc-small">{page.visionAuthor}</p></div>
                </div>
            </section>
        {/if}
    </div>
</div>
{/if}
