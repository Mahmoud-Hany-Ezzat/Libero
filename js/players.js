/*
 * اللعيبة: المكان الوحيد اللي الألعاب بتاخد منه أي معلومة عن لعيب.
 * البيانات نفسها في js/players-data.js، وبتتحمّل من غير ما توقّف الصفحة الرئيسية.
 *
 * اللعيب: { id, n الاسم, e بالإنجليزي, g المركز, r التقييم, photo مسار الصورة, leagues, t الشروط, f الشهرة, alt,
 *          career: [{ years, club }] بالترتيب }
 */
window.LIBERO_PLAYERS = (() => {
    "use strict";
    const version = document.currentScript.src.split("?")[1] || ""; // نفس رقم النسخة اللي في index.html
    let all = null;
    let loading = null;
    const ids = new Map();
    const names = new Map();

    function parse(D) {
        const terms = D.keys.split(" ");
        const byChar = Object.fromEntries(
            terms.map((k, i) => [D.alphabet[i], k]),
        );
        all = D.players
            .trim()
            .split("\n")
            .map((line) => {
                const [n, e, g, r, photo, leagues, t, f, career, ...alt] =
                    line.split("|");
                // الـ id هو الاسم الإنجليزي، ولو متكرر بياخد رقم: Pepe وPepe#2
                let id = e || n;
                for (let k = 2; ids.has(id); k++) id = `${e || n}#${k}`;
                const p = {
                    id,
                    n,
                    e,
                    g,
                    r: Number(r) || null,
                    f: Number(f),
                    alt,
                    career: career
                        ? career.split(",").map((s) => {
                              const k = s.indexOf(":");
                              return { years: s.slice(0, k), club: s.slice(k + 1) };
                          })
                        : [],
                    photo: photo
                        ? `img/players/${photo.includes(".") ? photo : photo + ".png"}`
                        : "",
                    t: new Set([...t].map((c) => byChar[c])),
                    leagues: leagues
                        ? leagues.split(",").map((s) => {
                            const [league, lr, lg, version] = s.split(":");
                            return {
                                league,
                                r: Number(lr) || Number(r),
                                g: lg || g,
                                version,
                            };
                        })
                        : [],
                };
                ids.set(id, p);
                // القايمة مترتبة بالشهرة، فالاسم المتكرر بيروح للأشهر
                if (!names.has(n)) names.set(n, p);
                return p;
            });
        return all;
    }

    function load() {
        if (all) return Promise.resolve(all);
        return (loading ||= new Promise((resolve, reject) => {
            const s = document.createElement("script");
            const fail = () => {
                loading = null;
                s.remove();
                reject(new Error("players-data"));
            };
            s.src = `js/players-data.js?${version}`;
            s.onload = () =>
                window.LIBERO_PLAYERS_DATA
                    ? resolve(parse(window.LIBERO_PLAYERS_DATA))
                    : fail();
            s.onerror = fail;
            document.head.append(s);
        }));
    }

    /* البحث بالاسم، لكل الألعاب */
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

    // الكلمات الجاهزة للبحث، بتتحسب مرة واحدة أول ما حد يدوّر
    let index = null;
    const indexed = () =>
        (index ||= all.map((p) => {
            const words = norm([p.n, p.e, ...p.alt].join(" ")).split(" ");
            return {
                p,
                words,
                bones: words.map(bones),
                flat: bones(words.join("")),
            };
        }));

    function search(q) {
        const parts = norm(q).split(" ").filter(Boolean);
        if (parts.join("").length < 2) return [];
        const thin = parts.map(bones);
        const joined = thin.join("");
        const exact = [],
            loose = [],
            names = new Set();
        for (const x of indexed()) {
            const { p } = x;
            // القايمة مترتبة بالشهرة
            if (names.has(p.n)) continue; // نفس الاسم لأكتر من لعيب: يظهر مرة، والألعاب بتقبل أي واحد فيهم
            if (parts.every((w) => x.words.some((y) => y.startsWith(w)))) {
                exact.push(p);
                names.add(p.n);
            } else if (
                thin.every(
                    (w) => w.length > 1 && x.bones.some((y) => y.startsWith(w)),
                ) ||
                (joined.length > 3 && x.flat.includes(joined))
            ) {
                loose.push(p);
                names.add(p.n);
            }
        }
        return [...exact, ...loose].slice(0, 7);
    }

    // اللعيب من الـ id، أو من الاسم (ألعاب متسجلة من نسخة قديمة، أو اسم كتبه الحكم)
    const find = ({ id, n }) => (id ? ids.get(id) : names.get(n)) || null;

    // لعيبة فئة من فئات المزاد في مركز معيّن، بتقييمهم في الفئة دي
    const pool = (league, g) =>
        all.flatMap((p) =>
            p.leagues
                .filter((l) => l.league === league && l.g === g)
                .map((l) => ({
                    id: p.id,
                    n: p.n,
                    version: l.version,
                    r: l.r,
                    g,
                })),
        );

    return { load, find, pool, search, photo: (ref) => find(ref)?.photo || "" };
})();
