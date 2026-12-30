<!-- Every article so far, the newest first, or the one somebody came for on top. -->
<script>
    import { intranetPages } from '../../engine/intranet_pages.js';
    import Article from './Article.svelte';

    let { about } = $props();

    const data  = $derived(intranetPages());
    const words = $derived(data?.words.page ?? null);
    const list  = $derived((data?.news ?? []).toSorted((a, b) => (b.id === about) - (a.id === about)));
</script>

{#if data}
<div class="gc-narrow">
    <h1 class="gc-title">{words.newsTitle}</h1>
    <p class="gc-lead">{words.newsIntro}</p>
    <div class="gc-cols" style="grid-template-columns: minmax(0, 1fr)">
        {#each list as article (article.id)}
            <div class="gc-box"><div class="gc-in"><Article {article} {words} /></div></div>
        {:else}
            <div class="gc-box"><p class="gc-in">{words.noNews}</p></div>
        {/each}
    </div>
</div>
{/if}
