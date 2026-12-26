/*
 * ليبرو: فئات المزاد (العجلة).
 * لعيبة كل فئة في js/players-data.js: اللعيب بيدخل الفئة لما الـ id بتاعها يتكتب في خانة الفئات عنده.
 * الشعار على العجلة: logo: 'img/leagues/epl.svg' لو فيه صورة، وإلا بيترسم mark (حروف قصيرة).
 * كل خط (GK/DEF/MID/FWD) في الفئة محتاج نجوم (86+) للمزاد، ولعيبة ضعيفة عشان مفاجآت اللعيب المجاني.
 */
window.LIBERO_CATEGORIES = [
    {
        id: "europe",
        logo: "img/leagues/europe.svg",
        mark: "EU",
        name: "أوروبا",
        short: "أوروبا",
        title: "أحسن تشكيلة أوروبية في التاريخ",
        color: "#2563eb",
    },
    {
        id: "africa",
        logo: "img/leagues/africa.svg",
        mark: "AF",
        name: "أفريقيا",
        short: "أفريقيا",
        title: "أحسن تشكيلة أفريقية في التاريخ",
        color: "#16a34a",
    },
    {
        id: "ucl",
        logo: "img/leagues/ucl.svg",
        mark: "UCL",
        name: "دوري الأبطال",
        short: "دوري الأبطال",
        title: "أحسن تشكيلة في تاريخ دوري أبطال أوروبا",
        color: "#7c3aed",
    },
    {
        id: "uel",
        logo: "img/leagues/uel.svg",
        mark: "UEL",
        name: "الدوري الأوروبي",
        short: "الدوري الأوروبي",
        title: "أحسن تشكيلة في تاريخ الدوري الأوروبي",
        color: "#ea580c",
    },
    {
        id: "epl",
        logo: "img/leagues/epl.svg",
        mark: "PL",
        name: "الدوري الإنجليزي",
        short: "الإنجليزي",
        title: "أحسن تشكيلة في تاريخ الدوري الإنجليزي",
        color: "#b91c1c",
    },
    {
        id: "liga",
        logo: "img/leagues/liga.svg",
        mark: "LL",
        name: "الدوري الإسباني",
        short: "الإسباني",
        title: "أحسن تشكيلة في تاريخ الدوري الإسباني",
        color: "#ca8a04",
    },
    {
        id: "seriea",
        logo: "img/leagues/seriea.svg",
        mark: "A",
        name: "الدوري الإيطالي",
        short: "الإيطالي",
        title: "أحسن تشكيلة في تاريخ الدوري الإيطالي",
        color: "#0e7490",
    },
    {
        id: "egypt",
        logo: "img/leagues/egypt.svg",
        mark: "EPL",
        name: "الدوري المصري",
        short: "المصري",
        title: "أحسن تشكيلة في تاريخ الدوري المصري",
        color: "#a21caf",
    },
];
