import { t, tree } from '../i18n/i18n.svelte.js';
import { formatClock, state } from './engine_state.svelte.js';
import { PEOPLE } from './favours.js';
import { lexiconWord } from './engine_portal.js';
import { radioDayKey } from './engine_radio.js';
import { WEEK_DAY_KEYS } from './engine_week.js';
import { NEWS, VOTE_GIVES, breakingOf, commentsBy, feedOf, newsOf, nowOf, pickOf, portalFace, portalPicture, roomsMixed, surveyOf, themeLine, themeWords } from './portal.js';
import { clearedDeals, wallOn } from './sales.js';
import { mergeTalks } from './talk.js';
import { dayOf, inOrder, storyOf } from './turn.js';

/** The interview that lies out today, with what only some players get to read. */
const visionOf = (page, mine, people) => page && {
    page, face: portalFace(PEOPLE.includes(page.who) ? page.who : people.find(p => p.id === page.who)?.face ?? 'question'),
    extra: mine?.extra ? page[mine.extra] : null,
    note: mine?.note ? page.editorNote : null,
};

/**
 * The company pages, composed WHILE THEY ARE DRAWN.
 *
 * The split this file exists for: engine_portal.buildIntranet() decides what
 * the pages are about - which colleague won, which threshold row the loyalty
 * line falls into - and writes that down as indices and keys; what the house
 * has written about the day follows from the answers (engine/portal.js). Not
 * one sentence of it travels. This function turns those identities into rows,
 * out of the tree that is loaded at the moment of the call.
 *
 * Up to 6.1.1 the deciding step also did the composing, and it ran only when
 * the window opened: a language switch changed the browser frame around the
 * pages and left some three hundred lines of page text standing in the old
 * language. Composing here means the switch is not a special case at all -
 * the pages are simply drawn again, out of the other tree.
 *
 * `tree()` is what makes that work: it reads the language rune on the way
 * past, so a component doing `$derived(intranetPages())` becomes a reader of
 * the language and redraws by itself. The same reason components never
 * import DB - see CLAUDE.md.
 *
 * Returns null while a pool is still loading; every component already
 * guards for that.
 */
