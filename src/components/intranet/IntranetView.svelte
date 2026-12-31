<!--
  The GlobalCorp portal: the browser on Müller's monitor and the page in it.

  Until v4.0.0 this was seven standalone HTML files in an iframe, until 8.1
  seven dark components that said much the same on every visit. Since 8.2 it is
  a company portal of the older kind, light, with pictures of its own, and it
  writes about the day: what Müller did stands there half an hour later in the
  company's version, and the colleagues comment on it (engine/portal.js).

  The browser window, the tabs and the search are interface and come from the
  dictionary; what the pages say comes from data_intranet.js and
  data_portal.js, put together by engine/intranet_pages.js while it is drawn.

  Everything is dressed by portal.css, in two sets of values for the two looks.

  CAUTION: `state` is imported as `game` on purpose. Importing the binding
  under its own name shadows the $state rune, and this component needs the
  rune for the current page. See STRUCTURE.md.
-->
<script>
    import './portal.css';
    import { state as game } from '../../engine/engine_state.svelte.js';
    import { intranetPages } from '../../engine/intranet_pages.js';
    import { engine } from '../../engine.js';
    import { renderRecipe } from '../../engine/recipe.js';
    import { t } from '../../i18n/i18n.svelte.js';

    import IntranetDashboard from './IntranetDashboard.svelte';
    import IntranetNews from './IntranetNews.svelte';
    import IntranetPeople from './IntranetPeople.svelte';
    import IntranetDesk from './IntranetDesk.svelte';
    import IntranetSearch from './IntranetSearch.svelte';
    import IntranetChantal from './IntranetChantal.svelte';
    import IntranetVision from './IntranetVision.svelte';
    import IntranetSales from './IntranetSales.svelte';
    import IntranetCanteen from './IntranetCanteen.svelte';
    import IntranetHR from './IntranetHR.svelte';
    import IntranetImpressum from './IntranetImpressum.svelte';

    // The URLs stay German. They are addresses of a German company's intranet,
    // and that is part of the joke rather than something to translate.
    const HOME = 'hub.globalcorp.internal/';
    const PAGES = $derived([
        { id: 'dashboard', label: t('intranet.nav.dashboard'), url: HOME,                      view: IntranetDashboard, nav: true },
        { id: 'news',      label: t('intranet.nav.news'),      url: HOME + 'aktuelles',        view: IntranetNews,      nav: true },
        { id: 'people',    label: t('intranet.nav.people'),    url: HOME + 'telefonbuch',      view: IntranetPeople,    nav: true },
        { id: 'desk',      label: t('intranet.nav.desk'),      url: HOME + 'selbstbedienung',  view: IntranetDesk,      nav: true },
        { id: 'canteen',   label: t('intranet.nav.canteen'),   url: HOME + 'food-synergies',   view: IntranetCanteen,   nav: true },
        { id: 'chantal',   label: t('intranet.nav.chantal'),   url: HOME + 'mindful',          view: IntranetChantal,   nav: true },
        { id: 'vision',    label: t('intranet.nav.vision'),    url: HOME + 'vision/interview', view: IntranetVision,    nav: true },
        { id: 'sales',     label: t('intranet.nav.sales'),     url: HOME + 'sales/deals',      view: IntranetSales,     nav: true },
        { id: 'hr',        label: t('intranet.nav.hr'),        url: HOME + 'human-capital',    view: IntranetHR,        nav: true },
        // through the foot of the page and through the search only
        { id: 'impressum', label: t('intranet.nav.impressum'), url: HOME + 'legal/impressum',  view: IntranetImpressum },
        { id: 'search',    label: t('intranet.nav.search'),    url: HOME + 'suche',            view: IntranetSearch }
    ]);

    let pageId = $state('dashboard');
    // What the page is about: the entry a search led to, or the words searched for.
    let about = $state(null);
    let typed = $state('');
    let sheet = $state(null);

    const pages = $derived(game.intranetOpen ? intranetPages() : null);
    const current = $derived(PAGES.find(p => p.id === pageId) ?? PAGES[0]);
    // Capitalised, because Svelte 5 renders any component-valued variable
    // directly - <svelte:component> is gone.
    const CurrentPage = $derived(current.view);
    // What waits for him: an article he has not opened, a deal nobody has said a word about.
    const dots = $derived({ news: pages?.news.some(n => n.fresh), sales: pages && !pages.sales.today.said && engine.portalServes() });

    function go(id, what = null) {
        pageId = id;
        about = what;
        if (sheet) sheet.scrollTop = 0;
    }
    function find() {
        if (!typed.trim()) return;
        engine.portalAsk(typed);
        go('search', typed.trim());
    }

    // The open tab stays in sight: on a phone the row scrolls.
    let row = $state(null);
    $effect(() => {
        const tab = pageId && row?.querySelector('[aria-current]');
        if (tab) row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2 });
    });

    // What he has been since the last development talk (engine_talk.js).
    const title = $derived(game.intranetOpen ? renderRecipe(engine.talkTitle()) : null);

    // Every visit starts on the first page.
    $effect(() => {
        if (game.intranetOpen) { pageId = 'dashboard'; about = null; typed = ''; }
    });
