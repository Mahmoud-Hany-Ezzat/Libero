(() => {
    "use strict";

    /* ================= ثوابت وأدوات ================= */
    const GROUPS = ["GK", "DEF", "MID", "FWD"];
    const CATS = window.LIBERO_CATEGORIES;
    const catById = (id) => CATS.find((c) => c.id === id);
    const PLAYERS = window.LIBERO_PLAYERS;

    const BUDGET = 100;
    const SLOTS = [
        "GK",
        "DEF",
        "DEF",
        "DEF",
        "DEF",
        "MID",
        "MID",
        "MID",
        "FWD",
        "FWD",
        "FWD",
    ];
    const G_ONE = {
        GK: "حارس مرمى",
        DEF: "مدافع",
        MID: "لاعب وسط",
        FWD: "مهاجم",
    };
    const G_LINE = {
        GK: "الحراسة",
        DEF: "الدفاع",
        MID: "الوسط",
        FWD: "الهجوم",
    };
    const DEFAULT_NAMES = ["الفريق الأزرق", "الفريق الأحمر"];
    const INCS = [1, 5, 10];
    const STORE = "libero:v1";
    const VERSION = "0.0.6";
    const reducedMotion = matchMedia(
        "(prefers-reduced-motion: reduce)",
    ).matches;

    const $ = (s, r = document) => r.querySelector(s);
    const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const esc = (s) =>
        String(s).replace(
            /[&<>"']/g,
            (c) =>
                ({
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#39;",
                })[c],
        );
    const ar = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
    const avg = (a) =>
        a.length ? a.reduce((s, p) => s + p.r, 0) / a.length : 60;

    const tier = (r) =>
        r >= 90
            ? { c: "legend", t: "أسطورة ببلاش!" }
            : r >= 85
              ? { c: "great", t: "صفقة العمر" }
              : r >= 80
                ? { c: "good", t: "لعيب محترم" }
                : r >= 75
                  ? { c: "meh", t: "ماشي حاله" }
                  : { c: "flop", t: "يا نهار أبيض!" };

    /* ================= الحالة ================= */
    const app = $("#app");
    let S = load() || newState();
    let timers = [];
    let wheelRot = 0;
    let spinning = false;
    let speed = 1;
    let MATCH = null;

    // keep: حالة الألعاب التانية، عشان مزاد جديد ميمسحهاش
    function newState(names, keep = {}) {
        return {
            screen: "home",
            back: null,
            cat: null,
            names: names || ["", ""],
            teams: null,
            pool: null,
            round: 0,
            lot: null,
            bids: [],
            opener: 0,
            handed: false,
            reveal: null,
            result: null,
            xo: keep.xo || null,
            spy: keep.spy || null,
            who: keep.who || null,
        };
    }
    function save() {
        try {
            localStorage.setItem(STORE, JSON.stringify(S));
        } catch (e) {
            /* مفيش مساحة؟ مش مشكلة */
        }
    }
    function load() {
        try {
            const s = JSON.parse(localStorage.getItem(STORE));
            if (!s || !s.screen) return null;
            if (s.screen === "match") s.screen = "lineup";
            if (s.screen === "spin") s.screen = "home";
            if (s.cat && !catById(s.cat)) return null;
            return s;
        } catch (e) {
            return null;
        }
    }
    const teamName = (i) => (S.names[i] || "").trim() || DEFAULT_NAMES[i];
    const cat = () => catById(S.cat);

    function clearTimers() {
        timers.forEach(clearTimeout);
        timers = [];
    }
    function later(fn, ms) {
        timers.push(setTimeout(fn, ms));
    }
    function go(screen) {
        clearTimers();
        S.screen = screen;
        save();
        render();
        window.scrollTo({ top: 0 });
    }
    function render() {
        app.innerHTML = VIEWS[S.screen]();
        AFTER[S.screen]?.();
    }

    const topbar = (
        end = `<button class="reset" data-act="reset">ابدأ من الأول</button>`,
    ) =>
        `<div class="topbar"><button class="mark" data-act="home" aria-label="الصفحة الرئيسية">ليبرو</button>${end}</div>`;

    /* ================= العجلة ================= */
    // شعار الفئة: صورة لو موجودة في data.js (logo)، وإلا شارة مرسومة
    function emblem(c, size) {
        const h = size / 2;
        const disc = `<circle r="${h}" fill="#f6f8f3" stroke="rgba(10,18,14,.35)" stroke-width="2"/>`;
        if (c.logo) {
            const p = h * 0.6; // ربع القطر ضرب √٢ أقل من نص القطر، فالشعار مايخرجش برّه الدايرة
            return `${disc}<image href="${esc(c.logo)}" x="${-p}" y="${-p}" width="${p * 2}" height="${p * 2}" preserveAspectRatio="xMidYMid meet"/>`;
        }
        return `${disc}<text class="emblem-mark" fill="${c.color}" font-size="${(c.mark || "").length > 2 ? h * 0.62 : h * 0.8}" text-anchor="middle" dominant-baseline="central">${esc(c.mark || c.short.slice(0, 2))}</text>`;
    }

    function wheelSVG() {
        const n = CATS.length,
            seg = 360 / n,
            R = 150;
        const pt = (a, r) => {
            const rad = ((a - 90) * Math.PI) / 180;
            return [
                +(r * Math.cos(rad)).toFixed(2),
                +(r * Math.sin(rad)).toFixed(2),
            ];
        };
        let s = "";
        CATS.forEach((c, i) => {
            const a0 = i * seg,
                a1 = a0 + seg;
            const [x0, y0] = pt(a0, R),
                [x1, y1] = pt(a1, R);
            s += `<path d="M0 0 L${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1} Z" fill="${c.color}" stroke="#0a120e" stroke-width="3"/>`;
            const mid = (a0 + seg / 2).toFixed(2);
            // الاسم قريب من الحافة والشعار تحته، والاتنين واقفين لما القطعة توصل للسهم
            s += `<g transform="rotate(${mid})">
        <text y="${-R * 0.84}" text-anchor="middle" dominant-baseline="central" class="wheel-label">${c.short}</text>
        <g transform="translate(0 ${-R * 0.57})">${emblem(c, 58)}</g>
      </g>`;
        });
        return `<svg viewBox="-160 -160 320 320" aria-hidden="true"><circle r="157" fill="#0a120e"/>${s}</svg>`;
    }

    function spinResultHTML() {
        const c = cat();
        return `<div class="result-card" style="--c:${c.color}">
      <svg class="result-emblem" viewBox="-30 -30 60 60" aria-hidden="true">${emblem(c, 56)}</svg>
      <p class="kicker">${S.picking ? "اخترتوا" : "العجلة وقفت على"}</p>
      <h2>${c.name}</h2>
      <p>هتبنوا <b>${c.title}</b></p>
      <div class="row">${S.picking ? "" : '<button class="btn ghost" data-act="spin">لِف تاني</button>'}<button class="btn primary" data-act="toTeams">يلا بينا</button></div>
    </div>`;
    }

    // اختيار الدوري باليد بدل العجلة
    function pickerHTML() {
        return `<ul class="cat-picker" aria-label="اختاروا الدوري">${CATS.map(
            (c) =>
                `<li><button data-act="pickCat" data-id="${c.id}" aria-pressed="${S.cat === c.id}" style="--c:${c.color}">
        <span class="cat-logo"><img src="${esc(c.logo)}" alt="" width="40" height="40" decoding="async"></span>${esc(c.name)}</button></li>`,
        ).join("")}</ul>`;
    }
    function pickCat(id) {
        if (!catById(id)) return;
        S.cat = id;
        save();
        app.querySelectorAll('[data-act="pickCat"]').forEach((b) =>
            b.setAttribute("aria-pressed", String(b.dataset.id === id)),
        );
        const box = $("#spinResult");
        box.innerHTML = spinResultHTML();
        box.scrollIntoView({
            block: "nearest",
            behavior: reducedMotion ? "auto" : "smooth",
        });
    }
    function setPicking(on) {
        if (spinning || !!S.picking === on) return;
        S.picking = on;
        S.cat = null;
        save();
        render();
    }

    function doSpin() {
        if (spinning) return;
        spinning = true;
        const n = CATS.length,
            seg = 360 / n;
        const i = rnd(0, n - 1);
        const target = i * seg + seg / 2 + (Math.random() - 0.5) * seg * 0.7;
        const cur = ((wheelRot % 360) + 360) % 360;
        const delta = (360 - target - cur + 720) % 360;
        wheelRot += 360 * 6 + delta;
        const dur = reducedMotion ? 600 : 4800;
        const w = $("#wheel");
        $("#spinResult").innerHTML = "";
        $(".wheel-hub").disabled = true;
        w.style.transition = `transform ${dur}ms cubic-bezier(.12,.7,.08,1)`;
        w.style.transform = `rotate(${wheelRot}deg)`;
        later(() => {
            spinning = false;
            S.cat = CATS[i].id;
            save();
            $(".wheel-hub").disabled = false;
            $("#spinResult").innerHTML = spinResultHTML();
            if (navigator.vibrate) navigator.vibrate(30);
        }, dur + 80);
    }

    /* ================= المزاد ================= */
    function startAuction() {
        S.pool = Object.fromEntries(
            GROUPS.map((g) => [g, PLAYERS.pool(S.cat, g)]),
        );
        S.teams = [0, 1].map(() => ({ budget: BUDGET, players: [] }));
        S.round = 0;
        S.reveal = null;
        S.result = null;
        nextLot();
    }

    function takeFrom(g, p) {
        const pool = S.pool[g];
        const idx = pool.indexOf(p);
        if (idx >= 0) pool.splice(idx, 1);
        return p;
    }

    function nextLot() {
        const g = SLOTS[S.round];
        const pool = S.pool[g];
        const stars = pool.filter((p) => p.r >= 86);
        const cand = stars.length
            ? stars
            : [...pool].sort((a, b) => b.r - a.r).slice(0, 2);
        S.lot = cand.length
            ? { ...takeFrom(g, pick(cand)) }
            : { n: "لعيب من الناشئين", r: 62, g };
        S.bids = [];
        S.opener = S.round % 2; // الفريقين بيتبادلوا مين يفتح المزاد
        S.handed = false;
    }

    // مين عليه الدور يفتح المزاد (null لو المزايدة بدأت)
    function openTeam() {
        if (S.bids.length) return null;
        const o = S.opener ?? S.round % 2;
        return S.teams[o].budget < 1 ? 1 - o : o;
    }
    const turnTeam = () => (S.bids.length ? 1 - bidState().team : openTeam());

    function handOver() {
        const o = openTeam();
        if (o == null || S.handed) return;
        S.opener = 1 - o;
        S.handed = true;
        save();
        render();
    }

    function drawFree(g) {
        const pool = S.pool[g];
        if (!pool.length) return { n: "لعيب من الناشئين", r: 62, g };
        // القرعة مايلة للضعفا شوية: الأسطورة المجانية تحصل، بس مش كل مرة
        const w = (p) => (p.r < 80 ? 4 : p.r < 88 ? 2.5 : 1);
        let x = Math.random() * pool.reduce((s, p) => s + w(p), 0);
        let chosen = pool[pool.length - 1];
        for (const p of pool) {
            x -= w(p);
            if (x <= 0) {
                chosen = p;
                break;
            }
        }
        return { ...takeFrom(g, chosen) };
    }

    const bidState = () =>
        S.bids.length ? S.bids[S.bids.length - 1] : { amount: 0, team: null };

    function bid(team, inc) {
        const cur = bidState();
        const amount = cur.amount + inc;
        if (cur.team === team || amount > S.teams[team].budget) return;
        if (cur.team == null && openTeam() !== team) return;
        S.bids.push({ amount, team });
        save();
        render();
        const a = $(".bid-now .amount");
        if (a && !reducedMotion) a.classList.add("bump");
        if (navigator.vibrate) navigator.vibrate(12);
    }

    function sell() {
        const cur = bidState();
        if (cur.team == null) return;
        const w = cur.team,
            l = 1 - w;
        const g = S.lot.g;
        S.teams[w].budget -= cur.amount;
        S.teams[w].players.push({ ...S.lot, price: cur.amount });
        const free = drawFree(g);
        S.teams[l].players.push({ ...free, price: 0 });
        S.reveal = {
            type: "sold",
            winner: w,
            amount: cur.amount,
            lot: fullName(S.lot),
            frees: { [l]: free },
            flipped: false,
        };
        save();
        render();
    }

    function passLot() {
        // محدش عايزه: بيخرج من المزاد خالص (مش بيرجع للقرعة)، وكل فريق بياخد لعيب مجاني
        // والمزاد اللي بعده بيبقى على لعيب جديد
        const g = S.lot.g;
        const f0 = drawFree(g),
            f1 = drawFree(g);
        S.teams[0].players.push({ ...f0, price: 0 });
        S.teams[1].players.push({ ...f1, price: 0 });
        S.reveal = {
            type: "pass",
            lot: fullName(S.lot),
            frees: { 0: f0, 1: f1 },
            flipped: false,
        };
        save();
        render();
    }

    function nextRound() {
        S.reveal = null;
        S.round++;
        if (S.round >= SLOTS.length) {
            go("lineup");
            return;
        }
        nextLot();
        save();
        render();
        window.scrollTo({ top: 0 });
    }

    function teamChip(i) {
        const t = S.teams[i];
        const list = t.players
            .map(
                (p) =>
                    `<li><span>${esc(fullName(p))}</span><em>${p.price ? ar(p.price) + " م" : "ببلاش"}</em></li>`,
            )
            .join("");
        return `<div class="chip t${i}">
      <p class="chip-name">${esc(teamName(i))}</p>
      <p class="chip-budget">${ar(t.budget)} <small>مليون باقي</small></p>
      <details><summary>اللعيبة (${ar(t.players.length)})</summary>${list ? `<ul>${list}</ul>` : "<p>لسه مفيش</p>"}</details>
    </div>`;
    }

    function bidder(i, cur) {
        const t = S.teams[i];
        const open = openTeam();
        const waiting = cur.team == null && open !== i;
        const btns = INCS.map((inc) => {
            const dis =
                waiting || cur.team === i || cur.amount + inc > t.budget;
            return `<button class="inc" data-act="bid" data-t="${i}" data-inc="${inc}" ${dis ? "disabled" : ""} aria-label="${esc(teamName(i))} يزوّد ${inc} مليون">+${ar(inc)}</button>`;
        }).join("");
        const note =
            cur.amount + 1 > t.budget
                ? '<p class="broke">الفلوس مش مكفية</p>'
                : waiting
                  ? `<p class="broke">مستني ${esc(teamName(open))} يفتح</p>`
                  : cur.team === i
                    ? '<p class="broke">هو اللي فوق دلوقتي</p>'
                    : "";
        const pass =
            open === i && !S.handed && S.teams[1 - i].budget >= 1
                ? `<button class="hand" data-act="handOver">مش هيفتح؟ الدور للتاني</button>`
                : "";
        const turn = turnTeam() === i && cur.amount + 1 <= t.budget;
        return `<div class="bidder t${i}${turn ? " turn" : ""}"><p class="bidder-name">${turn ? '<span class="turn-tag">دوره</span>' : ""}${esc(teamName(i))} ${open === i ? "يفتح" : "يزوّد"}</p><div class="incs">${btns}</div>${note}${pass}</div>`;
    }

    // النسخة (زي "نسخة تشيلسي") بتظهر في المزاد والتشكيلة بس. المعلق بيستخدم p.n لوحده
    const fullName = (p) => (p.version ? `${p.n} (${p.version})` : p.n);
    const nameHTML = (p) =>
        esc(p.n) +
        (p.version ? ` <small class="ver">(${esc(p.version)})</small>` : "");

    // صورة اللعيب، ولو ملوش صورة: أول حرف من اسمه
    function face(p, cls = "") {
        const src = PLAYERS.photo(p);
        const initial = `<span class="initial" aria-hidden="true">${esc([...p.n.trim()][0] || "؟")}</span>`;
        const img = src
            ? `<img src="${esc(src)}" alt="" width="144" height="144" decoding="async" onerror="this.remove()">`
            : "";
        return `<span class="face ${cls}">${initial}${img}</span>`;
    }

    function freeCard(i, p, flipped) {
        const tr = tier(p.r);
        return `<div class="free t${i}">
      <p class="label">لعيب ${esc(teamName(i))} المجاني</p>
      <div class="card tier-${tr.c}${flipped ? " flipped" : ""}">
        <div class="card-inner">
          <div class="card-face card-back">؟</div>
          <div class="card-face card-front">${face(p)}<h3>${nameHTML(p)}</h3><p class="tier">${tr.t}</p></div>
        </div>
      </div>
    </div>`;
    }

    function revealView() {
        const R = S.reveal;
        const last = S.round >= SLOTS.length - 1;
        const head =
            R.type === "sold"
                ? `<div class="deal"><p class="kicker">اتباع!</p><p><b class="tname t${R.winner}">${esc(teamName(R.winner))}</b> خد <b>${esc(R.lot)}</b> بـ <b>${ar(R.amount)} مليون</b></p></div>`
                : `<div class="deal"><p class="kicker">محدش زايد</p><p><b>${esc(R.lot)}</b> خرج من المزاد، وكل فريق هياخد لعيب مجاني</p></div>`;
        const ids = Object.keys(R.frees).map(Number);
        const cards = ids
            .map((i) => freeCard(i, R.frees[i], R.flipped))
            .join("");
        const btn = R.flipped
            ? `<button class="btn primary big" data-act="next">${last ? "شوف التشكيلتين" : "المزاد اللي بعده"}</button>`
            : `<button class="btn primary big" data-act="flip">اكشف المجاني</button>`;
        return `<div class="overlay" role="dialog" aria-modal="true" aria-label="نتيجة المزاد"><div class="sheet">${head}<div class="frees${ids.length > 1 ? " two" : ""}">${cards}</div>${btn}</div></div>`;
    }

    /* ================= التشكيلة ================= */
    function teamSheet(i, showPrice = true) {
        const t = S.teams[i];
        const ovr = Math.round(avg(t.players));
        const lines = ["FWD", "MID", "DEF", "GK"]
            .map((g) => {
                const ps = t.players.filter((p) => p.g === g);
                if (!ps.length) return "";
                return `<div class="line"><p class="line-name">${G_LINE[g]}</p>${ps
                    .map((p) => {
                        const tr = tier(p.r);
                        return `<div class="pl">${face(p)}<span class="nm">${nameHTML(p)}</span><span class="meta">${showPrice ? `<span class="price">${p.price ? ar(p.price) + " مليون" : "ببلاش"}</span>` : ""}<span class="rt tier-${tr.c}">${ar(p.r)}</span></span></div>`;
                    })
                    .join("")}</div>`;
            })
            .join("");
        return `<div class="sheet-team t${i}"><div class="sheet-head"><h3>${esc(teamName(i))}</h3><span class="ovr">${ar(ovr)}<small>التقييم</small></span></div>${lines}</div>`;
    }

    /* ================= المحاكاة ================= */
    // الجمل نفسها في js/commentary.js
    const { say, remember } = window.LIBERO_COMMENTARY;
    const KINDS = ["Corner", "Free", "Long", "Solo", "Counter"];
    const minutesAr = (n) =>
        n === 1 ? "دقيقة" : n === 2 ? "دقيقتين" : ar(n) + " دقايق";

    function simulate() {
        const T = S.teams;
        const N = (i) => teamName(i);
        const st = T.map((t) => {
            const by = (g) => t.players.filter((p) => p.g === g);
            return {
                gk: avg(by("GK")),
                def: avg(by("DEF")),
                mid: avg(by("MID")),
                att: avg(by("FWD")),
            };
        });
        const mult = [1, 1];
        const off = [new Set(), new Set()];
        const booked = [new Set(), new Set()];
        const score = [0, 0];
        const goals = [];
        const frames = [];
        const sc = () => `${N(0)} ${ar(score[0])} – ${ar(score[1])} ${N(1)}`;
        const active = (i, gs) =>
            T[i].players.filter((p) => gs.includes(p.g) && !off[i].has(p.n));
        const gkOf = (i) =>
            T[i].players.find((p) => p.g === "GK") || { n: "الحارس", r: 70 };
        const weighted = (arr, w) => {
            if (!arr.length) return null;
            let x = Math.random() * arr.reduce((s, p) => s + w(p), 0);
            for (const p of arr) {
                x -= w(p);
                if (x <= 0) return p;
            }
            return arr[arr.length - 1];
        };
        const GW = { GK: 0, DEF: 0.7, MID: 2.4, FWD: 6 };
        const shooterOf = (i) =>
            weighted(
                active(i, ["DEF", "MID", "FWD"]),
                (p) => GW[p.g] * Math.pow(p.r / 80, 3),
            ) || { n: "لعيب", r: 70 };
        const mk = (type, team, key, o) => ({
            type,
            team,
            text: say(key, o),
            score: [...score],
        });
        const worst = [0, 0]; // أكبر فرق اتأخر بيه كل فريق، عشان نعرف الريمونتادا

        // الجون بيتحكي حسب الموقف: هاتريك، تعادل، وقت قاتل، لعيب ببلاش…
        function goalKey(a, sh, m, h, kind, assist) {
            const diff = score[a] - score[1 - a];
            const mine = goals.filter(
                (g) => g.team === a && g.n === sh.n && !g.og,
            ).length;
            if (mine === 3) return "goalHat";
            if (h === 1 && m >= 86 && diff === 1) return "goalLateWinner";
            if (diff === 0 && worst[a] >= 2) return "goalComeback";
            if (h === 1 && m >= 86 && diff === 0) return "goalLateLevel";
            if (h === 0 && m <= 5 && score[a] + score[1 - a] === 1)
                return "goalEarly";
            const state =
                diff === 0
                    ? "goalEqualizer"
                    : diff < 0
                      ? "goalPullBack"
                      : diff === 1
                        ? score[1 - a]
                            ? "goalLead"
                            : "goalOpener"
                        : diff === 2
                          ? "goalSecond"
                          : "goalRout";
            const story = [state];
            if (mine === 2) story.push("goalBrace", "goalBrace");
            if (sh.r < 75) story.push("goalFlop", "goalFlop");
            if (sh.price === 0) story.push("goalFree0");
            if (sh.price >= 25) story.push("goalPricey");
            const how = kind
                ? "goal" + kind
                : assist && Math.random() < 0.5
                  ? "goalAssist"
                  : "goal";
            return Math.random() < 0.5 ? pick(story) : how;
        }

        // وقت هادي: لعب عادي، قفشات، جمهور، أو كلام على حالة الماتش
        function quietKey(t, m) {
            const diff = score[t] - score[1 - t];
            const keys = ["play", "play", "play", "fun", "fun", "crowd"];
            if (diff > 0 && m >= 60) keys.push("leading");
            if (diff < 0 && m >= 60) keys.push("trailing");
            if (off[t].size) keys.push("shorthanded", "shorthanded");
            return pick(keys);
        }

        frames.push({
            label: ar(0),
            events: [mk("ko", null, "kickoff", { a: N(0), b: N(1) })],
        });
        let quiet = 0;

        [
            [1, 45, rnd(1, 3)],
            [46, 90, rnd(2, 5)],
        ].forEach(([s, e, add], h) => {
            for (let m = s; m <= e + add; m++) {
                const label = m <= e ? ar(m) : ar(e) + "+" + ar(m - e);
                const events = [];
                const pa = Math.pow(st[0].mid * mult[0], 4),
                    pb = Math.pow(st[1].mid * mult[1], 4);
                const possA = pa / (pa + pb);
                const roll = Math.random();
                if (h === 1 && m === 46)
                    events.push(mk("ko", null, "secondHalf", {}));

                if (roll < 0.12) {
                    const a = Math.random() < possA ? 0 : 1,
                        d = 1 - a;
                    const atk = (st[a].att * 0.75 + st[a].mid * 0.25) * mult[a];
                    const dfn = (st[d].def * 0.6 + st[d].gk * 0.4) * mult[d];
                    const pG = clamp(0.27 * Math.pow(atk / dfn, 6), 0.07, 0.6);
                    const sh = shooterOf(a);
                    const defs = active(d, ["DEF"]);
                    const o = {
                        p: sh.n,
                        t: N(a),
                        o: N(d),
                        gk: gkOf(d).n,
                        d: (defs.length ? pick(defs) : gkOf(d)).n,
                        m: ar(sh.price || 0),
                    };
                    const scored = Math.random() < pG;
                    const how = Math.random();
                    // نص الهجمات بتتحكي على خطوتين، والخطوة الأولى مبتكشفش النتيجة
                    const kind = how > 0.5 ? pick(KINDS) : null;
                    if (scored) {
                        const og = how < 0.03,
                            pen = !og && how < 0.12;
                        if (pen) events.push(mk("build", a, "buildPen", o));
                        if (kind)
                            events.push(mk("build", a, "build" + kind, o));
                        score[a]++;
                        worst[d] = Math.max(worst[d], score[a] - score[d]);
                        const helpers = active(a, ["MID", "FWD"]).filter(
                            (p) => p.n !== sh.n,
                        );
                        o.a = helpers.length ? pick(helpers).n : "";
                        goals.push(
                            og
                                ? { team: a, n: o.d, label, og }
                                : { team: a, n: sh.n, label },
                        );
                        const ev = mk(
                            "goal",
                            a,
                            og
                                ? "ownGoal"
                                : pen
                                  ? "goalPen"
                                  : goalKey(a, sh, m, h, kind, o.a),
                            o,
                        );
                        ev.text += " " + say("score", { sc: sc() });
                        events.push(ev);
                    } else if (how < 0.04) {
                        events.push(
                            mk("build", a, "buildPen", o),
                            mk("miss", a, "missPen", o),
                        );
                    } else if (how < 0.09) {
                        events.push(
                            mk("build", a, "buildVar", o),
                            mk("var", a, "var", o),
                        );
                    } else if (kind) {
                        const type = Math.random() < 0.55 ? "save" : "miss";
                        events.push(
                            mk("build", a, "build" + kind, o),
                            mk(type, a, type + kind, o),
                        );
                    } else {
                        const r = Math.random();
                        if (r < 0.36) events.push(mk("save", a, "save", o));
                        else if (r < 0.66)
                            events.push(
                                mk(
                                    "miss",
                                    a,
                                    sh.price >= 25 && Math.random() < 0.35
                                        ? "missPricey"
                                        : "miss",
                                    o,
                                ),
                            );
                        else if (r < 0.8) events.push(mk("post", a, "post", o));
                        else events.push(mk("block", a, "block", o));
                    }
                    quiet = 0;
                } else if (roll < 0.145) {
                    const t = rnd(0, 1);
                    const p = weighted(active(t, ["DEF", "MID", "FWD"]), (q) =>
                        q.g === "DEF" ? 3 : q.g === "MID" ? 2 : 1,
                    );
                    if (p) {
                        if (booked[t].has(p.n)) {
                            off[t].add(p.n);
                            mult[t] *= 0.92;
                            events.push(
                                mk("red", t, "red2", { p: p.n, t: N(t) }),
                            );
                        } else {
                            booked[t].add(p.n);
                            events.push(
                                mk("yellow", t, "yellow", { p: p.n, t: N(t) }),
                            );
                        }
                    }
                    quiet = 0;
                } else if (roll < 0.1475) {
                    const t = rnd(0, 1);
                    const p = pick(active(t, ["DEF", "MID", "FWD"]));
                    if (p) {
                        off[t].add(p.n);
                        mult[t] *= 0.92;
                        events.push(mk("red", t, "red", { p: p.n, t: N(t) }));
                    }
                    quiet = 0;
                } else if (++quiet >= 6 && Math.random() < 0.3) {
                    const t = Math.random() < possA ? 0 : 1;
                    const p = pick(active(t, ["DEF", "MID", "FWD"])) || {
                        n: "لعيب",
                    };
                    events.push(
                        mk("filler", t, quietKey(t, m), {
                            p: p.n,
                            t: N(t),
                            o: N(1 - t),
                        }),
                    );
                    quiet = 0;
                }

                const gap = Math.abs(score[0] - score[1]);
                const lead = score[0] >= score[1] ? 0 : 1;
                const o = { t: N(lead), o: N(1 - lead), sc: sc() };
                if (h === 1 && m === 86 && gap <= 1)
                    events.push(
                        mk(
                            "filler",
                            null,
                            gap ? "dramaTight" : "dramaLevel",
                            o,
                        ),
                    );
                if (m === e)
                    events.push(
                        mk("filler", null, "addedTime", {
                            add: minutesAr(add),
                        }),
                    );
                if (m === e + add) {
                    events.push(
                        h === 0
                            ? mk(
                                  "ht",
                                  null,
                                  gap >= 3
                                      ? "halfRout"
                                      : gap
                                        ? "halfLead"
                                        : score[0]
                                          ? "halfLevel"
                                          : "halfGoalless",
                                  o,
                              )
                            : mk(
                                  "ft",
                                  null,
                                  gap >= 3
                                      ? "fullRout"
                                      : gap === 2
                                        ? "fullClear"
                                        : gap
                                          ? "fullTight"
                                          : "fullDraw",
                                  o,
                              ),
                    );
                }
                frames.push({ label, events });
            }
        });

        let pens = null;
        let winner = score[0] > score[1] ? 0 : score[1] > score[0] ? 1 : null;
        if (winner == null) {
            pens = [0, 0];
            const taken = [0, 0];
            const order = [0, 1].map((i) =>
                active(i, ["FWD", "MID", "DEF"]).sort((x, y) => y.r - x.r),
            );
            const pf = (type, team, key, o) => ({
                ...mk(type, team, key, o),
                pens: [...pens],
            });
            frames.push({
                label: "ترجيح",
                events: [pf("pens", null, "pensStart", { a: N(0), b: N(1) })],
            });
            for (let k = 0; k < 40; k++) {
                const t = k % 2;
                const list = order[t].length
                    ? order[t]
                    : [{ n: "لعيب", r: 70 }];
                const sh = list[taken[t] % list.length];
                const gk = gkOf(1 - t);
                const ok =
                    Math.random() <
                    clamp(0.76 + (sh.r - gk.r) / 120, 0.55, 0.92);
                taken[t]++;
                if (ok) pens[t]++;
                frames.push({
                    label: "ترجيح",
                    events: [
                        pf(
                            ok ? "pen-goal" : "pen-miss",
                            t,
                            ok ? "penGoal" : "penMiss",
                            { p: sh.n, gk: gk.n },
                        ),
                    ],
                });
                if (taken[0] <= 5 && taken[1] <= 5) {
                    if (
                        pens[0] > pens[1] + (5 - taken[1]) ||
                        pens[1] > pens[0] + (5 - taken[0])
                    )
                        break;
                } else if (taken[0] === taken[1] && pens[0] !== pens[1]) break;
            }
            if (pens[0] === pens[1]) pens[rnd(0, 1)]++; // احتياطي نادر جدًا
            winner = pens[0] > pens[1] ? 0 : 1;
            frames.push({
                label: "ترجيح",
                events: [
                    pf("ft", winner, "pensEnd", {
                        t: N(winner),
                        o: N(1 - winner),
                    }),
                ],
            });
        }

        // رجل الماتش: أكتر واحد جاب أجوان في الفريق الكسبان، وإلا أعلى تقييم فيه
        const tally = {};
        goals
            .filter((g) => g.team === winner && !g.og)
            .forEach((g) => {
                tally[g.n] = (tally[g.n] || 0) + 1;
            });
        const top = Object.entries(tally).sort((a, b) => b[1] - a[1])[0];
        const motm = top
            ? top[0]
            : [...T[winner].players].sort((a, b) => b.r - a.r)[0].n;

        remember();
        return { frames, score: [...score], pens, winner, goals, motm };
    }

    /* ================= تشغيل الماتش ================= */
    const TICK = 380;
    const HOLD = {
        goal: 2800,
        "pen-goal": 1700,
        "pen-miss": 1900,
        pens: 2000,
        red: 2000,
        ko: 1800,
        ht: 2200,
        ft: 2200,
        save: 1500,
        miss: 1500,
        post: 1600,
        block: 1400,
        yellow: 1300,
        filler: 1300,
        build: 1500,
        var: 2200,
    };
    // الجملة الطويلة محتاجة وقت أطول عشان الحكم يلحق يقراها
    const holdFor = (ev) =>
        Math.max(HOLD[ev.type] || 1300, 600 + ev.text.length * 28);

    function showEvent(ev, label) {
        const sb = $("#sb");
        [0, 1].forEach((i) => {
            const el = $("#g" + i);
            const v = ar(ev.score[i]);
            if (el.textContent !== v) {
                el.textContent = v;
                el.classList.remove("pop");
                void el.offsetWidth;
                el.classList.add("pop");
            }
        });
        if (ev.pens)
            $("#pens").textContent =
                `ترجيح ${ar(ev.pens[0])} – ${ar(ev.pens[1])}`;
        if (ev.type === "goal") {
            sb.classList.remove("goal");
            void sb.offsetWidth;
            sb.classList.add("goal");
            if (navigator.vibrate) navigator.vibrate([60, 40, 120]);
        }
        const call = $("#callout");
        call.className =
            "callout" +
            (ev.team != null ? " t" + ev.team : "") +
            (ev.type === "goal" ? " goal" : "");
        call.innerHTML = `<p class="callout-min">${label === "ترجيح" ? "ضربات الترجيح" : "الدقيقة " + label}</p><p class="callout-text">${esc(ev.text)}</p>`;
        const li = document.createElement("li");
        li.className = ev.type + (ev.team != null ? " t" + ev.team : "");
        li.innerHTML = `<span class="min">${label === "ترجيح" ? "⚽" : label + "'"}</span><span>${esc(ev.text)}</span>`;
        $("#feed").prepend(li);
    }

    function runFrame(k, e) {
        const frames = MATCH.frames;
        if (k >= frames.length) {
            finishMatch();
            return;
        }
        const f = frames[k];
        if (e === 0)
            $("#clock").textContent =
                f.label === "ترجيح" ? "ترجيح" : f.label + "'";
        if (e < f.events.length) {
            const ev = f.events[e];
            showEvent(ev, f.label);
            later(() => runFrame(k, e + 1), holdFor(ev) / speed);
        } else {
            later(() => runFrame(k + 1, 0), TICK / speed);
        }
    }

    function finishMatch() {
        clearTimers();
        S.result = {
            score: MATCH.score,
            pens: MATCH.pens,
            winner: MATCH.winner,
            goals: MATCH.goals,
            motm: MATCH.motm,
        };
        go("result");
    }

    /* ================= الشاشات ================= */
    const VIEWS = {
        home() {
            const n = CATS.length;
            const orbit = CATS.map(
                (c, i) =>
                    `<li style="--a:${((360 / n) * i).toFixed(2)}deg;--d:${i}"><span><img src="${esc(c.logo)}" alt="${esc(c.name)}" width="48" height="48" decoding="async"></span></li>`,
            ).join("");
            return `<section class="screen home">
        <div class="kickoff">
          <svg class="center-circle" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" pathLength="1"/><circle class="spot" cx="50" cy="50" r="1.2"/></svg>
          <ul class="orbit" aria-label="الدوريات اللي في العجلة">${orbit}</ul>
          <h1 class="logo home-logo">ليبرو</h1>
        </div>
        <nav class="games" aria-label="الألعاب">
          <div class="game">
            <button class="btn primary big" data-act="play" data-game="auction">المزاد</button>
            <p>زايدوا على أساطير الكورة، كوّنوا تشكيلتكم، والعبوا الماتش.</p>
          </div>
          <div class="game">
            <button class="btn primary big" data-act="xoPlay" data-game="xo">مين ينفع؟</button>
            <p>قولوا لعيب ينفع للصف وللعمود، واللي يجمع ٣ في خط يكسب.</p>
          </div>
          <div class="game">
            <button class="btn primary big" data-act="whoPlay" data-game="who">مين أنا؟</button>
            <p>أنديته بتتكشف واحد ورا التاني، واللي يعرفه بدري ياخد نقط أكتر.</p>
          </div>
          <div class="game">
            <button class="btn primary big" data-act="spyPlay" data-game="spy">الجاسوس</button>
            <p>كلكم عارفين اللعيب إلا واحد. اسألوا بعض واكشفوه.</p>
          </div>
        </nav>
        <nav class="site-links" aria-label="صفحات الموقع"><a href="how-to-play.html">طريقة اللعب</a><a href="about.html">عن ليبرو</a><a href="privacy.html">الخصوصية</a></nav>
        <p class="version">v${VERSION}</p>
      </section>`;
        },

        spin() {
            return `${topbar("<span></span>")}<section class="screen spin">
        <header class="hero">
          <h2 class="title">المزاد</h2>
          <p class="lede">هتبنوا أحسن تشكيلة في تاريخ مين؟</p>
          <div class="speed pick-mode" role="group" aria-label="طريقة اختيار الدوري">
            <button data-act="pickMode" data-v="" aria-pressed="${!S.picking}">لفّوا العجلة</button>
            <button data-act="pickMode" data-v="1" aria-pressed="${!!S.picking}">اختاروا بنفسكم</button>
          </div>
        </header>
        ${
            S.picking
                ? pickerHTML()
                : `<div class="wheel-wrap">
          <div class="pointer" aria-hidden="true"></div>
          <div class="wheel" id="wheel">${wheelSVG()}</div>
          <button class="wheel-hub" data-act="spin" aria-label="لف العجلة">لِف</button>
        </div>`
        }
        <div id="spinResult" aria-live="polite">${S.cat ? spinResultHTML() : ""}</div>
      </section>`;
        },

        teams() {
            const c = cat();
            return `${topbar()}<section class="screen teams">
        <div><span class="cat-badge" style="--c:${c.color}">${c.name}</span></div>
        <h2 class="title">${c.title}</h2>
        <form class="teams-form" id="teamsForm" autocomplete="off">
          <label class="team-input t0"><span>اسم الفريق الأول</span><input name="t0" maxlength="20" placeholder="${DEFAULT_NAMES[0]}" value="${esc(S.names[0] || "")}"></label>
          <p class="vs">ضد</p>
          <label class="team-input t1"><span>اسم الفريق التاني</span><input name="t1" maxlength="20" placeholder="${DEFAULT_NAMES[1]}" value="${esc(S.names[1] || "")}"></label>
          <ul class="rules">
            <li>كل فريق معاه <b>١٠٠ مليون</b>.</li>
            <li>هنزايد على ١١ مركز بالترتيب: حارس، ٤ مدافعين، ٣ وسط، ٣ هجوم.</li>
            <li>اللي يدفع أكتر ياخد اللعيب، والتاني ياخد <b>لعيب مجاني</b> مفاجأة من نفس المركز.</li>
            <li>المجاني ممكن يطلع أسطورة… وممكن يطلع كارثة.</li>
            <li>الفريقين بيتبادلوا: مرة الأول يفتح المزاد، ومرة التاني. وبعدها كل واحد يزوّد في دوره.</li>
            <li>اللي ماسك الموبايل هو الحكم: بيدوس للفريق اللي بيزوّد.</li>
          </ul>
          <button class="btn primary big" type="submit">ابدأ المزاد</button>
        </form>
      </section>`;
        },

        auction() {
            const g = SLOTS[S.round];
            const cur = bidState();
            const nthG = SLOTS.slice(0, S.round + 1).filter(
                (x) => x === g,
            ).length;
            const totG = SLOTS.filter((x) => x === g).length;
            const prog = SLOTS.map(
                (_, i) =>
                    `<span class="${i < S.round ? "done" : i === S.round ? "now" : ""}"></span>`,
            ).join("");
            return `${topbar()}<section class="screen auction">
        <div class="progress" aria-label="المزاد ${ar(S.round + 1)} من ${ar(SLOTS.length)}">${prog}</div>
        <div class="teams-bar">${teamChip(0)}${teamChip(1)}</div>
        <article class="lot">
          <p class="kicker">المزاد ${ar(S.round + 1)} من ${ar(SLOTS.length)} · ${G_ONE[g]}${totG > 1 ? ` ${ar(nthG)} من ${ar(totG)}` : ""}</p>
          ${face(S.lot, "lot-photo")}
          <h2 class="lot-name">${nameHTML(S.lot)}</h2>
          <div class="bid-now${cur.team != null ? " t" + cur.team : ""}">
            <span class="amount">${ar(cur.amount)}</span><span class="unit">مليون</span>
            <span class="who">${cur.team == null ? `الدور على ${esc(teamName(openTeam()))} يفتح المزاد` : "السعر مع " + esc(teamName(cur.team))}</span>
          </div>
        </article>
        <div class="bidders">${bidder(0, cur)}${bidder(1, cur)}</div>
        <div class="lot-actions">
          <button class="btn primary sell" data-act="sell" ${cur.team == null ? "disabled" : ""}>${cur.team == null ? "بيع" : `بيع لـ${esc(teamName(cur.team))} بـ${ar(cur.amount)} مليون`}</button>
          <button class="btn ghost" data-act="undo" ${S.bids.length ? "" : "disabled"}>تراجع</button>
          <button class="btn ghost" data-act="pass" ${cur.team == null ? "" : "disabled"}>محدش عايزه</button>
        </div>
        <p class="hint">الخسران هياخد لعيب ${G_ONE[g]} مجاني بالقرعة.</p>
      </section>${S.reveal ? revealView() : ""}`;
        },

        lineup() {
            return `${topbar()}<section class="screen lineup">
        <div><p class="kicker">${cat().title}</p><h2 class="title">التشكيلتين جاهزين</h2></div>
        <div class="pitches">${teamSheet(0)}${teamSheet(1)}</div>
        <button class="btn primary big" data-act="kickoff">ابدأ الماتش</button>
      </section>`;
        },

        match() {
            return `<section class="screen match">
        <div class="scoreboard" id="sb">
          <div class="sb-team t0"><span class="sb-name">${esc(teamName(0))}</span><span class="sb-goals" id="g0">${ar(0)}</span></div>
          <div class="sb-mid"><span class="clock" id="clock">${ar(0)}'</span><span class="pens" id="pens"></span></div>
          <div class="sb-team t1"><span class="sb-name">${esc(teamName(1))}</span><span class="sb-goals" id="g1">${ar(0)}</span></div>
        </div>
        <div class="callout" id="callout" aria-live="polite"><p class="callout-min">قبل البداية</p><p class="callout-text">اللعيبة بتنزل الملعب…</p></div>
        <div class="controls">
          <div class="speed" role="group" aria-label="سرعة الماتش">${[1, 2, 4].map((v) => `<button data-act="speed" data-v="${v}" aria-pressed="${v === speed}">×${ar(v)}</button>`).join("")}</div>
          <button class="btn ghost" data-act="skip">النتيجة على طول</button>
        </div>
        <ol class="feed" id="feed"></ol>
      </section>`;
        },

        result() {
            const R = S.result;
            const w = R.winner;
            const scorers = [0, 1]
                .map((i) => {
                    const gs = R.goals.filter((g) => g.team === i);
                    return `<div class="t${i}">${gs.length ? gs.map((g) => `<p>${esc(g.n)} <span class="kicker">${g.label}'${g.og ? " · عكسي" : ""}</span></p>`).join("") : '<p class="none">مفيش أجوان</p>'}</div>`;
                })
                .join("");
            return `${topbar()}<section class="screen result">
        <p class="kicker" style="text-align:center">النتيجة النهائية · ${cat().name}</p>
        <div class="final">
          <div class="side t0"><span>${esc(teamName(0))}</span><b>${ar(R.score[0])}</b></div>
          <span class="dash">–</span>
          <div class="side t1"><span>${esc(teamName(1))}</span><b>${ar(R.score[1])}</b></div>
        </div>
        ${R.pens ? `<p class="pens-line">ضربات الترجيح: ${ar(R.pens[0])} – ${ar(R.pens[1])}</p>` : ""}
        <h2 class="winner">${esc(teamName(w))} كسب!</h2>
        <div class="scorers">${scorers}</div>
        <div class="motm"><span class="kicker">رجل الماتش</span><b>${esc(R.motm)}</b></div>
        <div class="row">
          <button class="btn ghost" data-act="rematch">ماتش العودة</button>
          <button class="btn primary" data-act="newGame">ماتش جديد</button>
        </div>
        <div class="pitches">${teamSheet(0, false)}${teamSheet(1, false)}</div>
      </section>`;
        },
    };

    const AFTER = {
        spin() {
            const w = $("#wheel");
            if (!w) return; // وضع الاختيار باليد مفيهوش عجلة
            w.style.transition = "none";
            w.style.transform = `rotate(${wheelRot}deg)`;
        },
        match() {
            MATCH = simulate();
            later(() => runFrame(0, 0), 900);
        },
    };

    /* ================= المودال (بدل alert و confirm بتوع المتصفح) ================= */
    const loadFailed = () =>
        modal({
            title: "بيانات اللعيبة محمّلتش",
            text: "اتأكد من النت وجرّب تاني.",
        });

    // modal({ title, text, ok, cancel, danger }) بترجع Promise: true لو داس تأكيد، false لو لغى أو قفل
    function modal({
        title,
        text = "",
        ok = "تمام",
        cancel = null,
        danger = false,
    }) {
        return new Promise((resolve) => {
            const d = document.createElement("dialog");
            d.className = "modal";
            d.setAttribute("aria-labelledby", "modalTitle");
            d.innerHTML = `<form method="dialog" class="modal-box">
        <h2 id="modalTitle" class="modal-title">${esc(title)}</h2>
        ${text ? `<p class="modal-text">${esc(text)}</p>` : ""}
        <div class="row">
          ${cancel ? `<button class="btn ghost" value="cancel">${esc(cancel)}</button>` : ""}
          <button class="btn ${danger ? "danger" : "primary"}" value="ok">${esc(ok)}</button>
        </div>
      </form>`;
            document.body.append(d);
            d.addEventListener(
                "close",
                () => {
                    resolve(d.returnValue === "ok");
                    d.remove();
                },
                { once: true },
            );
            // الضغط برا المودال بيقفله زي "لأ"
            d.addEventListener("click", (e) => {
                if (e.target === d) d.close("cancel");
            });
            d.showModal();
            // في الحاجات اللي بتمسح، التركيز يبدأ على "لأ" عشان Enter بالغلط ميمسحش
            (danger && cancel
                ? d.querySelector('[value="cancel"]')
                : d.querySelector('[value="ok"]')
            ).focus();
        });
    }

    // اختيار واحد من كذا حاجة جنب بعض، في شاشات إعداد الألعاب
    const choice = (name, legend, opts, cur) =>
        `<fieldset class="xo-choice"><legend>${legend}</legend><div>${opts
            .map(
                ([v, t]) =>
                    `<label><input type="radio" name="${name}" value="${v}" ${String(v) === String(cur) ? "checked" : ""}><span>${t}</span></label>`,
            )
            .join("")}</div></fieldset>`;

    /* ================= الأحداث ================= */
    const IN_GAME = ["teams", "auction", "lineup", "match", "result"];
    const ACTIONS = {
        home: () => {
            // الألعاب التانية بتحفظ حالتها لوحدها (S.xo وS.spy وS.who)، فمتمسحش مكان المزاد
            if (!/^(xo|spy|who)/.test(S.screen))
                S.back = IN_GAME.includes(S.screen)
                    ? S.screen === "match"
                        ? "lineup"
                        : S.screen
                    : null;
            go("home");
        },
        play: () => {
            const b = S.back;
            S.back = null;
            go(b || "spin");
        },
        spin: doSpin,
        pickMode: (d) => setPicking(!!d.v),
        pickCat: (d) => pickCat(d.id),
        handOver,
        toTeams: () => go("teams"),
        bid: (d) => bid(Number(d.t), Number(d.inc)),
        undo: () => {
            S.bids.pop();
            save();
            render();
        },
        sell,
        pass: passLot,
        flip: () => {
            S.reveal.flipped = true;
            save();
            $(".overlay")
                .querySelectorAll(".card")
                .forEach((c) => c.classList.add("flipped"));
            const btn = $('.overlay [data-act="flip"]');
            const last = S.round >= SLOTS.length - 1;
            btn.dataset.act = "next";
            btn.textContent = last ? "شوف التشكيلتين" : "المزاد اللي بعده";
            const bad = Object.values(S.reveal.frees).some((p) => p.r < 75);
            if (navigator.vibrate) navigator.vibrate(bad ? [30, 60, 30] : 40);
        },
        next: nextRound,
        kickoff: () => go("match"),
        speed: (d) => {
            speed = Number(d.v);
            app.querySelectorAll('[data-act="speed"]').forEach((b) =>
                b.setAttribute(
                    "aria-pressed",
                    String(Number(b.dataset.v) === speed),
                ),
            );
        },
        skip: () => {
            if (MATCH) finishMatch();
        },
        rematch: () => go("match"),
        newGame: () => {
            S = newState(S.names, S);
            go("spin");
        },
        reset: async () => {
            const yes = await modal({
                title: "تبدأوا من الأول؟",
                text: "اللي اتعمل هيتمسح.",
                ok: "امسح وابدأ",
                cancel: "لأ، كمّلوا",
                danger: true,
            });
            if (!yes) return;
            S = newState(S.names, S);
            go("spin");
        },
    };

    app.addEventListener("click", (e) => {
        const b = e.target.closest("[data-act]");
        if (!b || b.disabled) return;
        ACTIONS[b.dataset.act]?.(b.dataset, b);
    });

    const SUBMITS = {
        teamsForm: async (f) => {
            try {
                await PLAYERS.load();
            } catch (e) {
                loadFailed();
                return;
            }
            if (S.screen !== "teams") return;
            S.names = [
                String(f.get("t0") || "").trim(),
                String(f.get("t1") || "").trim(),
            ];
            startAuction();
            go("auction");
        },
    };
    app.addEventListener("submit", (e) => {
        const fn = SUBMITS[e.target.id];
        if (!fn) return;
        e.preventDefault();
        fn(new FormData(e.target));
    });

    // الألعاب التانية (زي js/xo.js) بتضيف شاشاتها وأحداثها هنا
    (window.LIBERO_GAMES || []).forEach((add) =>
        add({
            $,
            esc,
            ar,
            S: () => S,
            save,
            go,
            render,
            modal,
            topbar,
            teamName,
            loadFailed,
            choice,
            defaultNames: DEFAULT_NAMES,
            VIEWS,
            AFTER,
            ACTIONS,
            SUBMITS,
        }),
    );
    if (!VIEWS[S.screen]) S.screen = "home";

    // الرئيسية بتظهر على طول. لعبة متسجلة بتستنى بيانات اللعيبة عشان الصور، بس مش أكتر من ٣ ثواني
    const ready = PLAYERS.load().catch(() => {
        /* هنجرّب تاني لما لعبة تبدأ */
    });
    if (S.screen === "home") render();
    else
        Promise.race([
            ready,
            new Promise((done) => setTimeout(done, 3000)),
        ]).then(render);
})();