export function intranetPages() {
    const src = tree()?.intranet, words = tree()?.portal;
    const data = state.intranetData;
    if (!src || !words || !data) return null;

    const row = (list, i) => (Array.isArray(list) && i != null ? list[i] ?? null : null);

    // Employee of the month. The decision is in `kind`; the words are here.
    const employee =
        data.employee?.kind === 'self' ? { ...src.employeeSelf, self: true }
      : data.employee?.kind === 'best' ? { name: data.employee.name, ...src.employee[data.employee.name],
            // the company photograph; there is none of Müller, and the text says so
            img: tree().chars?.find(c => c.name === data.employee.name)?.img ?? null }
      : { name: src.employeeNone.title, role: '', reason: src.employeeNone.reason, none: true };

    // Human Capital: the condition was checked when the file was opened, the
    // wording lives in data_intranet.js and the count is filled in here.
    const careerNotes = (data.hr?.notes ?? [])
        .map(({ key, count }) => {
            const n = src.hr.careerNotes?.[key];
            return n ? { tone: n.tone, title: String(n.title).replace('{count}', count), text: n.text } : null;
        })
        .filter(Boolean);
    const notes = careerNotes.length ? careerNotes
        : [{ tone: src.hr.traitsNone.tone, title: src.hr.traitsNone.title, text: src.hr.traitsNone.text }];
    const today = radioDayKey(state);

    // What a theme week does to the pages (8.3): a line over each of them, and
    // here and there more than a line. Everything else goes by the career's day.
    const { turn, week, archive } = state, { day } = nowOf(state), career = dayOf(turn, day);
    const visited = !!themeWords(words.themes, week) && week.theme.id === 'visit';
    const once = (what, list) => list[inOrder(turn, what, list.length, career)[0]];

    return {
        employee,
        notice: themeWords(words.themePages, week) ?? {},
        ...portalPages(words, src, data),
        incident: { days: data.incident?.days ?? 0, note: row(src.incident, data.incident?.idx)?.note ?? null },

        // The fixed frame of each page.
        dashboard: { page: src.dashboard.page, welcome: once('welcome', src.dashboard.welcome), facility: once('facility', src.dashboard.facility) },

        vision_quote: row(src.visions, data.visionQuote),
        // while headquarters is in the house, everything is well
        status: visited ? inOrder(turn, 'friendly', words.friendly.length, career, 4).map(i => words.friendly[i])
                        : (data.status ?? []).map(i => row(src.status, i)).filter(Boolean),

        kpi: visited ? words.friendlyKpi
            : data.kpi?.blind
            ? { value: src.kpi.blind.value, text: src.kpi.blind.text }
            : { value: String(data.kpi?.tickets ?? 0),
                text: row(src.kpi.levels, data.kpi?.levelIdx)?.text ?? null },

        chantal: {
            top: data.chantal?.top ? src.chantal[data.chantal.top] : null,
            older: (data.chantal?.olderIdx ?? []).map(i => row(src.chantal.older, i)).filter(Boolean),
            page: src.chantal.page,
        },

        vision: visionOf(row(src.vision.page.issues, data.vision?.issue ?? 0), data.vision, words.people),

        sales: {
            extra: data.sales?.extra ? src.sales[data.sales.extra] : null,
            phoenix: data.sales?.phoenix ? src.sales.phoenix : null,
            page: src.sales.page,
            ...wallPage(src.sales, wallOn(src.sales.pool.length, src.sales.page.deals.length, { turn, day: career, deals: archive.deals })),
            blots: week.active && week.theme?.id === 'audit',
        },

        canteen: {
            ...menuPage(src.canteen.page, { motto: storyOf(turn, day).nth, today, saved: themeWords(words.themeMenu, week) }),
            today,
            service: { ...(src.service[data.canteen?.service] ?? src.service.before) },
            hygiene: row(src.hygiene, data.canteen?.hygieneIdx),
            done: data.canteen?.done ? src.service.done : null,
        },

        impressum: {
            version: data.impressum?.version,
            note: src.impressum.versionNote,
            clause: row(src.impressum.clauses, data.impressum?.clauseIdx),
            page: src.impressum.page,
        },

        hr: {
            page: src.hr.page,
            policy: src.hr.policy,
            support: src.hr.support,
            probation: data.hr?.probation,
            salary: src.hr.salary,
            salaryNote: src.hr.salaryNote,
            loyalty: row(src.hr.loyalty, data.hr?.loyaltyIdx),
            notes,
            documents: [...formsOf(src.hr.page.forms, mergeTalks(archive.talks)), ...src.hr.documents],
            titles: mergeTalks(archive.talks).log.map(f => tree().talk?.titles[f[3]][f[4]]).filter(Boolean).reverse(),
            job: once('jobs', src.hr.jobs),
            applied: state.portal.applied.map(id => src.hr.jobs.find(j => j.id === id)?.title).filter(Boolean),
            cleared: clearedDeals(src.sales.pool.length, turn, archive.deals).map(({ i, said }) => `${src.sales.pool[i].product} (${src.sales.page.said[said]})`),
        },
    };
}

/** The wall of deals: the one that wants a word today, those of the days before as cards, and the old successes. */
function wallPage({ page, pool }, { today, running, printed }) {
    const card = ({ i, said, over }) => {
        const d = pool[i], how = over ? d.out[said ?? 'yes'] : { tone: 'pilot', badge: page.pilot, text: d.pilot };
        return { key: d.id, pic: d.pic, customer: d.customer, product: d.product, tone: how.tone, badge: how.badge,
                 rows: [{ label: page.promiseLabel, text: d.promise, secret: true }, { label: page.saidLabel, text: page.saidLong[said ?? 'none'] }, { label: page.standLabel, text: how.text }] };
    };
    const d = pool[today.i];
    return {
        today: { ...d, said: today.said, reply: today.said ? d.re[today.said] : null },
        wall: [...running.map(card), ...printed.map(i => ({ key: page.deals[i].customer, ...page.deals[i], rows: page.deals[i].rows.map((r, n) => ({ ...r, secret: n === 0 })) }))]
    };
}