</script>

{#if game.intranetOpen}
    <!-- A dialog like every other window (6.4). It opens off a state flag
         rather than through showOverlay; topmostDialog() reads role and
         z-index, so the attributes are all it needs. -->
    <div class="fixed inset-0 bg-black/80 z-1200 flex items-center justify-center md:p-4"
         role="dialog" aria-modal="true" aria-label={t('a11y.dialog.intranet')}>

        <div class={['browser gc', game.stageLive ? 'gc-px' : 'gc-classic']}>
            <div class="gc-chrome">
                <img src="assets/img/motifs/globe.svg" alt="">
                <span class="hidden sm:inline">{t('intranet.tab')}</span>
                <span class="gc-url">https://{current.url}</span>
                <button type="button" class="gc-shut" onclick={() => engine.closeIntranet()} aria-label={t('intranet.close')}>✕</button>
            </div>

            {#if pages}
            {const words = $derived(pages.words.page)}
            <!-- The page itself. Scrolls inside the window, not with the game. -->
            <div class="gc-page" bind:this={sheet}>
                <header class="gc-top">
                    <span class="gc-logo" aria-hidden="true">G</span>
                    <div class="gc-name"><b>GlobalCorp Portal</b><small>{pages.header}</small></div>
                    {#if title}<p class="gc-me"><small>{t('talk.portal.me')}</small><b>{title}</b></p>{/if}
                    <div class="gc-find" role="search">
                        <!-- No <form>: the game runs in one document and a stray submit would reload it. -->
                        <input type="text" bind:value={typed} placeholder={words.search.hint} aria-label={words.search.title} autocomplete="off"
                               onkeydown={(e) => { if (e.key === 'Enter') find(); }}>
                        <button type="button" onclick={find}>{words.search.go}</button>
                    </div>
                </header>

                <nav class="gc-tabs" bind:this={row} aria-label={t('intranet.tab')}>
                    {#each PAGES.filter(p => p.nav) as p (p.id)}
                        <button type="button" onclick={() => go(p.id)} aria-current={pageId === p.id ? 'page' : undefined}>
                            {p.label}{#if dots[p.id]}<i class="gc-dot" title={words.fresh}></i>{/if}
                        </button>
                    {/each}
                </nav>

                <p class="gc-run"><b>{words.breaking}:</b> {pages.breaking}</p>

                <div class="gc-body">
                    {#if pages.notice[current.id]}<p class="gc-week">{pages.notice[current.id]}</p>{/if}
                    <CurrentPage {go} {about} tabs={PAGES.filter(p => p.id !== 'search')} />
                </div>

                <footer class="gc-foot">
                    <button type="button" class="gc-link gc-small" onclick={() => go('impressum')}>{t('intranet.footer.legal')}</button>
                </footer>
            </div>
            {/if}
        </div>
    </div>
{/if}
