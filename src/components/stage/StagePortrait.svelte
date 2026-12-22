<!--
  Who the scene is with, at the left of a card in the pixel look: the
  colleague's portrait with their name on a sign, the initials of somebody who
  has none, or - with nobody in particular - the picture of what the scene is
  about (engine/motifs.js), and the drawing of its kind where it has none.
-->
<script>
    let { person = null, name = null, initials = '', img = '', icon = '', motif = null } = $props();
    // A picture that does not load gives way to the drawing of the kind.
    let lost = $state(null);
</script>

<div class="px-portrait">
    <div class="px-portrait-box">
        {#if person?.img}
            <img src={person.img} alt="" class="px-portrait-face">
        {:else if name}
            <span class="px-portrait-initials" aria-hidden="true">{initials}</span>
        {:else if motif && motif !== lost}
            <img src={motif} alt="" class="px-portrait-motif" onerror={() => (lost = motif)}>
        {:else}
            <img src={img} alt="" class="px-portrait-icon"
                 onerror={(e) => e.currentTarget.outerHTML = `<span class="text-4xl">${icon}</span>`}>
        {/if}
    </div>
    {#if name}<span class="px-sign px-portrait-name">{name}</span>{/if}
</div>
