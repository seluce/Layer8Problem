<!--
  The telephone directory. Ringing somebody up says one of two lines, in turn;
  nothing comes of it, and nothing is kept.
-->
<script>
    import { intranetPages } from '../../engine/intranet_pages.js';

    let { about } = $props();

    const data  = $derived(intranetPages());
    const words = $derived(data?.words.page ?? null);
    const list  = $derived((data?.people ?? []).toSorted((a, b) => (b.id === about) - (a.id === about)));

    // Who has been rung how often on this visit, and who is on the line.
    let rung = $state({});
    let line = $state(null);
    function call(id) {
        line = id;
        rung[id] = (rung[id] ?? 0) + 1;
    }
</script>

{#if data}
<h1 class="gc-title">{words.peopleTitle}</h1>
<p class="gc-lead">{words.peopleIntro}</p>
<ul class="gc-cards">
    {#each list as p (p.id)}
        <li class={['gc-card', { 'gc-hit': p.id === about }]}>
            <div class="gc-row">
                <img class="gc-face" src={p.img} alt="">
                <div><h3>{p.name}</h3><p class="gc-small">{p.role}</p></div>
                <span class="gc-ext"><span class="sr-only">{words.ext} </span>{p.ext}</span>
            </div>
            <p>{p.where}</p>
            <p class="gc-note">{p.note}</p>
            {#if line === p.id}<p class="gc-reply" role="status">{p.call[(rung[p.id] - 1) % p.call.length]}</p>{/if}
            <button type="button" class="gc-btn" onclick={() => call(p.id)}>{words.call}</button>
        </li>
    {/each}
</ul>
{/if}
