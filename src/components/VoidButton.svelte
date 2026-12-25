<!--
  Frau Elster at a result: the answer's aggro and radar can still be cancelled
  (engine_favours.voidResult). Beside the pills it is about, in both looks.
-->
<script>
    import { state } from '../engine/engine_state.svelte.js';
    import { engine } from '../engine.js';
    import { t, tf } from '../i18n/i18n.svelte.js';
    import { GIVES } from '../engine/favours.js';
    import { catchOf, personOf } from '../engine/favour_view.js';

    const offered = $derived(engine.canVoid());
    const price = $derived(offered && !catchOf('elster').none ? tf('favour.void.cost', { n: GIVES.elster.hook.excuses }) : '');
    const key = $derived(state.showHotkeys ? (state.keyBinds.favour ?? '').replace(/^Arrow/, '').toUpperCase() : '');
</script>

{#if offered}
    <button type="button" data-favour-void title={catchOf('elster').text} onclick={() => engine.voidResult()}
            class={state.stageLive ? 'px-void' : 'inline-flex items-center gap-2 rounded-full border border-amber-400 bg-amber-950/60 hover:bg-amber-900/70 text-amber-300 text-sm font-bold p-0.5 pr-3 transition-colors'}>
        <img src={personOf('elster')?.img} alt={personOf('elster')?.name} class={state.stageLive ? '' : 'w-8 h-8 rounded-full object-cover bg-slate-700'}>
        <span>{t('favour.void')}{#if price}<span class="font-normal"> {price}</span>{/if}</span>
        {#if key}<kbd class={state.stageLive ? 'px-key' : 'key-hint'}>{key}</kbd>{/if}
    </button>
{/if}
