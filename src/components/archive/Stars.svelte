<!-- One star per difficulty an achievement was earned on; the size and the
     colour are the surrounding text's. -->
<script>
    import { tf } from '../../i18n/i18n.svelte.js';
    let { n, all = 3 } = $props();
</script>

<span class="stars" role="img" aria-label={tf('archive.stars', { n, all })}>{#each { length: all }, i (i)}<i class={{ off: i >= n }}></i>{/each}</span>

<style>
    .stars { display: inline-flex; gap: 0.125em; }
    i { width: 1em; height: 1em; background: currentColor; clip-path: polygon(50% 0, 63% 34%, 100% 37%, 71% 60%, 81% 97%, 50% 76%, 19% 97%, 29% 60%, 0 37%, 37% 34%); }
    /* The star still missing is the text's own colour, faint - or, on a ground
       where that vanishes, the colour the surroundings give it. */
    .off { background: var(--off, color-mix(in srgb, currentColor 28%, transparent)); }
</style>
