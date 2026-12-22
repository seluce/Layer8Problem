<!--
  GlobalCorp FM among the tools of the pixel look, where it is in reach on
  every screen: a radio with a lamp. The set on Müller's desk does the same
  while the floor is in the picture (StageSigns.svelte), and F from the
  keyboard. What the five states are and what a press does:
  TerminalHeader.svelte and engine_radio.js.
-->
<script>
    import { state } from '../../engine/engine_state.svelte.js';
    import { engine } from '../../engine.js';
    import { t, tf } from '../../i18n/i18n.svelte.js';

    // i18n-uses: fm.later, fm.play, fm.cancel, fm.stop
    const LOOK = {
        idle:  { lamp: 'px-lamp',          tip: 'fm.later' },
        ready: { lamp: 'px-lamp px-ready', tip: 'fm.play' },
        asked: { lamp: 'px-lamp px-asked', tip: 'fm.cancel' },
        onair: { lamp: 'px-lamp px-onair', tip: 'fm.stop' },
    };
    const look = $derived(state.stageLive ? LOOK[state.fmStation] ?? null : null);
    const key = $derived((state.keyBinds.radio ?? '').replace(/^Arrow/, '').toUpperCase());
    const tip = $derived(!look ? '' : key && state.fmStation !== 'idle' ? tf('term.narrate.withKey', { action: t(look.tip), key }) : t(look.tip));

    // Lets go of the focus like its twin in TerminalHeader, for Space's sake.
    const press = (e) => { engine.askRadio(); e.currentTarget.blur(); };
</script>

{#if look}
    <button type="button" data-fm-station class="px-tool" aria-disabled={state.fmStation === 'idle'}
            aria-label="{t('fm.station')}: {t(look.tip)}" aria-keyshortcuts={key || undefined} onclick={press}>
        <svg viewBox="0 0 16 16" class="px-tool-icon" aria-hidden="true" shape-rendering="crispEdges">
            <path fill="#14141f" d="M11 1h1v1h-1zM10 2h1v1h-1zM9 3h1v1H9zM1 4h14v10H1z" />
            <path fill="#9c4a33" d="M2 5h12v8H2z" />
            <path fill="#efe6cf" d="M3 6h5v6H3zM9 6h4v2H9z" />
            <path fill="#14141f" d="M4 7h1v1H4zM6 7h1v1H6zM4 9h1v1H4zM6 9h1v1H6zM11 6h1v2h-1zM10 9h3v3h-3z" />
        </svg>
        <span class={look.lamp} aria-hidden="true"></span>
        <span class="px-tip">{t('fm.station')}<br>{tip}</span>
    </button>
{/if}