/**
 * The plan of the week. The dishes never change, GlobalCorp FM reads them out
 * by the weekday; the kitchen changes its motto, and with it what it says of
 * them. In the week of savings every day up to today has lost something.
 */
function menuPage(page, { motto, today, saved }) {
    const week = [null, ...page.mottos][motto % (page.mottos.length + 1)], upTo = page.menu.findIndex(r => r.id === today);
    const menu = page.menu.map((r, n) => {
        const [classic, veggie] = week?.notes[r.id] ?? [r.classic.note, r.veggie.note];
        return { ...r, classic: { ...r.classic, note: classic }, veggie: { ...r.veggie, note: veggie }, saved: n <= upTo ? saved?.[n] ?? null : null };
    });
    return { page, menu, motto: week?.lead ?? null, dish: menu[upTo] ?? null };
}

/** The signed forms of the development talks as papers for his file, the newest first. */
function formsOf(form, { n: held, log }) {
    const { talk } = tree();
    if (!talk) return [];
    return log.map(([day, key, verdict, lean, title, pay, goal], n) => ({
        id: `talk-${day}-${n}`, pic: 'form', name: fill(form.name, { n: held - log.length + n + 1 }), intro: fill(form.intro, { day }),
        paragraphs: [(talk.verdicts[key] ?? talk.verdicts.mixed)[verdict], `${form.title} ${talk.titles[lean][title]}`, `${form.pay} ${talk.pay[pay]}`, `${form.goal} ${talk.goals[goal].name}`]
    })).reverse();
}

/* ---------- the portal's own pages (8.2) ---------- */

const fill = (text, values) => Object.entries(values).reduce((s, [k, v]) => s.replace(`{${k}}`, v), String(text ?? ''));

