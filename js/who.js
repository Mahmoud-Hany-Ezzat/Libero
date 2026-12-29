/*
 * مين أنا؟: مشوار لعيب بيتكشف نادي ورا نادي بالترتيب، والفريق اللي يعرفه بدري ياخد نقط أكتر.
 * الملف بيتسجل هنا وapp.js بيشغّله، والمشوار من القاعدة المشتركة (خانة المشوار في players-data.js).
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
        topbar,
        teamName,
        loadFailed,
        choice,
        defaultNames,
        VIEWS,
        AFTER,
        ACTIONS,
        SUBMITS,
    } = ctx;
    const PLAYERS = window.LIBERO_PLAYERS;

    const TOP = 5; // أول نادي بخمس نقط، وكل كشف بينقّص نقطة لحد واحدة
    const LENGTHS = [5, 10, 15];
    const clubs = (p) => new Set(p.career.map((c) => c.club)).size;
    const POOLS = {
        world: {
            name: "عالمي",
            test: (p) =>
                !p.t.has("eg") &&
                clubs(p) >= 3 &&
                (p.f >= 75 || p.leagues.some((l) => l.r >= 84)),
        },
        egypt: {
            name: "مصري",
            test: (p) =>
                p.t.has("eg") &&
                clubs(p) >= 2 &&
                (p.leagues.length > 0 || p.f >= 22),
        },
    };
    const LINE = {
        GK: "حارس مرمى",
        DEF: "مدافع",
        MID: "لاعب وسط",
        FWD: "مهاجم",
    };
    // "2026-" يعني لسه هناك
    const years = (y) => ar(y.endsWith("-") ? `من ${y.slice(0, -1)}` : y);
    const G = () => S().who;
    const player = () => PLAYERS.find({ id: G().player });
    let picker = null;

    // التلميحات بعد الأندية: المركز لو معروف، وبعده أول حرف
    const hintsOf = (p) => [
        ...(LINE[p.g] ? [["المركز", LINE[p.g]]] : []),
        ["أول حرف", [...p.n][0]],
    ];
    const total = (p) => p.career.length + hintsOf(p).length;
    const worth = () => Math.max(1, TOP - G().open + 1);

    async function nextPlayer() {
        const g = G();
        let all;
        try {
            all = (await PLAYERS.load()).filter(POOLS[g.mode].test);
        } catch (e) {
            loadFailed();
            return;
        }
        const fresh = all.filter((p) => !g.used.includes(p.id));
        const from = fresh.length ? fresh : all;
        const p = from[Math.floor(Math.random() * from.length)];
        Object.assign(g, {
            player: p.id,
            open: 1,
            out: [false, false], // غلط على الكشف ده، يستنى اللي بعده
            note: "",
            done: null,
            used: [...g.used, p.id].slice(-150),
        });
        g.round++;
        go("who");
    }

    function reveal() {
        const g = G();
        if (g.open >= total(player())) return;
        g.open++;
        g.out = [false, false];
    }
    function finish(team) {
        const g = G();
        const pts = team == null ? 0 : worth();
        g.done = { team, pts };
        if (team != null) g.scores[team] += pts;
        if (navigator.vibrate) navigator.vibrate(team == null ? 40 : [60, 40, 120]);
    }

    function answer(team, p) {
        const g = G();
        // نفس الاسم لأكتر من لعيب بيتحسب صح
        if (p.id === g.player || p.n === player().n) finish(team);
        else {
            g.out[team] = true;
            g.note = `${p.n}؟ لأ، مش هو.`;
            if (g.out[0] && g.out[1]) {
                if (g.open < total(player())) reveal();
                else finish(null);
            }
        }
        save();
        render();
    }

    function openSearch(team) {
        const g = G();
        if (picker || g.done || g.out[team]) return;
        const d = document.createElement("dialog");
        picker = d;
        d.className = `modal xo-picker t${team}`;
        d.setAttribute("aria-labelledby", "whoPickTitle");
        d.innerHTML = `<form class="modal-box">
        <h2 id="whoPickTitle" class="modal-title">${esc(teamName(team))}: مين هو؟</h2>
        <input type="text" class="xo-search t${team}" aria-label="اسم اللعيب" placeholder="اكتب اسم اللعيب" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search">
        <p class="xo-note" role="status">اكتب حرفين على الأقل، عربي أو إنجليزي.</p>
        <ul class="xo-results"></ul>
        <div class="row"><button type="button" class="btn ghost" data-close>رجوع</button></div></form>`;
        const input = $("input", d);
        let found = [];
        input.addEventListener("input", () => {
            const q = input.value.trim();
            found = PLAYERS.search(q);
            $(".xo-results", d).innerHTML = found
                .map(
                    (p, k) =>
                        `<li><button type="button" data-k="${k}"><b>${esc(p.n)}</b><span dir="ltr">${esc(p.e)}</span></button></li>`,
                )
                .join("");
            $(".xo-note", d).textContent =
                q.length < 2
                    ? "اكتب حرفين على الأقل، عربي أو إنجليزي."
                    : found.length
                      ? "اختار اللعيب. الاختيار نهائي."
                      : "مفيش لعيب بالاسم ده.";
        });
        d.addEventListener("submit", (e) => e.preventDefault());
        d.addEventListener("click", (e) => {
            const b = e.target.closest("button");
            if (e.target === d || (b && "close" in b.dataset)) d.close();
            else if (b?.dataset.k) {
                d.close();
                answer(team, found[b.dataset.k]);
            }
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

    /* ================= الشاشات ================= */
    VIEWS.whoSetup = () => {
        const g = G() || {},
            names = S().names;
        return `${topbar("<span></span>")}<section class="screen teams xo-setup">
      <h2 class="title">مين أنا؟</h2>
      <form class="teams-form" id="whoForm" autocomplete="off">
        ${[0, 1].map((i) => `<label class="team-input t${i}"><span>اسم الفريق ${i ? "التاني" : "الأول"}</span><input name="t${i}" maxlength="20" placeholder="${defaultNames[i]}" value="${esc(names[i] || "")}"></label>`).join("")}
        ${choice(
            "mode",
            "اللعيبة",
            Object.entries(POOLS).map(([k, m]) => [k, m.name]),
            g.mode || "world",
        )}
        ${choice(
            "rounds",
            "عدد اللعيبة",
            LENGTHS.map((n) => [n, ar(n)]),
            g.rounds || 10,
        )}
        <ul class="rules">
          <li>أندية اللعيب بتتكشف <b>بالترتيب</b>، من أول نادي لعب له.</li>
          <li>اللي يعرفه من أول نادي ياخد <b>٥ نقط</b>، وكل كشف بينقّص نقطة.</li>
          <li>اللي يسبق ويقول «أنا عارفه» يجاوب. الحكم يدوس على زرار فريقه.</li>
          <li>لو غلط، يستنى لحد الكشف اللي بعده.</li>
        </ul>
        <button class="btn primary big" type="submit">ابدأ اللعب</button>
      </form>
    </section>`;
    };
    AFTER.whoSetup = () => {
        PLAYERS.load().catch(() => {
            /* هنجرّب تاني عند البداية */
        });
    };

    VIEWS.who = () => {
        const g = G();
        const bar = topbar(
            '<button class="reset" data-act="whoSetup">تغيير الإعدادات</button>',
        );
        const p = player();
        if (!p)
            return `${bar}<section class="screen who"><p class="hint">بنحمّل اللعيبة…</p></section>`;
        const over = g.done && g.round >= g.rounds;
        const open = g.done ? total(p) : g.open;
        const side = (i) =>
            `<div class="xo-side t${i}"><span class="xo-team">${esc(teamName(i))}</span><b aria-label="النقط">${ar(g.scores[i])}</b></div>`;
        const steps = p.career
            .map((c, i) =>
                i < open
                    ? `<li class="${i === g.open - 1 && !g.done ? "now" : ""}"><b>${esc(c.club)}</b><span>${years(c.years)}</span></li>`
                    : `<li class="shut"><b>؟</b></li>`,
            )
            .join("");
        const hints = hintsOf(p)
            .slice(0, Math.max(0, open - p.career.length))
            .map(([k, v]) => `<p><span>${k}</span> <b>${esc(v)}</b></p>`)
            .join("");
        let foot,
            top = "";
        if (g.done) {
            const [a, b] = g.scores;
            const line =
                g.done.team == null
                    ? "محدش عرفه"
                    : `${esc(teamName(g.done.team))} خد ${g.done.pts === 1 ? "نقطة" : g.done.pts === 2 ? "نقطتين" : `${ar(g.done.pts)} نقط`}`;
            // الإجابة فوق المشوار، عشان متستخباش تحت لو أنديته كتير
            top = `<div class="who-answer" aria-live="polite"><p class="kicker">${line}</p><h2 class="spy-secret">${esc(p.n)}</h2></div>
        ${over ? `<h2 class="winner">${a === b ? "تعادل!" : `${esc(teamName(a > b ? 0 : 1))} كسب!`}</h2>` : ""}
        `;
            foot = `<button class="btn primary big" data-act="${over ? "whoAgain" : "whoNext"}">${over ? "العبوا تاني" : "اللعيب اللي بعده"}</button>`;
        } else
            foot = `<p class="hint" role="status">${esc(g.note) || "عرفتوه؟ اللي سبق يدوس على فريقه."}</p>
        <div class="who-buzz">${[0, 1].map((i) => `<button class="btn big t${i}" data-act="whoBuzz" data-t="${i}" ${g.out[i] ? "disabled" : ""}>${esc(teamName(i))}</button>`).join("")}</div>
        <div class="row">${
            open < total(p)
                ? `<button class="btn ghost" data-act="whoOpen">${g.open < p.career.length ? "النادي اللي بعده" : "عايزين تلميح"}</button>`
                : ""
        }<button class="btn ghost" data-act="whoGiveUp">محدش عارفه</button></div>`;
        return `${bar}<section class="screen who">
      <div class="xo-score">${side(0)}${side(1)}</div>
      <div class="who-head"><p class="kicker">اللعيب ${ar(g.round)} من ${ar(g.rounds)}</p>${g.done ? "" : `<p class="who-worth"><b>${ar(worth())}</b> ${worth() > 2 ? "نقط" : worth() === 2 ? "نقطتين" : "نقطة"}</p>`}</div>
      ${top}
      <ol class="who-path">${steps}</ol>
      ${hints ? `<div class="who-hints">${hints}</div>` : ""}
      ${foot}
    </section>`;
    };
    AFTER.who = () => {
        if (!player())
            PLAYERS.load().then(
                () =>
                    S().screen === "who" &&
                    (player() ? render() : nextPlayer()),
                loadFailed,
            );
    };

    /* ================= الأحداث ================= */
    const start = () => {
        Object.assign(G(), { round: 0, scores: [0, 0] });
        return nextPlayer();
    };
    Object.assign(ACTIONS, {
        whoPlay: () => go(G()?.player ? "who" : "whoSetup"),
        whoSetup: () => go("whoSetup"),
        whoBuzz: (d) => openSearch(Number(d.t)),
        whoOpen: () => {
            G().note = "";
            reveal();
            save();
            render();
        },
        whoGiveUp: () => {
            finish(null);
            save();
            render();
        },
        whoNext: nextPlayer,
        whoAgain: start,
    });

    SUBMITS.whoForm = (f) => {
        S().names = [0, 1].map((i) => String(f.get("t" + i) || "").trim());
        S().who = {
            mode: POOLS[f.get("mode")] ? f.get("mode") : "world",
            rounds: Number(f.get("rounds")) || 10,
            used: G()?.used || [],
        };
        return start();
    };
});
