/*
 * اللعيبة: المكان الوحيد اللي الألعاب بتاخد منه أي معلومة عن لعيب.
 * البيانات نفسها في js/players-data.js، وبتتحمّل من غير ما توقّف الصفحة الرئيسية.
 *
 * اللعيب: { id, n الاسم, e بالإنجليزي, g المركز, r التقييم, photo مسار الصورة, leagues, t الشروط, f الشهرة, alt }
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
                const [n, e, g, r, photo, leagues, t, f, ...alt] =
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

    return { load, find, pool, photo: (ref) => find(ref)?.photo || "" };
})();
