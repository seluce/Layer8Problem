<!--
  The last sheet of a theme week (8.3): what it came to, and who the others
  were. In the folder once Friday's question is answered, and on the end
  screen's page, where the week itself is over already - so the theme, the day
  and the answers are handed in. There it lists the `cases` as well, because
  nothing beside it does; a visit has told of its four in the letter.
-->
<script>
    import { state as game } from '../../engine/engine_state.svelte.js';
    import { renderRecipe } from '../../engine/recipe.js';
    import { casesOf, closingOf } from '../../engine/theme_folder.js';
    import CaseLine from './CaseLine.svelte';

    let { theme, day, cases = false } = $props();
    const sheet = $derived(game.weeksThere ? closingOf(theme, day, game.answers) : null);
    const rows = $derived(sheet && cases && theme.id !== 'visit' ? casesOf(theme, day, game.answers, true).filter(row => row.come) : []);
</script>

{#if sheet}
    <article class={['closing', { px: game.stageLive }]}>
        <!-- no h3: the end screen writes its own by hand, and this is a letter -->
        <p class="head" role="heading" aria-level="3">{renderRecipe(sheet.head)}</p>
        {#if sheet.why}<p class="why">{renderRecipe(sheet.why)}</p>{/if}
        <div class="word">
            {#if sheet.pic}<img src={sheet.pic} alt="" width="64" height="64">{/if}
            <div>
                {#if sheet.lead}<p class="lead">{renderRecipe(sheet.lead)}</p>{/if}
                {#each sheet.lines as line, i (i)}<p>{renderRecipe(line)}</p>{/each}
            </div>
        </div>
        {#if rows.length}<ol>{#each rows as row (row.on)}<li><CaseLine {row} /></li>{/each}</ol>{/if}
        {#if sheet.others.length}
            <h4>{renderRecipe(sheet.also)}</h4>
            <ul>{#each sheet.others as one, i (i)}<li><img src={one.pic} alt="" width="36" height="36"><p><strong>{renderRecipe(one.name)}</strong> {renderRecipe(one.text)}</p></li>{/each}</ul>
        {/if}
    </article>
{/if}

<style>
    .closing { padding: 0.875rem 1.125rem 1.125rem; background: #fdfbf4; color: #29324a; font-size: 0.9375rem; line-height: 1.45; text-align: left; overflow-wrap: break-word; hyphens: auto; box-shadow: 0 2px 8px rgb(0 0 0 / 0.35); }
    .closing.px { box-shadow: 0 0 0 3px var(--px-ink), 5px 6px 0 2px rgb(0 0 0 / 0.3); }
    .head { padding-bottom: 0.375rem; margin-bottom: 0.625rem; border-bottom: 3px solid #a3363c; color: #8a272e; font-size: 1.125rem; font-weight: 800; line-height: 1.25; }
    .px .head { font: 700 1.375rem/1.2 var(--px-font); }
    .why { margin-bottom: 0.625rem; font-style: italic; }
    .word { display: flex; gap: 0.875rem; align-items: flex-start; }
    .word > div { min-width: 0; }
    .word img { flex: none; width: 4rem; height: 4rem; padding: 0.25rem; background: #cfe0e6; }
    .lead { font-weight: 800; color: #1b2338; margin-bottom: 0.1875rem; }
    h4 { margin: 0.875rem 0 0.375rem; font-size: 0.9375rem; font-weight: 800; color: #1b2338; }
    .px h4 { font: 700 1.0625rem/1.2 var(--px-font); }
    li { display: flex; border-top: 1px solid #d8dbe2; }
    ol { margin-top: 0.875rem; }
    ol li { flex-wrap: wrap; gap: 0.5rem 0.75rem; align-items: center; padding: 0.5rem 0; }
    ul li { gap: 0.625rem; align-items: flex-start; padding: 0.375rem 0; }
    ul p { min-width: 0; }
    ul img { flex: none; width: 2.25rem; height: 2.25rem; padding: 0.125rem; background: #e3e9ec; }
</style>
