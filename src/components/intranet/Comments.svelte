<!-- What the colleagues write under an article or a post, with their faces. -->
<script>
    let { list } = $props();
</script>

{#if list.length}
    <ul class="gc-comments">
        {#each list as c, i (i)}
            <li><img class="gc-face gc-tiny" src={c.face} alt=""><p><span class="gc-who">{c.name}</span> {c.text}</p></li>
        {/each}
    </ul>
{/if}
