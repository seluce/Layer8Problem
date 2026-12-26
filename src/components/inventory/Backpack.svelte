<!--
  The open backpack behind the things in it (InventoryView.svelte): the lid
  thrown back, the zip round the opening, a padded compartment for every thing,
  the net in front. One drawing of 960 by 800, twice: with round corners, or in
  steps of four pixels.

  The compartments are drawn here, so it is told how many there are. The colours
  are the bag's own (.bag in InventoryView), because on a phone it is long,
  scrolls and is made of boxes in the same cloth.
-->
<script>
    let { px, columns, rows } = $props();

    // A box with round corners - or with corners that go round in steps.
    function box(x, y, w, h, r) {
        if (!px) return `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`;
        const arc = [0, 1, 2, 3, 4, 5, 6].map(i => [Math.cos, Math.sin].map(f => Math.round((r - r * f(i / 12 * Math.PI)) / 4) * 4));
        const quarter = arc.flatMap(([a, b], i) => (i ? [[arc[i - 1][0], b], [a, b]] : [[a, b]]));
        const back = [...quarter].reverse();
        const round = [
            ...quarter.map(([a, b]) => [x + a, y + b]), ...back.map(([a, b]) => [x + w - a, y + b]),
            ...quarter.map(([a, b]) => [x + w - a, y + h - b]), ...back.map(([a, b]) => [x + a, y + h - b])
        ];
        return `M${round.map(p => p.join(' ')).join('L')}z`;
    }

    // back to front: the colour, the ground the classic look has instead, and
    // the boxes - a second one is the hole in the first
    const BEHIND = [
        ['--strap', '', [-14, 236, 96, 470, 44], [12, 264, 60, 414, 28]],     // the shoulder straps
        ['--strap', '', [878, 236, 96, 470, 44], [888, 264, 60, 414, 28]],
        ['--strap', '', [388, -26, 184, 90, 36], [416, -2, 128, 60, 16]],     // the loop to carry it by
        ['--lid', 'url(#bag-lid)', [84, 14, 792, 190, 84]],
        ['--cloth', 'url(#bag-cloth)', [24, 118, 912, 676, 76]],
        ['--strap', '', [52, 146, 856, 412, 40]]                              // the tape of the zip
    ];
    const IN_FRONT = [
        ['--teeth', '', [888, 326, 28, 24, 8]], ['--pull', '', [892, 350, 20, 72, 8]],
        ['--net', 'url(#bag-net)', [72, 594, 816, 176, 36]],
        ['--pull', '', [64, 584, 832, 24, 8]]                                 // its elastic
    ];
    // light and shade of the pixels
    const EDGES = [
        ['M424 -22h112v4h-112zM-10 284h4v372h-4z', '--strap-lit'], ['M172 18h616v4h-616z', '--lid-lit'],
        ['M104 122h752v6h-752zM28 200h6v510h-6z', '--cloth-lit'], ['M926 200h6v510h-6zM104 780h752v10h-752z', '--cloth-dim'],
        ['M896 354h4v60h-4zM72 588h816v4h-816z', '--pull-lit']
    ];
    const snap = (n) => (px ? Math.round(n / 4) * 4 : n);
    const cells = $derived(Array.from({ length: rows * columns }, (_, i) => {
        const [x, x2] = [0, 1].map(on => snap(72 + (i % columns + on) * 816 / columns + (on ? -6 : 6)));
        const [y, y2] = [0, 1].map(on => snap(176 + (Math.floor(i / columns) + on) * 352 / rows + (on ? -4 : 4)));
        return [x, y, x2 - x, y2 - y];
    }));
</script>

{#snippet part([col, soft, ...boxes])}
    <path d={boxes.map(b => box(...b)).join('')} fill={!px && soft ? soft : `var(${col})`} fill-rule="evenodd" stroke={px ? 'var(--ink)' : 'var(--edge)'} stroke-width={px ? 8 : 3} paint-order="stroke" />
{/snippet}

<svg viewBox="0 0 960 800" aria-hidden="true" shape-rendering={px ? 'crispEdges' : 'auto'}>
    <defs>
        <linearGradient id="bag-cloth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ced5e1" /><stop offset="1" stop-color="#b5becf" /></linearGradient>
        <linearGradient id="bag-lid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#246b7d" /><stop offset="1" stop-color="#2a788a" /></linearGradient>
        <linearGradient id="bag-net" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8699" /><stop offset="1" stop-color="#277486" /></linearGradient>
        <linearGradient id="bag-cell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6c7b97" /><stop offset="1" stop-color="#7d8ba7" /></linearGradient>
        <pattern id="bag-mesh" width="16" height="16" patternUnits="userSpaceOnUse">
            {#if px}<path d="M0 0h4v4h-4zM8 8h4v4h-4z" fill="var(--mesh)" />
            {:else}<circle cx="4" cy="4" r="2.2" fill="var(--mesh)" /><circle cx="12" cy="12" r="2.2" fill="var(--mesh)" />{/if}
        </pattern>
    </defs>
    {#each BEHIND as piece, i (i)}{@render part(piece)}{/each}
    <path d={box(62, 156, 836, 392, 32)} fill="none" stroke="var(--teeth)" stroke-width="4" stroke-dasharray={px ? '4 4' : '3 3'} />
    <path d={box(72, 166, 816, 372, 24)} fill="var(--lining)" />
    {#each cells as [x, y, w, h], i (i)}
        <path d={box(x, y, w, h, 12)} fill={px ? 'var(--cell)' : 'url(#bag-cell)'} />
        {#if px}<path d="M{x + 12} {y + h - 4}h{w - 24}v4h{24 - w}z" fill="var(--cell-lit)" />{/if}
    {/each}
    {#each IN_FRONT as piece, i (i)}
        {@render part(piece)}
        {#if piece[0] === '--net'}<path d={box(...piece[2])} fill="url(#bag-mesh)" />{/if}
    {/each}
    {#if px}{#each EDGES as [d, col] (col)}<path {d} fill="var({col})" />{/each}{/if}
</svg>

<style>
    svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
</style>
