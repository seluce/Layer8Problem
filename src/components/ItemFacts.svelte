<!--
  What a sheet says about an item: its picture, its line, what it does and what
  becomes of it. The archive and the backpack show the same (Sheet.svelte).
-->
<script>
    import { t, tf } from '../i18n/i18n.svelte.js';

    let { item } = $props();
    let broken = $state(null);

    // i18n-uses: stat.lazy, stat.aggro, stat.boss.short
    const NAMES = { l: 'stat.lazy', a: 'stat.aggro', b: 'stat.boss.short' };
    const signed = (v) => (v > 0 ? '+' : '−') + Math.abs(v);
    const effect = $derived(item.quest ? null : item.use ? item.use.desc
        : item.passive ? tf('archive.effect.passive', { who: item.passive.onChar, what: Object.keys(NAMES).filter(k => item.passive[k]).map(k => `${t(NAMES[k])} ${signed(item.passive[k])}`).join(', ') })
        : t('archive.effect.event'));
    // Not for what works on its own: its effect says so already.
    // i18n-uses: item.kind.trophy, item.kind.reusable, item.kind.consumed
    const kind = $derived(item.passive ? null : t(`item.kind.${item.quest ? 'trophy' : item.keep ? 'reusable' : 'consumed'}`));
</script>

<div class={['show item-ground', { trophy: item.quest }]}>
    {#if item.img && broken !== item.img}<img src={item.img} alt="" loading="eager" decoding="async" onerror={() => (broken = item.img)}>{:else}<span class="icon">{item.icon}</span>{/if}
</div>
<p class="flavor">{item.flavor ?? t('item.noInfo')}</p>
{#if effect}<section><h4>{t('item.confirm.effect')}</h4><p>{effect}</p></section>{/if}
{#if kind}<section><h4>{t('archive.kind')}</h4><p>{kind}</p></section>{/if}
