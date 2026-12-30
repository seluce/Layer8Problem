<!--
  The CEO interview.

  The printed interview is fixed. What changes is one additional question,
  and it sits BEFORE the closing one - nothing follows "letzte Frage". It only
  exists if there is something to ask about: a negotiation that did not go his
  way, or the question of whether GlobalCorp uses its own technology in-house,
  which leads to an IT department Dr. Wichtig either praises or has to think
  about first. Anyone with root on the network also finds an editorial note.
-->
<script>
    import { intranetPages } from '../../engine/intranet_pages.js';

    const vision = $derived(intranetPages()?.vision ?? null);
    const page   = $derived(vision?.page ?? null);
    const turns  = $derived(!page ? [] : [...page.turns.slice(0, -1),
        ...(vision.extra ? [{ q: vision.extra.question, a: vision.extra.answer }] : []), page.turns.at(-1)]);
</script>

{#if page}
<article class="gc-sheet gc-narrow">
    <span class="gc-badge">{page.badge}</span>
    <div class="gc-row">
        <img class="gc-face gc-big" src="assets/img/chars/wichtig.webp" alt="">
        <div><h1 class="gc-title">{page.headline}</h1><p class="gc-lead">{page.standfirst}</p></div>
    </div>
    {#each turns as turn, i (turn.q)}
        <p class="gc-asks">{i === 0 ? `${page.interviewer}: ` : ''}{turn.q}</p>
        <!-- The answers carry inline emphasis. Source is the data file, never player input. -->
        <p class="gc-says">{#if i === 0}<span class="gc-who">{page.ceo}:</span>{' '}{/if}{@html turn.a}</p>
    {/each}
    {#if vision.note}<p class="gc-note">{vision.note}</p>{/if}
</article>
{/if}
