<!--
  The mail in the pixel look: the window of Müller's mail program, with the
  letter on paper and the replies under it. EmailView.svelte works everything
  out and draws the classic window from the same values.

  The ids and marks are the classic one's: #email-actions for the number keys
  while there is something to answer, data-continue for the confirm key once
  it has been.
-->
<script>
    import { engine } from '../../engine.js';
    import { t } from '../../i18n/i18n.svelte.js';
    import ResultPills from '../ResultPills.svelte';

    let { mail, paragraphs, timestamp, initial, cc, options, outcome, sent, choose, focusOnShow } = $props();

    // Who of the senders has a face in the house, by the id in the data. The
    // private address is the same person; whoever is not here has an initial.
    const FACES = {
        boss: 'wichtig', chantal_marketing: 'chantal', chantal_private: 'chantal', kevin_apprentice: 'kevin', kevin_private: 'kevin',
        egon_caretaker: 'egon', elster_accounts: 'elster', markus_head_of_sales: 'markus', gabi_reception: 'gabi', your_own_thoughts: 'mueller'
    };
    const face = $derived(FACES[mail.senderId] ?? null);
</script>

<div class="px-box px-mail animate-pop-in">
    <div class="px-fuse">
        {#if !outcome}
            {#key mail.id ?? mail.subj}
                <div class="px-fuse-left px-fuse-mail" style="animation-duration: {engine.EMAIL_DURATION_MS}ms"></div>
            {/key}
        {:else if outcome.expired}
            <div class="px-fuse-left px-fuse-mail" style="animation-duration: {engine.EMAIL_EXPIRED_MS}ms"></div>
        {/if}
    </div>

    <div class="px-mail-bar">
        <img src="assets/img/ui/ui_mail.webp" alt="" class="px-hud-icon">
        <span>{t('stage.mail.inbox')}</span>
        <span class="px-clock px-mail-clock">{timestamp}</span>
    </div>

    <div class="px-mail-head">
        <span class="px-mail-face">
            {#if face}<img src="assets/img/chars/{face}.webp" alt="">{:else}{initial}{/if}
        </span>
        <dl>
            <div><dt>{t('stage.mail.from')}</dt><dd class="px-mail-sender">{mail.sender}</dd></div>
            {#if cc}<div><dt>{t('email.cc')}</dt><dd>{cc}</dd></div>{/if}
            <div><dt>{t('stage.mail.subject')}</dt><dd class="px-mail-subject">{mail.subj}</dd></div>
        </dl>
    </div>

    <div class="px-mail-letter">
        {#each paragraphs as line, i}{#if i > 0}<br>{/if}{line}{/each}
    </div>

    {#if outcome}
    <div class="px-mail-foot">
        {#if sent}
            <div class={['px-mail-sent', { 'px-mail-binned': sent.ignoreEmail }]}>
                {#if sent.ignoreEmail}<img src="assets/img/ui/ui_trash.webp" alt={t('email.delete')} class="px-option-icon">{:else}<span aria-hidden="true">&gt;</span>{/if}
                <span class="px-option-text">{sent.t}</span>
            </div>
            {#if sent.r}<p class="px-text">{sent.r}</p>{/if}
        {:else}
            <p class="px-text">{t('email.expired')}</p>
        {/if}
        <div class="px-mail-end">
            <div class="px-pills"><ResultPills m={outcome.m} tickets={outcome.tickets} l={outcome.l} a={outcome.a} b={outcome.b} moves={outcome.moves} /></div>
            <button type="button" data-continue class="px-go" {@attach focusOnShow} onclick={() => engine.closeEmail()}>{t('terminal.btn.continue')}</button>
        </div>
    </div>
    {:else}
    <div id="email-actions" class="px-mail-foot px-options">
        {#each options as o (o.index)}
            <button type="button" class={['px-option', { 'px-option-bin': o.isDelete }]} onclick={(e) => choose(e, o.opt)}>
                {#if o.key}<kbd class="px-key">{o.key}</kbd>{/if}
                {#if o.isDelete}<img src="assets/img/ui/ui_trash.webp" alt={t('email.delete')} class="px-option-icon">{/if}
                <span class="px-option-text">{o.opt.t}</span>
            </button>
        {/each}
    </div>
    {/if}
</div>
