import { DB } from '../data.js';
import { itemNameValue } from './recipe.js';

// Up to 8.0 the backpack wrote two lines into the log that its sheet shows now.
// A day saved with one of them still has to read:
// i18n-uses: log.item.reminder, log.item.passive

export const inventory = {

    // --- INVENTORY SYSTEM ---
    // Contents are rendered by components/InventoryView.svelte from
    // state.inventory; this only opens the window. `id` is the item it opens
    // at, from the quick slots.
    openInventory: function(id = null) {
        const modal = document.getElementById('inventory-modal');
        if (!modal) return;
        this.state.inventoryOpen = true;
        this.showOverlay(modal);
        this.emit('openInventory', id);
    },

    closeInventory: function() {
        this.state.inventoryOpen = false;
        this.hideOverlay('inventory-modal');
        this.emit('closeInventory');
    },

    // --- ITEM SYSTEM ---

    /** Minutes until an item can be used again, 0 when it can. Each item has a
     *  clock of its own, so a flattened stress ball does not lock the doll. */
    itemWait: function(id) {
        const cooldown = DB.items[id]?.use?.cooldown;
        return cooldown ? Math.max(0, cooldown - (this.state.time - (this.state.itemCooldowns?.[id] ?? -100000))) : 0;
    },

    /**
     * The line an item writes when it is not ready yet.
     *
     * Built in ONE place because two call it: this file, and the quick slots.
     * Those assembled it themselves with tf() - and tf() returns a finished
     * SENTENCE, so a cooldown line was pinned to the language it was clicked
     * in while every other line in the log followed a switch. A recipe travels
     * as an identity and renders on the way out.
     *
     * The fallback is a recipe too now, for the same reason: it used to be the
     * one half of this line that could still freeze.
     */
    itemCooldownLine: function(id, wait) {
        const item = DB.items?.[id];
        // The item says how it phrases its own pause; the fallback keeps a new
        // item from sounding like the stress ball.
        const line = item?.use?.wait
            ? { ref: { p: 'items', i: id, path: ['use', 'wait'] } }
            : { k: 'item.cooldown.fallback',
                v: { item: item ? itemNameValue(id) : { k: 'item.fallbackName' } } };
        return { k: 'log.item.cooldown', v: { line, wait } };
    },

    /**
     * Use this item? What it does and what the sheet says about it comes from
     * data_items.js; this only asks what is about timing and settings.
     *
     * `sure` comes from the sheet beside the backpack (ItemSheet.svelte),
     * which has said all of it already: asking there again was a second
     * window with the same words.
     */
    askUseItem: function(id, sure = false) {
        // The one place the engine ASKS instead of telling: during step 8 the
        // tutorial refuses everything but the doughnut, and the window stays
        // shut. See engine_hooks.js.
        if (!this.allowsItem(id)) return;

        // Egon is taking stock (8.1): nothing leaves the backpack until then.
        if (this.itemsShut?.()) { this.log(this.itemsShutLine(), 'text-red-400'); return; }

        // The run is lost, and the screen that says so shows these figures.
        if (this.state.pendingEnd?.isWin === false) { this.log({ k: 'log.item.tooLate' }, 'text-red-400'); return; }

        // The cooldown before the window. The item says how it phrases its own
        // pause; the fallback keeps a new item from sounding like the stress
        // ball.
        const wait = this.itemWait(id);
        if (wait > 0) { this.log(this.itemCooldownLine(id, wait), 'text-slate-400'); return; }

        // The chronicle is read, not used.
        if (id === 'corp_chronicles') { this.showLoreModal(); return; }

        this.state.pendingItem = id;
        if (this.state.oneClickItem || sure) this.confirmUseItem();
        else this.showOverlay('item-confirm-modal');     // ItemConfirm.svelte
    },

    /** Confirmed - actually do it. */
    confirmUseItem: function() {
        this.playAudio('ui');
        const id = this.state.pendingItem;
        if (!id) return;

        this.closeItemConfirm(); // window shut

        const item = DB.items[id];
        const use = item?.use;
        // An end that was queued before the item has its own button, on the
        // result that stands there.
        const queued = this.state.pendingEnd;

        if (use) {
            // Items marked keep survive being used and go on cooldown instead
            // of leaving the backpack. Everything else has to actually be in
            // the backpack before it can take effect.
            let takes = true;
            if (item.keep) {
                if (use.cooldown) this.state.itemCooldowns[id] = this.state.time;
            } else {
                const index = this.state.inventory.findIndex(i => i.id === id);
                if (index > -1) this.state.inventory.splice(index, 1);
                else takes = false;
            }

            if (takes) {
                // Both bounds on every stat. Until 6.1.1 a and l only had the
                // floor, while the comment below claimed parity with the event
                // path - a positive use.a/use.l overshot 100 for one frame
                // until updateUI re-clamped.
                // Each of the three floats its number, the way every other
                // path does. Until 6.2 only `b` below had one - and exactly
                // ONE item raises the boss radar (voodoo_doll), while all six
                // others relieve aggro or laziness. So the silent case was
                // the ordinary one: the bar moved and nothing said so.
                if (use.a) {
                    this.state.al = Math.max(0, Math.min(100, this.state.al + use.a));
                    this.showFloatingText('val-al', use.a);
                }
                if (use.l) {
                    this.state.fl = Math.max(0, Math.min(100, this.state.fl + use.l));
                    this.showFloatingText('val-fl', use.l);
                }
                // b and rep make trade-off items possible: relief now, paid
                // for on the boss's radar or in someone's regard. Same clamps
                // as the event path, so an item cannot do what an event may not.
                if (use.b) {
                    this.state.cr = Math.max(0, Math.min(100, this.state.cr + use.b));
                    this.showFloatingText('val-cr', use.b);
                }
                if (use.rep) this.applyReputation(use.rep);
                // The day curve has to see this. An item can move three stats
                // at once, and without a point the chart drew a straight line
                // through the change - and the diary, which derives its peak
                // from the same history, could call such a day calm.
                this.recordStatPoint();
                this.log({ ref: { p: 'items', i: id, path: ['use', 'log'] } }, use.color, true);
                // and Müller uses it in the pixel look (stage/src/sim/items.js)
                this.stageItem?.(id);
            }
        }

        this.updateUI(); // redraw the bars

        // updateUI ran checkEndConditions, and an item alone can end the day
        // (a use.b that lands the radar on 100 with the warning spent). Every
        // sibling that applies effects follows up - resolveTerminal via its
        // result button, resolveEmail with exactly this call - but here the
        // fired state sat stranded: buttons enabled, saveDay refusing, and the
        // ending only surfaced after the next unrelated event.
        if (queued?.isNight) this.refreshNightEnd();        // it carries what the item changed
        // Closing time waits for the scene that is open, as it does without
        // the item: Friday's meeting may well begin after half past four.
        else if (!queued && this.state.terminal?.mode === 'event' && this.state.activeEvent
                 && this.state.pendingEnd && this.state.pendingEnd.isWin !== false) this.state.pendingEnd = null;
        if (this.state.pendingEnd && !queued) {
            this.state.pendingItem = null;
            this.emit('confirmUseItem');
            this.finishGame();
            return;
        }

        this.state.pendingItem = null;
        this.emit('confirmUseItem');
    },

    /**
     * Throws an item away. The sheet has asked first (ItemSheet.svelte).
     *
     * The backpack holds ten pieces and nothing stacks, which is the point -
     * but across a whole week that turns into a lock: tools bypass the cap
     * when they are picked up, so a hoarder ends up unable to take any
     * consumable at all. Throwing something away turns that dead end back
     * into a decision - keep the screwdriver, or make room for the donut.
     *
     * Not a trophy: they cost no capacity and stand for something that
     * happened.
     */
    discardItem: function(id) {
        const i = this.state.inventory.findIndex(entry => entry.id === id);
        if (i === -1 || !DB.items[id] || DB.items[id].quest) return;

        this.playAudio('ui');
        this.state.inventory.splice(i, 1);
        this.log({ k: 'log.item.discarded', v: { item: itemNameValue(id) } }, 'text-slate-400 italic');
        this.updateUI();
        this.saveDay();
    },

    closeItemConfirm: function() {
        this.playAudio('ui');
        this.hideOverlay('item-confirm-modal');
        this.state.pendingItem = null;
        this.emit('closeItemConfirm');
    },

};