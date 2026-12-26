<!--
  The open backpack behind the things in it (InventoryView.svelte): the lid
  thrown back, the zip round the opening, the net in front. One drawing of
  960 by 800, twice: with round corners, or in steps of four pixels.

  The seams between the compartments are drawn here, so it is told how many
  there are. On a phone the bag is long and scrolls, and is made of boxes
  instead (the styles in InventoryView).
-->
<script>
    let { px, columns, rows } = $props();

    // A box with round corners - or with corners that go round in steps.
    function box(x, y, w, h, r) {
        if (!px) return `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`;
        const arc = [0, 1, 2, 3, 4].map(i => [Math.cos, Math.sin].map(f => Math.round((r - r * f(i / 8 * Math.PI)) / 4) * 4));
        const quarter = arc.flatMap(([a, b], i) => (i ? [[arc[i - 1][0], b], [a, b]] : [[a, b]]));
        const back = [...quarter].reverse();
        const round = [
            ...quarter.map(([a, b]) => [x + a, y + b]), ...back.map(([a, b]) => [x + w - a, y + b]),
            ...quarter.map(([a, b]) => [x + w - a, y + h - b]), ...back.map(([a, b]) => [x + a, y + h - b])
        ];
        return `M${round.map(p => p.join(' ')).join('L')}z`;
    }

    // back to front; the third is the colour the classic look uses instead
    const BEHIND = [
        [400, -26, 160, 80, 32, '#6d2f10'], [428, 0, 104, 60, 20, '#161b2b'],            // the loop
        [-6, 470, 70, 270, 24, '#8a4716'], [896, 470, 70, 270, 24, '#8a4716'],           // side pockets
        [76, 16, 808, 150, 48, '#a14c18', 'url(#bag-lid)'],
        [24, 118, 912, 676, 64, '#bd6b25', 'url(#bag-body)'],
        [52, 146, 856, 412, 36, '#2a2f3e'], [72, 166, 816, 372, 20, '#5f6d86', 'url(#bag-lining)'],
        [884, 330, 30, 24, 8, '#d8b45c'], [892, 354, 14, 54, 6, '#d8b45c'],              // the slider of the zip
        [72, 590, 816, 180, 28, '#7a4a1c']                                               // the net
    ];
    // light and shade of the pixels
    const EDGES = [
        ['M124 20h712v4h-712z', '#d17a3c'], ['M88 122h784v6h-784z', '#e59a4e'], ['M88 780h784v10h-784z', '#7f3f12'],
        ['M28 190h6v530h-6z', '#d88a3e'], ['M926 190h6v530h-6z', '#8a4716'], ['M76 170h808v14h-808z', '#48546c']
    ];
    const SEAMS = 'M8 494V720M952 494V720M120 40H840M100 66V118M860 66V118M84 610H876';
    const inner = $derived([
        ...Array.from({ length: columns - 1 }, (_, i) => `M${72 + (i + 1) * 816 / columns} 178V530`),
        ...Array.from({ length: rows - 1 }, (_, i) => `M80 ${174 + (i + 1) * 356 / rows}H880`)
    ].join(''));
    const thread = $derived(px ? { width: 4, dash: '12 8' } : { width: 2.5, dash: '9 7' });
</script>

<svg viewBox="0 0 960 800" aria-hidden="true" shape-rendering={px ? 'crispEdges' : 'auto'}>
    <defs>
        <linearGradient id="bag-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9772c" /><stop offset="1" stop-color="#9a5018" /></linearGradient>
        <linearGradient id="bag-lid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a3d12" /><stop offset="1" stop-color="#b0561c" /></linearGradient>
        <linearGradient id="bag-lining" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a566e" /><stop offset="0.12" stop-color="#6a7990" /><stop offset="1" stop-color="#5c6a83" /></linearGradient>
        <pattern id="bag-net" width="16" height="16" patternUnits="userSpaceOnUse">
            {#if px}<path d="M0 0h4v4h-4zM4 4h4v4h-4zM8 8h4v4h-4zM12 12h4v4h-4zM12 0h4v4h-4zM8 4h4v4h-4zM4 8h4v4h-4zM0 12h4v4h-4z" fill="#1d2434" opacity="0.34" />
            {:else}<path d="M0 0L16 16M16 0L0 16" stroke="#1d2434" stroke-width="1.6" opacity="0.34" />{/if}
        </pattern>
    </defs>
    {#each BEHIND as [x, y, w, h, r, flat, soft] (`${x} ${y}`)}
        <path d={box(x, y, w, h, r)} fill={px ? flat : soft ?? flat} stroke={px ? '#14141f' : '#2a1408'} stroke-width={px ? 8 : 3} paint-order="stroke" />
    {/each}
    <path d={box(72, 590, 816, 180, 28)} fill="url(#bag-net)" />
    <path d="M{px ? 72 : 80} 604h{px ? 816 : 800}v12h-{px ? 816 : 800}z" fill="#8a3d12" />
    {#if px}{#each EDGES as [d, fill] (d)}<path {d} {fill} />{/each}{/if}
    <path d={box(62, 156, 836, 392, 28)} fill="none" stroke="#c9d0de" stroke-width="8" stroke-dasharray={px ? '8 8' : '6 6'} />
    <path d={SEAMS} fill="none" stroke="#f0b568" stroke-width={thread.width} stroke-dasharray={thread.dash} />
    <path d={inner} fill="none" stroke="#a9b5ca" stroke-width={thread.width} stroke-dasharray={thread.dash} />
</svg>

<style>
    svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
</style>
