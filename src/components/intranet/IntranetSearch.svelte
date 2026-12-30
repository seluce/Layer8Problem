<!-- What a search found; a hit leads to its page. `about` is what was typed. -->
<script>
    import { findIn, intranetPages } from '../../engine/intranet_pages.js';
    import { pickOf } from '../../engine/portal.js';

    let { go, about, tabs } = $props();

    const data  = $derived(intranetPages());
    const words = $derived(data?.words.page ?? null);
    const hits  = $derived(findIn(data, about, tabs));
    const none  = $derived(data ? data.words.searchNone[pickOf(data.words.searchNone.length, about)] : '');
</script>

{#if data}
<div class="gc-narrow">
    <h1 class="gc-title">{hits.length ? (hits.length === 1 ? words.found.one : words.found.many.replace('{n}', hits.length)).replace('{word}', about) : words.search.none}</h1>
    {#if hits.length}
        <ul class="gc-cards" style="grid-template-columns: minmax(0, 1fr)">
            {#each hits as h (h.kind + h.id)}
                <li class="gc-card">
                    <p class="gc-small">{words.kinds[h.kind]}</p>
                    <h3>{#if h.to}<button type="button" class="gc-link" onclick={() => go(h.to, h.id)}>{h.title}</button>{:else}{h.title}{/if}</h3>
                    <p>{h.text}</p>
                </li>
            {/each}
        </ul>
    {:else}
        <p class="gc-sheet">{none}</p>
    {/if}
</div>
{/if}
