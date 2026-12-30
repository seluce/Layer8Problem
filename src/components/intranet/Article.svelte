<!-- One article: the company's version of what happened, and the comments under it. -->
<script>
    import Comments from './Comments.svelte';
    let { article, words } = $props();
</script>

<article class="gc-article">
    <div class="gc-row">
        <img class="gc-pic" src={article.pic} alt="">
        <div>
            <h2>{article.head} {#if article.fresh}<span class="gc-new">{words.fresh}</span>{/if}</h2>
            <p class="gc-small">{article.from} · {article.when}</p>
            <p style="margin-top: 0.25rem">{article.text}</p>
        </div>
    </div>
    <Comments list={article.comments} />
</article>