/** What the portal has written today, what can be done on it, and what he has done. */
function portalPages(words, src, data) {
    const { page } = words, now = nowOf(state), { runId: run, turn } = state, mine = state.portal;

    // A colleague under the name the interface gives them, a department under
    // its own, everybody else as the directory has them.
    // i18n-uses: favour.name.kevin, favour.name.chantal, favour.name.egon, favour.name.wichtig
    // i18n-uses: favour.name.elster, favour.name.markus, favour.name.gabi
    const voice = (id) => {
        if (PEOPLE.includes(id)) return { name: t(`favour.name.${id}`), face: portalFace(id) };
        const v = words.voices[id] ?? words.people.find(p => p.id === id);
        return { name: v?.name ?? id, face: portalFace(v?.face ?? 'question') };
    };
    const comments = (list, entry) => list.slice(0, commentsBy(entry, list.length, now)).map(([who, text]) => ({ ...voice(who), who, text }));
    const counted = (n) => (n === 0 ? page.comments.none : n === 1 ? page.comments.one : fill(page.comments.many, { n }));
    // i18n-uses: week.day.mon, week.day.tue, week.day.wed, week.day.thu, week.day.fri
    const when = ({ day, at }) => fill(day === now.day ? page.today : day === now.day - 1 ? page.yesterday : page.earlier,
        { time: formatClock(at), day: t(`week.day.${WEEK_DAY_KEYS[day - 1] ?? 'mon'}`) });

    const news = newsOf(state.answers, now).map(n => {
        const a = words.news[n.id], told = a?.told?.[`${n.ev}/${n.key}`];
        if (!a) return null;
        const said = comments([...(a.say ?? []), ...(told ? [told] : [])], n);
        return { id: n.id, key: `news/${n.id}`, pic: portalPicture(NEWS[n.id][0]), from: a.from, head: a.head, text: a.text, when: when(n), at: n,
                 fresh: data.fresh.includes(n.id), comments: said, counted: counted(said.length) };
    }).filter(Boolean);

    const today = radioDayKey(state);
    const feed = feedOf(src.feed, { turn, now, flagAt: state.flagAt }).map(p => {
        const post = p.saga ? words.saga[p.saga][p.part] : src.feed[p.i], key = p.saga ? `${p.saga}/${p.part}` : post.id;
        const liked = mine.likes.includes(key), n = 1 + pickOf(23, `${run}/${key}`) + (liked ? 1 : 0);
        return { key, ...voice(post.who), who: post.who, text: post.text, time: formatClock(p.at), liked,
                 likes: post.who === 'wichtig' ? page.likesAll : fill(page.likes, { n }), comments: comments(post.say ?? [], { day: now.day, at: p.at }) };
    });

    const voted = mine.votes[now.day], survey = words.surveys[voted ? voted[0] : surveyOf(words.surveys.length, turn, now.day)];
    const rooms = roomsMixed(words.people.length, state.week);
    // What the house shows as the result never had anything to do with the
    // votes: the answer it wants leads, whatever was asked.
    const shares = [6 + pickOf(8, `${run}/a`), 0, 1 + pickOf(4, `${run}/c`)];
    shares[1] = 100 - shares[0] - shares[2];

    return {
        words, news, feed,
        header: fill(page.signedIn, { day: t(`week.day.${today}`), time: formatClock(now.time) }),
        breaking: themeLine(words.themes, state.week, now.time) ?? words.breaking[breakingOf(words.breaking.length, turn, now)],
        survey: { q: survey.q, opts: survey.opts.map(([text], i) => ({ text, share: shares[i], shown: fill(page.surveyShare, { n: shares[i] }) })), voted: voted ? voted[1] : null,
                  reply: voted ? survey.opts[voted[1]][1] : null, gives: voted ? VOTE_GIVES[voted[1]] : null },
        people: words.people.map((p, i) => ({ ...p, img: portalFace(p.face), where: words.people[rooms?.[i] ?? i].where })),
        nominees: PEOPLE.map(id => ({ id, ...voice(id) })),
        nominee: mine.nominee ? voice(mine.nominee).name : null,
        rooms: words.rooms,
        room: mine.room ? { ...words.rooms.find(r => r.id === mine.room.id), until: formatClock(mine.room.until), over: now.time >= mine.room.until } : null,
        tickets: words.ticket,
        ticket: mine.ticket ? words.ticket.find(x => x.id === mine.ticket) : null,
        rating: mine.rated ? { stars: mine.rated, text: words.rating[mine.rated - 1] } : null,
        // What the personnel file knows of his visits.
        traces: {
            asked: mine.asked.map(id => words.search.find(e => e.id === id)?.words[0]).filter(Boolean),
            votes: Object.values(mine.votes).map(([s, o]) => ({ q: words.surveys[s]?.q, a: words.surveys[s]?.opts[o]?.[0] })).filter(v => v.q),
            pinned: Object.values(state.board.own).map(([id]) => tree().board?.find(n => n.id === id)?.title).filter(Boolean)
        }
    };
}

/**
 * What a search finds: [{ kind, id, title, text, to }], `to` the page it leads
 * to. The lexicon's own entry first; then whatever carries the word in a name
 * or a headline, at least three letters of it.
 */
export function findIn(pages, text, tabs) {
    const typed = String(text ?? '').trim().toLowerCase();
    if (!pages || !typed) return [];
    const word = lexiconWord(text), out = word ? [{ kind: 'word', id: word.id, title: word.title, text: word.text }] : [];
    if (typed.length < 3) return out;
    const has = (...parts) => parts.some(x => String(x ?? '').toLowerCase().includes(typed));
    for (const p of tabs) if (has(p.label)) out.push({ kind: 'page', id: p.id, title: p.label, text: p.url, to: p.id });
    for (const p of pages.people) if (has(p.name, p.role)) out.push({ kind: 'people', id: p.id, title: p.name, text: `${p.role} · ${p.where}`, to: 'people' });
    for (const r of pages.rooms) if (has(r.name)) out.push({ kind: 'room', id: r.id, title: r.name, text: r.note, to: 'desk' });
    for (const n of pages.news) if (has(n.head, n.from)) out.push({ kind: 'news', id: n.id, title: n.head, text: `${n.from}, ${n.when}`, to: 'news' });
    return out;
}
