<!--
  In conversation: Dr. Wichtig and somebody else of the house in turn.

  Eight issues, another one every day (engine_portal.interviewToday). Each may
  carry one additional question, and it sits BEFORE the closing one - nothing
  follows "letzte Frage". It only exists if there is something to ask about: a
  negotiation that did not go his way, a development talk, or what they think
  of Müller by now. Anyone with root on the network finds an editorial note.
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
        <img class="gc-face gc-big" src={vision.face} alt="">
        <div><h1 class="gc-title">{page.headline}</h1><p class="gc-lead">{page.standfirst}</p></div>
    </div>
    {#each turns as turn, i (turn.q)}
        <p class="gc-asks">{i === 0 ? `${page.interviewer}: ` : ''}{turn.q}</p>
        <!-- The answers carry inline emphasis. Source is the data file, never player input. -->
        <p class="gc-says">{#if i === 0}<span class="gc-who">{page.speaker}:</span>{' '}{/if}{@html turn.a}</p>
    {/each}
    {#if vision.note}<p class="gc-note">{vision.note}</p>{/if}
</article>
{/if}
