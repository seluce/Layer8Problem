<!--
  A drawing in the margin, in the same pen as the writing. The strokes are straight
  lines and arcs (doodles.js); the hand that shook comes from the filter, and its
  seed from the page, so the same cup is never drawn twice alike.
-->
<script>
    import { DOODLES } from './doodles.js';
    let { name, seed = 1, width = '6rem' } = $props();
    const id = $props.id();
</script>

{#if DOODLES[name]}
    <svg viewBox="-3 -3 106 82" style:width aria-hidden="true">
        <filter id="shake-{id}" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={seed % 997} />
            <feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <path d={DOODLES[name]} filter="url(#shake-{id})" />
    </svg>
{/if}

<style>
    svg { flex: none; display: block; overflow: visible; }
    path { fill: none; stroke: var(--pen, #1e3a8a); stroke-width: var(--nib, 2.6); stroke-linecap: round; stroke-linejoin: round; }
</style>
