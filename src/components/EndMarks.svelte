<!--
  What HR put on the time card: the valve and the written warning, each a small
  stamp. In a week there is one of each for all five days, so they stand under
  the week's table as well.
-->
<script>
    import { state as game } from '../engine/engine_state.svelte.js';
    import { t } from '../i18n/i18n.svelte.js';
</script>

{#if game.rageWarningReceived || game.chefWarningReceived}
    <p class={{ px: game.stageLive }}>
        {#if game.rageWarningReceived}<span class="valve">{t('dayReport.valveUsed')}</span>{/if}
        {#if game.chefWarningReceived}<span class="warned">{t('team.reprimanded')}</span>{/if}
    </p>
{/if}

<style>
    p { flex: none; display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem 1.5rem; }
    span { padding: 0.25rem 0.625rem 0.3125rem; border: 2px solid; border-radius: 3px; font-weight: 800; font-size: 0.75rem; line-height: 1.1; white-space: nowrap; opacity: 0.9; }
    .px span { border-width: 3px; border-radius: 0; font: 700 1rem/1.1 var(--px-font); }
    .valve { color: #b4500a; rotate: -3deg; }
    .warned { color: #b3261e; rotate: 2deg; }
</style>
