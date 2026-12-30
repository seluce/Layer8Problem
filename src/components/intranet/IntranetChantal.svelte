<!--
  Chantal's blog. The top post follows what the team thinks of Müller; between
  the thresholds of the team view (+20 / -20) she has no reason to write about
  him, and only two of the older posts stand there, others on every visit.

  The paragraphs carry <strong> and <em> and go through {@html}. They are
  authored in data_intranet.js, never player input.
-->
<script>
    import { intranetPages } from '../../engine/intranet_pages.js';

    const blog  = $derived(intranetPages()?.chantal ?? null);
    const page  = $derived(blog?.page ?? null);
    const posts = $derived([blog?.top, ...(blog?.older ?? [])].filter(Boolean));
</script>

{#if page}
<div class="gc-narrow">
    <div class="gc-row" style="align-items: center; margin-bottom: 0.875rem">
        <img class="gc-face gc-big" src="assets/img/chars/chantal.webp" alt="">
        <div><h1 class="gc-title gc-pinkish">{page.title}</h1><p>{page.subtitle}</p></div>
    </div>
    <div class="gc-cols" style="grid-template-columns: minmax(0, 1fr)">
        {#each posts as post (post.title)}
            <article class="gc-sheet">
                <h2 class="gc-pinkish">{post.title}</h2>
                <p class="gc-small" style="margin-top: 0">{post.time}</p>
                {#each post.paragraphs as text, i (i)}<p>{@html text}</p>{/each}
                <p class="gc-who">{#each page.signoff ?? [] as line, i (i)}{line}<br>{/each}</p>
            </article>
        {/each}
    </div>
</div>
{/if}
