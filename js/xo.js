/*
 * مين ينفع؟: لوحة ٣×٣، كل صف وكل عمود عليه شرط (نادي أو منتخب أو بطولة).
 * اللي عليه الدور يختار خانة ويقول لعيب ينفع للشرطين، ولو صح ياخد الخانة.
 * الملف بيتسجل هنا وapp.js بيشغّله، واللعيبة من القاعدة المشتركة (players.js).
 */
(window.LIBERO_GAMES = window.LIBERO_GAMES || []).push((ctx) => {
    "use strict";
    const {
        $,
        esc,
        ar,
        S,
        save,
        go,
        render,
        modal,
        topbar,
        teamName,
        loadFailed,
        defaultNames,
        VIEWS,
        AFTER,
        ACTIONS,
        SUBMITS,
    } = ctx;

    /* ================= الشروط ================= */
    // نادي: [الاسم، لون، لون، مخطط؟]
    const CLUBS = {
        real: ["ريال مدريد", "#f7f7f7", "#c9a227"],
        barca: ["برشلونة", "#a50044", "#004d98", 1],
        atleti: ["أتلتيكو مدريد", "#cb3524", "#ffffff", 1],
        sevilla: ["إشبيلية", "#ffffff", "#d81e05"],
        valencia: ["فالنسيا", "#ffffff", "#ee7d00"],
        manutd: ["مانشستر يونايتد", "#da291c", "#fbe122"],
        mancity: ["مانشستر سيتي", "#6cabdd", "#ffffff"],
        liverpool: ["ليفربول", "#c8102e", "#00b2a9"],
        arsenal: ["أرسنال", "#ef0107", "#ffffff"],
        chelsea: ["تشيلسي", "#034694", "#ffffff"],
        spurs: ["توتنهام", "#ffffff", "#132257"],
        everton: ["إيفرتون", "#003399", "#ffffff"],
        newcastle: ["نيوكاسل", "#151515", "#ffffff", 1],
        juve: ["يوفنتوس", "#ffffff", "#111111", 1],
        milan: ["ميلان", "#fb090b", "#111111", 1],
        inter: ["إنتر ميلان", "#0068a8", "#111111", 1],
        roma: ["روما", "#8e1f2f", "#f0bc42"],
        napoli: ["نابولي", "#12a0d7", "#ffffff"],
        bayern: ["بايرن ميونخ", "#dc052d", "#0066b2"],
        bvb: ["دورتموند", "#fde100", "#111111"],
        psg: ["باريس سان جيرمان", "#004170", "#da291c"],
        marseille: ["مارسيليا", "#ffffff", "#2faee0"],
        lyon: ["ليون", "#ffffff", "#1a3f8b"],
        monaco: ["موناكو", "#e63031", "#ffffff"],
        ajax: ["أياكس", "#ffffff", "#d2122e"],
        porto: ["بورتو", "#00428c", "#ffffff", 1],
        benfica: ["بنفيكا", "#e8303a", "#ffffff"],
        galatasaray: ["جالطة سراي", "#a90432", "#fdb912"],
        fenerbahce: ["فنربخشة", "#ffed00", "#163962", 1],
        ahly: ["الأهلي", "#d2122e", "#ffffff"],
        zamalek: ["الزمالك", "#ffffff", "#d2122e"],
        ismaily: ["الإسماعيلي", "#ffd400", "#1f5fbf"],
        pyramids: ["بيراميدز", "#1d2c54", "#8fc1e8"],
        hilal: ["الهلال السعودي", "#1b4fa0", "#ffffff"],
        nassr: ["النصر السعودي", "#ffd200", "#0b4ea2"],
        ittihad: ["الاتحاد السعودي", "#ffd200", "#111111", 1],
        masry: ["المصري", "#13804a", "#ffffff"],
        itialex: ["الاتحاد السكندري", "#13804a", "#ffffff", 1],
        mokawloon: ["المقاولون العرب", "#ffcf00", "#111111"],
        enppi: ["إنبي", "#1d4f9c", "#e8303a"],
        smouha: ["سموحة", "#1d6fc0", "#ffffff"],
        wadi: ["وادي دجلة", "#f2c200", "#1a1a1a"],
    };
    const star = (x, y, r, fill) =>
        `<path fill="${fill}" d="M${Array.from({ length: 10 }, (_, i) => {
            const a = (Math.PI / 5) * i - Math.PI / 2,
                q = i % 2 ? r * 0.4 : r;
            return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`;
        }).join("L")}Z"/>`;
    const box = (x, y, w, h, c) =>
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
    const rowsF = (...c) =>
        c
            .map((k, i) =>
                box(0, (30 / c.length) * i, 30, 30 / c.length + 0.2, k),
            )
            .join("");
    const colsF = (...c) =>
        c
            .map((k, i) =>
                box((30 / c.length) * i, 0, 30 / c.length + 0.2, 30, k),
            )
            .join("");
    const dot = (x, y, r, c) =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
    // منتخب: [الاسم، رسم العلم مبسّط]
    const NATIONS = {
        eg: [
            "مصر",
            rowsF("#ce1126", "#fff", "#111") + dot(15, 15, 3, "#c09300"),
        ],
        br: [
            "البرازيل",
            box(0, 0, 30, 30, "#009b3a") +
                '<path fill="#fedf00" d="M15 4 27 15 15 26 3 15Z"/>' +
                dot(15, 15, 5.5, "#002776"),
        ],
        ar: [
            "الأرجنتين",
            rowsF("#74acdf", "#fff", "#74acdf") + dot(15, 15, 3, "#f6b40e"),
        ],
        fr: ["فرنسا", colsF("#0055a4", "#fff", "#ef4135")],
        es: ["إسبانيا", rowsF("#aa151b", "#f1bf00", "#f1bf00", "#aa151b")],
        it: ["إيطاليا", colsF("#009246", "#fff", "#ce2b37")],
        de: ["ألمانيا", rowsF("#111", "#dd0000", "#ffce00")],
        en: [
            "إنجلترا",
            box(0, 0, 30, 30, "#fff") +
                box(12, 0, 6, 30, "#ce1124") +
                box(0, 12, 30, 6, "#ce1124"),
        ],
        pt: [
            "البرتغال",
            box(0, 0, 12, 30, "#006600") +
                box(12, 0, 18, 30, "#ff0000") +
                dot(12, 15, 4.5, "#ffcc00"),
        ],
        nl: ["هولندا", rowsF("#ae1c28", "#fff", "#21468b")],
        be: ["بلجيكا", colsF("#111", "#fae042", "#ed2939")],
        hr: [
            "كرواتيا",
            rowsF("#ff0000", "#fff", "#171796") +
                [0, 1, 2, 3, 4, 5, 6, 7, 8]
                    .map((i) =>
                        box(
                            10.5 + (i % 3) * 3,
                            10.5 + Math.floor(i / 3) * 3,
                            3,
                            3,
                            i % 2 ? "#fff" : "#ff0000",
                        ),
                    )
                    .join(""),
        ],
        uy: [
            "أوروجواي",
            rowsF(
                "#fff",
                "#0038a8",
                "#fff",
                "#0038a8",
                "#fff",
                "#0038a8",
                "#fff",
            ) +
                box(0, 0, 14, 17, "#fff") +
                dot(9, 10, 4, "#fcd116"),
        ],
        co: ["كولومبيا", rowsF("#fcd116", "#fcd116", "#003893", "#ce1126")],
        ma: [
            "المغرب",
            box(0, 0, 30, 30, "#c1272d") + star(15, 15.5, 8, "#006233"),
        ],
        dz: [
            "الجزائر",
            colsF("#006233", "#fff") +
                dot(15, 15, 6.5, "#d21034") +
                dot(17, 15, 5.2, "#fff") +
                star(18, 15, 3.4, "#d21034"),
        ],
        tn: [
            "تونس",
            box(0, 0, 30, 30, "#e70013") +
                dot(15, 15, 8.5, "#fff") +
                dot(14.5, 15, 6, "#e70013") +
                dot(16.5, 15, 4.8, "#fff") +
                star(16.5, 15, 3.2, "#e70013"),
        ],
        sn: [
            "السنغال",
            colsF("#00853f", "#fdef42", "#e31b23") +
                star(15, 15, 4.5, "#00853f"),
        ],
        ci: ["كوت ديفوار", colsF("#f77f00", "#fff", "#009e60")],
        ng: ["نيجيريا", colsF("#008751", "#fff", "#008751")],
        cm: [
            "الكاميرون",
            colsF("#007a5e", "#ce1126", "#fcd116") +
                star(15, 15, 4.5, "#fcd116"),
        ],
        gh: [
            "غانا",
            rowsF("#ce1126", "#fcd116", "#006b3f") + star(15, 15, 4.8, "#111"),
        ],
    };
    const CUPS = {
        wc: "كاس العالم",
        ucl: "دوري أبطال أوروبا",
        euro: "أمم أوروبا",
        afcon: "أمم أفريقيا",
        copa: "كوبا أمريكا",
        ballon: "الكورة الدهبية",
        cafcl: "دوري أبطال أفريقيا",
    };
    const kind = (k) => (CLUBS[k] ? "club" : NATIONS[k] ? "nation" : "cup");
    const label = (k) => (CLUBS[k] || NATIONS[k] || [CUPS[k]])[0];
    const VERB = { club: "لعب في", nation: "منتخب", cup: "كسب" };
    const WRONG = { club: "ملعبش في", nation: "مش من", cup: "مكسبش" };

    function badge(k) {
        let art;
        if (CLUBS[k]) {
            const [, a, b, striped] = CLUBS[k];
            art = striped
                ? colsF(a, b, a, b, a)
                : box(0, 0, 30, 30, a) + box(0, 18, 30, 12, b);
        } else if (NATIONS[k]) art = NATIONS[k][1];
        else
            art =
                box(0, 0, 30, 30, "#2b2410") +
                '<path fill="#ffd23d" d="M10 7h10v2h3v2.5a4 4 0 0 1-3.6 4A5 5 0 0 1 16 18.6V21h3v2.5h-8V21h3v-2.4a5 5 0 0 1-3.4-3.1 4 4 0 0 1-3.6-4V9h3zm0 3.6H8.6v.9a2.4 2.4 0 0 0 1.4 2.1zm10 0v3a2.4 2.4 0 0 0 1.4-2.1v-.9z"/>';
        return `<svg class="xo-badge" viewBox="0 0 30 30" aria-hidden="true">${art}</svg>`;
    }

    const MARKS = ["X", "O"];
    const markSVG = (t) =>
        `<svg class="xo-mark t${t}" viewBox="0 0 40 40" aria-hidden="true">${t ? '<circle cx="20" cy="20" r="13"/>' : '<path d="M8 8 32 32M32 8 8 32"/>'}</svg>`;

    /* ================= البيانات والبحث ================= */
    const PLAYERS = window.LIBERO_PLAYERS;
    let DB = null; // لعيبة القاعدة المشتركة، ومعاهم الكلمات الجاهزة للبحث
    // توحيد الكتابة: الهمزات والتشكيل واللكنات بتتشال، والتاء المربوطة هاء، والألف المقصورة ياء
    const norm = (s) =>
        s
            .normalize("NFD")
            .replace(/\p{M}|ـ/gu, "")
            .toLowerCase()
            .replace(/ى/g, "ي")
            .replace(/ة/g, "ه")
            .replace(/[^\p{L}\p{N}]+/gu, " ")
            .trim();
    // هيكل الكلمة من غير حروف المد، عشان "رونالدينهو" و"رونالدينيو" يطلعوا نفس اللعيب
    const FOLD = {
        غ: "ج",
        ق: "ك",
        چ: "ج",
        ڤ: "ف",
        پ: "ب",
        ص: "س",
        ث: "س",
        ط: "ت",
        ض: "د",
        ذ: "ز",
        ظ: "ز",
        ح: "ه",
    };
    const bones = (s) =>
        s.replace(/[غقچڤپصثطضذظح]/g, (c) => FOLD[c]).replace(/[اويهء]/g, "");

    async function loadData() {
        const all = await PLAYERS.load();
        return (DB ||= all.map((p) => {
            const words = norm([p.n, p.e, ...p.alt].join(" ")).split(" ");
            return {
                ...p,
                words,
                bones: words.map(bones),
                flat: bones(words.join("")),
            };
        }));
    }

    function search(q) {
        const parts = norm(q).split(" ").filter(Boolean);
        if (parts.join("").length < 2) return [];
        const thin = parts.map(bones);
        const joined = thin.join("");
        const exact = [],
            loose = [],
            names = new Set();
        for (const p of DB) {
            // القايمة مترتبة بالشهرة
            if (names.has(p.n)) continue; // نفس الاسم لأكتر من لعيب: يظهر مرة، وanswer() بتقبل أي واحد فيهم
            if (parts.every((w) => p.words.some((x) => x.startsWith(w)))) {
                exact.push(p);
                names.add(p.n);
            } else if (
                thin.every(
                    (w) => w.length > 1 && p.bones.some((x) => x.startsWith(w)),
                ) ||
                (joined.length > 3 && p.flat.includes(joined))
            ) {
                loose.push(p);
                names.add(p.n);
            }
        }
        return [...exact, ...loose].slice(0, 7);
    }

    /* ================= تكوين اللوحة ================= */
    const EGY = [
        "ahly",
        "zamalek",
        "ismaily",
        "pyramids",
        "masry",
        "itialex",
        "mokawloon",
        "enppi",
        "smouha",
        "wadi",
        "eg",
        "afcon",
        "cafcl",
    ];
    const MODES = {
        world: {
            name: "عالمي",
            fame: 40,
            min: 3,
            pool: [
                ...Object.keys(CLUBS),
                ...Object.keys(NATIONS),
                ...Object.keys(CUPS),
            ].filter((k) => !EGY.includes(k) || k === "afcon"),
        },
        egypt: { name: "مصري", fame: 8, min: 3, pool: EGY },
    };
    const TIMES = [0, 30, 60];
    const fits = (a, b) => DB.filter((p) => p.t.has(a) && p.t.has(b));
    const counts = {};
    function enough(a, b, m) {
        const id = [m.name, ...[a, b].sort()].join();
        return (counts[id] ??=
            fits(a, b).filter((p) => p.f >= m.fame).length >= m.min);
    }
    const shuffle = (a) => {
        a = [...a];
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    };

    // كل خانة لازم يكون ليها كذا إجابة معروفة، واللوحة الجديدة متكررش شروط اللي قبلها لو أمكن
    function makeGrid(mode, last = []) {
        const m = MODES[mode];
        for (let i = 0; i < 6000; i++) {
            const fresh =
                i < 3000 && mode === "world"
                    ? m.pool.filter((k) => !last.includes(k))
                    : m.pool;
            const rows = shuffle(fresh).slice(0, 3);
            if (rows.filter((k) => kind(k) !== "club").length > 1) continue;
            const cols = shuffle(
                fresh.filter(
                    (k) =>
                        !rows.includes(k) && rows.every((r) => enough(r, k, m)),
                ),
            ).slice(0, 3);
            if (
                cols.length < 3 ||
                cols.filter((k) => kind(k) !== "club").length > 2
            )
                continue;
            if (mode === "egypt" && [...rows, ...cols].join() === last.join())
                continue;
            return Math.random() < 0.5
                ? { rows, cols }
                : { rows: cols, cols: rows };
        }
        return {
            rows: ["real", "barca", "milan"],
            cols: ["br", "ucl", "inter"],
        };
    }

    /* ================= اللعب ================= */
    const LINES = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];
    const G = () => S().xo;
    const termsOf = (i) => [G().rows[Math.floor(i / 3)], G().cols[i % 3]];
    let deadline = 0;
    let ticker = null;
    let picker = null;

    function newBoard() {
        const g = G();
        const grid = makeGrid(g.mode, g.rows ? [...g.rows, ...g.cols] : []);
        g.first = g.first == null ? 0 : 1 - g.first; // الفريقين بيتبادلوا مين يبدأ
        Object.assign(g, grid, {
            cells: Array(9).fill(null),
            turn: g.first,
            over: null,
            undo: null,
        });
        startClock();
    }
    const snapshot = () => {
        const g = G();
        g.undo = JSON.stringify({
            cells: g.cells,
            turn: g.turn,
            over: g.over,
            wins: g.wins,
        });
    };
    function startClock() {
        deadline = G().time ? Date.now() + G().time * 1000 : 0;
    }

    function endTurn() {
        G().turn = 1 - G().turn;
        startClock();
        save();
        render();
    }

    // id بيفرّق بين اتنين بنفس الاسم. اسم كتبه الحكم ملوش id
    function place(i, name, id) {
        const g = G();
        snapshot();
        g.cells[i] = { n: name, id, t: g.turn };
        const line = LINES.find((l) =>
            l.every((k) => g.cells[k]?.t === g.turn),
        );
        if (line || g.cells.every(Boolean)) {
            g.over = { winner: line ? g.turn : null, line: line || [] };
            if (line) g.wins[g.turn]++;
            deadline = 0;
            if (navigator.vibrate) navigator.vibrate([60, 40, 120]);
            save();
            render();
        } else {
            if (navigator.vibrate) navigator.vibrate(20);
            endTurn();
        }
        app().querySelector(`[data-i="${i}"]`)?.classList.add("fresh");
    }
    const app = () => $("#app");

    async function answer(i, p) {
        const [r, c] = termsOf(i);
        const bad = [r, c].filter((k) => !p.t.has(k));
        const right = bad.length ? fits(r, c).find((x) => x.n === p.n) : p;
        if (right) {
            place(i, right.n, right.id);
            return;
        }
        deadline = 0; // الوقت بيقف لحد ما الحكم يقرر
        const forced = await modal({
            title: `${p.n} مينفعش هنا`,
            text:
                bad.map((k) => `${WRONG[kind(k)]} ${label(k)}`).join("، و") +
                ".",
            ok: "الحكم يحسبها صح",
            cancel: "الدور للتاني",
            danger: true,
        });
        if (S().screen !== "xo") return;
        if (forced) place(i, p.n, p.id);
        else {
            snapshot();
            endTurn();
        }
    }

    async function openCell(i) {
        const g = G();
        if (picker || (g.cells[i] && !g.over)) return;
        try {
            await loadData();
        } catch (e) {
            loadFailed();
            return;
        }
        if (picker || S().screen !== "xo") return;
        const [r, c] = termsOf(i);
        const d = document.createElement("dialog");
        picker = d;
        d.className = "modal xo-picker";
        d.setAttribute("aria-labelledby", "xoPickTitle");
        const head = `<h2 id="xoPickTitle" class="xo-pair">${[r, c].map((k) => `<span>${badge(k)}<small>${VERB[kind(k)]}</small> ${esc(label(k))}</span>`).join("")}</h2>`;
        if (g.over) {
            const list = fits(r, c).slice(0, 10);
            d.innerHTML = `<form method="dialog" class="modal-box">${head}<p class="modal-text">أشهر الإجابات اللي كانت تنفع</p>
        <ul class="xo-answers">${list.map((p) => `<li>${esc(p.n)}</li>`).join("")}</ul><div class="row"><button class="btn primary">تمام</button></div></form>`;
        } else {
            d.innerHTML = `<form class="modal-box">${head}
        <input type="text" class="xo-search t${g.turn}" aria-label="اسم اللعيب" placeholder="اكتب اسم اللعيب" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search">
        <p class="xo-note" role="status">اكتب حرفين على الأقل، عربي أو إنجليزي.</p>
        <ul class="xo-results"></ul>
        <div class="row"><button type="button" class="btn ghost" data-close>رجوع</button></div></form>`;
            const input = $("input", d),
                list = $(".xo-results", d),
                note = $(".xo-note", d);
            let found = [];
            input.addEventListener("input", () => {
                const q = input.value.trim();
                found = search(q);
                list.innerHTML =
                    found
                        .map(
                            (p, k) =>
                                `<li><button type="button" data-k="${k}"><b>${esc(p.n)}</b><span dir="ltr">${esc(p.e)}</span></button></li>`,
                        )
                        .join("") +
                    (q.length > 2
                        ? `<li><button type="button" class="ref" data-manual>مش في القايمة؟ الحكم يحسب «${esc(q)}» صح</button></li>`
                        : "");
                note.textContent =
                    q.length < 2
                        ? "اكتب حرفين على الأقل، عربي أو إنجليزي."
                        : found.length
                          ? "اختار اللعيب. الاختيار نهائي."
                          : "مفيش لعيب بالاسم ده.";
            });
            d.addEventListener("click", (e) => {
                const b = e.target.closest("button");
                if (!b) return;
                if ("close" in b.dataset) {
                    d.close();
                    return;
                }
                const p = "manual" in b.dataset ? null : found[b.dataset.k];
                const name = p ? p.n : input.value.trim();
                if (g.cells.some((x) => x && x.n === name)) {
                    note.textContent = `${name} اتلعب قبل كده في اللوحة دي. اختار غيره.`;
                    return;
                }
                d.close();
                if (p) answer(i, p);
                else place(i, name);
            });
            d.addEventListener("submit", (e) => e.preventDefault());
        }
        d.addEventListener("click", (e) => {
            if (e.target === d) d.close();
        });
        d.addEventListener(
            "close",
            () => {
                if (picker === d) picker = null;
                d.remove();
            },
            { once: true },
        );
        document.body.append(d);
        d.showModal();
    }

    function tick() {
        clearInterval(ticker);
        ticker = setInterval(() => {
            if (S().screen !== "xo") {
                clearInterval(ticker);
                return;
            }
            const el = $("#xoClock");
            if (!el || !deadline) return;
            const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
            if (el.textContent !== ar(left)) el.textContent = ar(left);
            el.classList.toggle("low", left <= 10);
            if (!left) {
                picker?.close();
                if (navigator.vibrate) navigator.vibrate([40, 40, 40]);
                snapshot();
                endTurn();
            }
        }, 200);
    }

    /* ================= الشاشات ================= */
    const choice = (name, legend, opts, cur) =>
        `<fieldset class="xo-choice"><legend>${legend}</legend><div>${opts
            .map(
                ([v, t]) =>
                    `<label><input type="radio" name="${name}" value="${v}" ${String(v) === String(cur) ? "checked" : ""}><span>${t}</span></label>`,
            )
            .join("")}</div></fieldset>`;

    VIEWS.xoSetup = () => {
        const g = G() || {},
            names = S().names;
        return `${topbar("<span></span>")}<section class="screen teams xo-setup">
      <h2 class="title">مين ينفع؟</h2>
      <form class="teams-form" id="xoForm" autocomplete="off">
        ${[0, 1].map((i) => `<label class="team-input t${i}"><span>${MARKS[i]}: اسم الفريق ${i ? "التاني" : "الأول"}</span><input name="t${i}" maxlength="20" placeholder="${defaultNames[i]}" value="${esc(names[i] || "")}"></label>`).join("")}
        ${choice(
            "mode",
            "اللعيبة",
            Object.entries(MODES).map(([k, m]) => [k, m.name]),
            g.mode || "world",
        )}
        ${choice(
            "time",
            "وقت الدور",
            TIMES.map((t) => [t, t ? `${ar(t)} ثانية` : "مفتوح"]),
            g.time ?? 0,
        )}
        <ul class="rules">
          <li>كل صف وكل عمود عليه شرط: نادي أو منتخب أو بطولة.</li>
          <li>في دورك اختار خانة، وقول لعيب <b>ينفع للصف وللعمود</b>.</li>
          <li>لو صح تاخد الخانة. لو غلط الدور يروح للتاني.</li>
          <li>اللعيب يتقال مرة واحدة بس في اللوحة.</li>
          <li>أول فريق يجمع <b>٣ خانات في خط</b> يكسب.</li>
        </ul>
        <button class="btn primary big" type="submit">ابدأ اللعب</button>
      </form>
    </section>`;
    };
    AFTER.xoSetup = () => {
        loadData().catch(() => {
            /* هنجرّب تاني عند البداية */
        });
    };

    // الاسم يكبر على قد ما الخانة تسمح، من غير ما كلمة تتقطع أو سطر يخرج برّه.
    // المقاس نسبة من عرض الخانة (cqi)، فبيفضل مظبوط لو الشاشة لفّت
    const pen = document.createElement("canvas").getContext("2d");
    function fitNames() {
        document.querySelectorAll(".xo-name").forEach((el) => {
            pen.font = `100px ${getComputedStyle(el).fontFamily}`;
            const widest = Math.max(
                ...el.textContent
                    .split(/\s+/)
                    .map((w) => pen.measureText(w).width / 100),
            );
            let size = Math.min(23, 88 / widest);
            const set = () => (el.style.fontSize = `${size.toFixed(1)}cqi`);
            set();
            while (el.scrollHeight > el.clientHeight && size > 9) {
                size -= 1;
                set();
            }
        });
    }

    VIEWS.xo = () => {
        const g = G();
        const head = (k, axis) =>
            `<div class="xo-term" role="${axis}header">${badge(k)}<small>${VERB[kind(k)]}</small><b>${esc(label(k))}</b></div>`;
        const cell = (i) => {
            const c = g.cells[i],
                [r, k] = termsOf(i);
            const where = `${label(r)} و${label(k)}`;
            const inner = c
                ? `${markSVG(c.t)}<span class="xo-name">${esc(c.n)}</span>`
                : "";
            return `<div role="cell"><button class="xo-cell${c ? ` t${c.t} taken` : ""}${g.over?.line.includes(i) ? " win" : ""}" data-act="xoCell" data-i="${i}" ${c && !g.over ? "disabled" : ""}
        aria-label="${esc(c ? `${c.n}، ${MARKS[c.t]}، ${where}` : `خانة فاضية: ${where}`)}">${inner}</button></div>`;
        };
        const side = (i) =>
            `<div class="xo-side t${i}${!g.over && g.turn === i ? " turn" : ""}">${markSVG(i)}<span class="xo-team">${esc(teamName(i))}</span><b aria-label="لوحات كسبها">${ar(g.wins[i])}</b></div>`;
        const status = g.over
            ? `<h2 class="winner">${g.over.winner == null ? "تعادل!" : `${esc(teamName(g.over.winner))} كسب!`}</h2><p class="hint">دوس على أي خانة تشوف مين كان ينفع فيها.</p>`
            : `<p class="xo-status t${g.turn}"><span>الدور على <b>${esc(teamName(g.turn))}</b></span>${g.time ? `<span class="clock" id="xoClock" aria-hidden="true">${ar(deadline ? Math.ceil((deadline - Date.now()) / 1000) : g.time)}</span>` : ""}</p>`;
        return `${topbar('<button class="reset" data-act="xoSetup">تغيير الإعدادات</button>')}<section class="screen xo">
      <div class="xo-score">${side(0)}${side(1)}</div>
      <div class="xo-state" aria-live="polite">${status}</div>
      <div class="xo-board" role="table" aria-label="لوحة مين ينفع؟">
        <div class="xo-row" role="row"><span role="cell"></span>${g.cols.map((k) => head(k, "column")).join("")}</div>
        ${g.rows.map((k, r) => `<div class="xo-row" role="row">${head(k, "row")}${[0, 1, 2].map((c) => cell(r * 3 + c)).join("")}</div>`).join("")}
      </div>
      ${g.over ? '<button class="btn primary big" data-act="xoNew">لوحة جديدة</button>' : ""}
      <div class="row">
        <button class="btn ghost" data-act="xoUndo" ${g.undo ? "" : "disabled"}>تراجع</button>
        ${g.over ? "" : '<button class="btn ghost" data-act="xoPass">عدّي الدور</button><button class="btn ghost" data-act="xoSwap">غيّر اللوحة</button>'}
      </div>
    </section>`;
    };
    AFTER.xo = () => {
        fitNames();
        document.fonts?.ready.then(fitNames);
        if (!G().over && G().time && !deadline) startClock(); // رجوع بعد تحديث الصفحة
        tick();
        loadData().catch(() => {
            /* هيتقال للاعب لما يفتح خانة */
        });
    };

    /* ================= الأحداث ================= */
    Object.assign(ACTIONS, {
        xoPlay: () => {
            deadline = 0;
            go(G()?.cells ? "xo" : "xoSetup");
        },
        xoSetup: () => go("xoSetup"),
        xoCell: (d) => openCell(Number(d.i)),
        xoPass: () => {
            snapshot();
            endTurn();
        },
        xoUndo: () => {
            const g = G();
            if (!g.undo) return;
            Object.assign(g, JSON.parse(g.undo), { undo: null });
            startClock();
            save();
            render();
        },
        xoNew: async () => {
            try {
                await loadData();
            } catch (e) {
                loadFailed();
                return;
            }
            newBoard();
            go("xo");
        },
        xoSwap: async () => {
            if (
                G().cells.some(Boolean) &&
                !(await modal({
                    title: "تغيّروا اللوحة؟",
                    text: "الخانات اللي اتاخدت هتتمسح، والنتيجة هتفضل.",
                    ok: "غيّر اللوحة",
                    cancel: "لأ، كمّلوا",
                    danger: true,
                }))
            )
                return;
            if (S().screen === "xo") ACTIONS.xoNew();
        },
    });

    SUBMITS.xoForm = async (f) => {
        const names = [0, 1].map((i) => String(f.get("t" + i) || "").trim());
        try {
            await loadData();
        } catch (e) {
            loadFailed();
            return;
        }
        if (S().screen !== "xoSetup") return;
        const same = names.join("|") === S().names.join("|");
        S().names = names;
        S().xo = {
            mode: MODES[f.get("mode")] ? f.get("mode") : "world",
            time: Number(f.get("time")) || 0,
            wins: (same && G()?.wins) || [0, 0],
        };
        newBoard();
        go("xo");
    };
});
