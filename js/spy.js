/*
 * الجاسوس: كل واحد بيشوف اسم نفس اللعيب، إلا الجاسوس. تسألوا بعض وتصوّتوا.
 * الاسم مبيتكتبش على الشاشة غير وصاحب الدور دايس يشوفه، وبيختفي لو الصفحة اتحدّثت.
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
        loadFailed,
        choice,
        VIEWS,
        AFTER,
        ACTIONS,
        SUBMITS,
    } = ctx;
    const PLAYERS = window.LIBERO_PLAYERS;

    const MIN = 3,
        MAX = 12;
    const TIMES = [3, 5, 8];
    const OPTIONS = 6; // اختيارات الجاسوس لما يتكشف
    const egyptian = (p) =>
        p.t.has("eg") &&
        (p.leagues.length > 0 ||
            (p.f >= 24 && (p.t.has("ahly") || p.t.has("zamalek"))));
    // لازم الكل يكون عارف اللعيب، فالاختيار من المشهورين بس
    const POOLS = {
        world: {
            name: "عالمي",
            test: (p) =>
                p.career.length > 0 &&
                (p.f >= 80 || p.leagues.some((l) => l.r >= 88)),
        },
        egypt: { name: "مصري", test: egyptian },
    };
    const G = () => S().spy;
    const pick = (a) => a[Math.floor(Math.random() * a.length)];
    const shuffle = (a) =>
        a
            .map((x) => [Math.random(), x])
            .sort((x, y) => x[0] - y[0])
            .map((x) => x[1]);
    const nameOf = (i) => esc(G().names[i] || `لاعب ${ar(i + 1)}`);

    let shown = false; // الاسم ظاهر دلوقتي؟ مبيتحفظش عن قصد
    let ticker = null;

    async function newRound() {
        try {
            await PLAYERS.load();
        } catch (e) {
            loadFailed();
            return;
        }
        const g = G();
        const all = (await PLAYERS.load()).filter(POOLS[g.mode].test);
        const fresh = all.filter((p) => !g.used.includes(p.id));
        const p = pick(fresh.length ? fresh : all);
        // اختيارات شبه اللعيب: أكتر ناس مشتركين معاه في الأندية والمنتخب والمركز
        const near = shuffle(all.filter((x) => x.n !== p.n))
            .map((x) => [
                [...x.t].filter((k) => p.t.has(k)).length +
                    (x.g && x.g === p.g ? 1 : 0),
                x,
            ])
            .sort((a, b) => b[0] - a[0])
            .slice(0, OPTIONS - 1)
            .map((x) => x[1]);
        Object.assign(g, {
            phase: "pass",
            at: 0,
            player: p.id,
            spy: Math.floor(Math.random() * g.count),
            starter: Math.floor(Math.random() * g.count),
            options: shuffle([p, ...near]).map((x) => x.id),
            used: [...g.used, p.id].slice(-60),
            end: 0,
            result: null,
        });
        shown = false;
        go("spy");
    }

    function finish(result) {
        const g = G();
        g.phase = "result";
        g.result = result;
        g.scores = g.scores.map((s, i) =>
            result === "caught"
                ? s + (i === g.spy ? 0 : 1)
                : s + (i === g.spy ? 2 : 0),
        );
        if (navigator.vibrate) navigator.vibrate([60, 40, 120]);
        save();
        render();
    }

    /* ================= الشاشات ================= */
    const nameInputs = (n, names) =>
        Array.from(
            { length: n },
            (_, i) =>
                `<input name="n${i}" maxlength="14" aria-label="اسم لاعب ${ar(i + 1)}" placeholder="لاعب ${ar(i + 1)}" value="${esc(names[i] || "")}">`,
        ).join("");

    VIEWS.spySetup = () => {
        const g = G() || {};
        const count = g.count || 4;
        return `${topbar("<span></span>")}<section class="screen teams xo-setup">
      <h2 class="title">الجاسوس</h2>
      <form class="teams-form" id="spyForm" autocomplete="off">
        <div class="spy-count">
          <span id="spyCountLabel">إنتوا كام واحد؟</span>
          <div role="group" aria-labelledby="spyCountLabel">
            <button type="button" class="btn ghost" data-act="spyCount" data-d="-1" aria-label="قلل واحد">−</button>
            <output id="spyCount">${ar(count)}</output>
            <button type="button" class="btn ghost" data-act="spyCount" data-d="1" aria-label="زوّد واحد">+</button>
          </div>
        </div>
        <div class="spy-names" id="spyNames" data-n="${count}">${nameInputs(count, g.names || [])}</div>
        ${choice(
            "mode",
            "اللعيبة",
            Object.entries(POOLS).map(([k, m]) => [k, m.name]),
            g.mode || "world",
        )}
        ${choice(
            "time",
            "وقت الأسئلة",
            TIMES.map((t) => [t, `${ar(t)} دقايق`]),
            g.time || 5,
        )}
        <ul class="rules">
          <li>الموبايل يلف عليكم، وكل واحد يشوف اسم اللعيب لوحده. <b>الجاسوس مش هيشوفه</b>.</li>
          <li>اسألوا بعض بالدور عن اللعيب، من غير ما تفضحوا اسمه.</li>
          <li>لما تخلصوا، صوّتوا على اللي شاكّين فيه.</li>
          <li>لو كشفتوه، قدامه فرصة أخيرة يعرف اللعيب.</li>
          <li>الجاسوس يكسب <b>نقطتين</b>. لو خسر، كل واحد من الباقيين ياخد <b>نقطة</b>.</li>
        </ul>
        <button class="btn primary big" type="submit">ابدأ اللعب</button>
      </form>
    </section>`;
    };
    AFTER.spySetup = () => {
        PLAYERS.load().catch(() => {
            /* هنجرّب تاني عند البداية */
        });
    };

    const PHASES = {
        pass() {
            const g = G();
            const spy = g.at === g.spy;
            const secret = spy
                ? `<p class="kicker">إنت</p><h2 class="spy-secret is-spy">الجاسوس</h2><p class="hint">خليك طبيعي، وحاول تعرف اللعيب من أسئلتهم.</p>`
                : `<p class="kicker">اللعيب هو</p><h2 class="spy-secret">${esc(PLAYERS.find({ id: g.player })?.n || "")}</h2><p class="hint">واحد منكم مش عارف الاسم ده.</p>`;
            return `<div class="spy-pass">
        <p class="kicker">${ar(g.at + 1)} من ${ar(g.count)}</p>
        <div class="spy-card${shown ? " open" : ""}" aria-live="polite">${
            shown
                ? secret
                : `<p>ادّوا الموبايل لـ</p><h2 class="spy-secret">${nameOf(g.at)}</h2><p class="hint">محدش غيره يبص على الشاشة.</p>`
        }</div>
        ${
            shown
                ? `<button class="btn primary big" data-act="spyNext">${g.at + 1 < g.count ? "خبّي الاسم" : "خبّي وابدأوا الأسئلة"}</button>`
                : `<button class="btn primary big" data-act="spyShow">أنا ${nameOf(g.at)}، وريني</button>`
        }</div>`;
        },
        ask() {
            const g = G();
            return `<h2 class="title">اسألوا بعض</h2>
        <div class="spy-clock" id="spyClock" role="timer">${clock()}</div>
        <p class="spy-lead"><b>${nameOf(g.starter)}</b> يبدأ ويسأل أي حد، واللي اتسأل يسأل اللي بعده.</p>
        <ul class="rules">
          <li>لسه بيلعب ولا اعتزل؟</li>
          <li>شفته في الاستاد قبل كده؟</li>
          <li>لو في فريقك، تحطه أساسي؟</li>
        </ul>
        <button class="btn primary big" data-act="spyVote">صوّتوا</button>`;
        },
        vote() {
            const g = G();
            return `<h2 class="title">مين الجاسوس؟</h2>
        <p class="lede">عدّوا لتلاتة وكله يشاور مع بعض. دوسوا على اللي خد أصوات أكتر.</p>
        <div class="spy-list">${Array.from({ length: g.count }, (_, i) => `<button class="btn ghost" data-act="spyAccuse" data-i="${i}">${nameOf(i)}</button>`).join("")}</div>
        <button class="btn ghost" data-act="spyAsk">لسه عندنا أسئلة</button>`;
        },
        guess() {
            const g = G();
            return `<h2 class="title">كشفتوه! ${nameOf(g.spy)} هو الجاسوس</h2>
        <p class="lede">يا ${nameOf(g.spy)}، فرصة أخيرة: مين اللعيب؟</p>
        <div class="spy-list">${g.options.map((id) => `<button class="btn ghost" data-act="spyGuess" data-id="${esc(id)}">${esc(PLAYERS.find({ id })?.n || id)}</button>`).join("")}</div>`;
        },
        result() {
            const g = G();
            const title = {
                caught: "الجاسوس خسر!",
                guessed: `${nameOf(g.spy)} عرف اللعيب وكسب!`,
                escaped: `الجاسوس كسب! كان ${nameOf(g.spy)}`,
            }[g.result];
            const order = g.scores
                .map((s, i) => [s, i])
                .sort((a, b) => b[0] - a[0]);
            return `<h2 class="winner">${title}</h2>
        <div class="spy-card open"><p class="kicker">اللعيب كان</p><h2 class="spy-secret">${esc(PLAYERS.find({ id: g.player })?.n || "")}</h2></div>
        <ol class="spy-scores">${order.map(([s, i]) => `<li${i === g.spy ? ' class="is-spy"' : ""}><span>${nameOf(i)}${i === g.spy ? " <small>الجاسوس</small>" : ""}</span><b>${ar(s)}</b></li>`).join("")}</ol>
        <button class="btn primary big" data-act="spyNew">لعيب جديد</button>`;
        },
    };

    VIEWS.spy = () =>
        `${topbar('<button class="reset" data-act="spySetup">تغيير الإعدادات</button>')}<section class="screen spy">${PHASES[G().phase]()}</section>`;
    AFTER.spy = () => {
        clearInterval(ticker);
        if (G().phase === "ask") tick();
        // الصفحة اتفتحت قبل ما البيانات توصل: الاسم يظهر أول ما تتحمّل
        if (!PLAYERS.find({ id: G().player }))
            PLAYERS.load().then(
                () => S().screen === "spy" && render(),
                loadFailed,
            );
    };

    const left = () => Math.max(0, Math.ceil((G().end - Date.now()) / 1000));
    const clock = () => {
        const s = left();
        return ar(
            `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`,
        );
    };
    function tick() {
        ticker = setInterval(() => {
            const el = $("#spyClock");
            if (S().screen !== "spy" || !el) {
                clearInterval(ticker);
                return;
            }
            el.textContent = clock();
            el.classList.toggle("low", left() <= 30);
            if (left()) return;
            clearInterval(ticker);
            if (navigator.vibrate) navigator.vibrate([200, 80, 200]);
            setPhase("vote");
        }, 250);
    }
    function setPhase(phase) {
        G().phase = phase;
        save();
        render();
        window.scrollTo({ top: 0 });
    }

    /* ================= الأحداث ================= */
    const readNames = () =>
        [...document.querySelectorAll("#spyNames input")].map((x) =>
            x.value.trim(),
        );
    let extra = []; // أسماء اتشالت بالغلط ترجع لو زوّدت العدد تاني

    Object.assign(ACTIONS, {
        spyPlay: () => {
            shown = false;
            go(G()?.phase ? "spy" : "spySetup");
        },
        spySetup: () => go("spySetup"),
        spyCount: (d) => {
            const box = $("#spyNames");
            const now = Number(box.dataset.n);
            const n = Math.min(MAX, Math.max(MIN, now + Number(d.d)));
            const names = readNames();
            extra = [...names, ...extra.slice(names.length)];
            box.dataset.n = n;
            box.innerHTML = nameInputs(n, extra);
            $("#spyCount").textContent = ar(n);
        },
        spyShow: () => {
            shown = true;
            render();
        },
        spyNext: () => {
            const g = G();
            shown = false;
            if (g.at + 1 < g.count) {
                g.at++;
                save();
                render();
            } else {
                g.end = Date.now() + g.time * 60000;
                setPhase("ask");
            }
        },
        spyVote: () => setPhase("vote"),
        spyAsk: () => {
            const g = G();
            // الوقت خلص؟ دقيقة زيادة
            if (!left()) g.end = Date.now() + 60000;
            setPhase("ask");
        },
        spyAccuse: async (d) => {
            const g = G();
            const i = Number(d.i);
            const yes = await modal({
                title: `متأكدين إنه ${g.names[i] || `لاعب ${ar(i + 1)}`}؟`,
                text: "بعد كده الجاسوس هيتكشف.",
                ok: "أيوه، هو",
                cancel: "لأ، نفكر تاني",
            });
            if (!yes || S().screen !== "spy" || G().phase !== "vote") return;
            if (i === g.spy) setPhase("guess");
            else finish("escaped");
        },
        spyGuess: (d) => finish(d.id === G().player ? "guessed" : "caught"),
        spyNew: newRound,
    });

    SUBMITS.spyForm = (f) => {
        const names = readNames();
        const old = G();
        const same =
            old && old.names.join("|") === names.join("|") && old.scores;
        S().spy = {
            count: names.length,
            names,
            mode: POOLS[f.get("mode")] ? f.get("mode") : "world",
            time: Number(f.get("time")) || 5,
            scores: same ? old.scores : names.map(() => 0),
            used: old?.used || [],
        };
        return newRound();
    };
});
