"use strict";
/**
 * Shared question bank for the Magnitudle VS Code extension.
 * Same 16 questions as the Zoom app and the Excel add-in: one daily
 * estimation question, four choices, one correct answer, one checkable
 * fact. No links, no external data, no tracking.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.QUESTIONS = void 0;
exports.todayKey = todayKey;
exports.dailyIndex = dailyIndex;
exports.practiceIndex = practiceIndex;
exports.questionAt = questionAt;
exports.QUESTIONS = [
    {
        q: "How tall is the Eiffel Tower (to the tip)?",
        options: ["230 m", "330 m", "430 m", "530 m"],
        answer: 1,
        fact: "The Eiffel Tower is 330 meters tall including its antenna, about the height of an 81-story building.",
    },
    {
        q: "How much does an adult blue whale weigh?",
        options: ["50 metric tons", "100 metric tons", "150 metric tons", "250 metric tons"],
        answer: 2,
        fact: "A blue whale can weigh around 150 metric tons, heavier than 25 elephants put together.",
    },
    {
        q: "How long is a giraffe's tongue?",
        options: ["15 cm", "25 cm", "35 cm", "45 cm"],
        answer: 3,
        fact: "A giraffe's tongue is about 45 cm long, handy for stripping leaves from thorny branches.",
    },
    {
        q: "How long is the Great Wall of China (all branches)?",
        options: ["8,850 km", "12,400 km", "21,196 km", "30,000 km"],
        answer: 2,
        fact: "All branches of the Great Wall together measure about 21,196 km, roughly half the circumference of Earth.",
    },
    {
        q: "How much does an adult African elephant weigh?",
        options: ["2 metric tons", "4 metric tons", "6 metric tons", "10 metric tons"],
        answer: 2,
        fact: "A large African elephant weighs about 6 metric tons, roughly the weight of four family cars.",
    },
    {
        q: "How tall is the Burj Khalifa?",
        options: ["600 m", "700 m", "828 m", "950 m"],
        answer: 2,
        fact: "The Burj Khalifa rises 828 meters, the tallest human-made structure in the world.",
    },
    {
        q: "How much does the heaviest standard bowling ball weigh?",
        options: ["10 lb", "12 lb", "14 lb", "16 lb"],
        answer: 3,
        fact: "Regulation bowling balls top out at 16 pounds, about 7.3 kg.",
    },
    {
        q: "How long is an adult blue whale?",
        options: ["15 m", "20 m", "25 m", "30 m"],
        answer: 3,
        fact: "A blue whale can reach 30 meters long, longer than three buses parked end to end.",
    },
    {
        q: "How tall is an adult giraffe?",
        options: ["3.5 m", "4.5 m", "5.5 m", "6.5 m"],
        answer: 2,
        fact: "An adult giraffe stands about 5.5 meters tall, with a neck alone around 2 meters long.",
    },
    {
        q: "How much does a large male polar bear weigh?",
        options: ["250 kg", "350 kg", "450 kg", "650 kg"],
        answer: 2,
        fact: "A large male polar bear can weigh about 450 kg, making it the biggest land carnivore.",
    },
    {
        q: "How deep is the Mariana Trench at its deepest point?",
        options: ["5,000 m", "8,000 m", "11,000 m", "14,000 m"],
        answer: 2,
        fact: "The Challenger Deep in the Mariana Trench is about 11,000 meters down; Everest would fit inside with room to spare.",
    },
    {
        q: "How long is the Nile River?",
        options: ["4,650 km", "5,650 km", "6,650 km", "7,650 km"],
        answer: 2,
        fact: "The Nile runs about 6,650 km, generally counted as the longest river on Earth.",
    },
    {
        q: "How much does an adult hippopotamus weigh?",
        options: ["800 kg", "1,100 kg", "1,500 kg", "2,200 kg"],
        answer: 2,
        fact: "An adult hippo weighs around 1,500 kg, yet can outrun a human on land.",
    },
    {
        q: "How tall is Mount Everest above sea level?",
        options: ["7,849 m", "8,249 m", "8,849 m", "9,449 m"],
        answer: 2,
        fact: "Everest's summit is 8,849 meters above sea level, and it is still growing a few millimeters a year.",
    },
    {
        q: "How much does a golf ball weigh?",
        options: ["26 g", "36 g", "46 g", "56 g"],
        answer: 2,
        fact: "A golf ball weighs about 46 grams, close to the weight of a small egg.",
    },
    {
        q: "How long is a Boeing 747?",
        options: ["50 m", "60 m", "70 m", "80 m"],
        answer: 2,
        fact: "A Boeing 747 is about 70 meters long, roughly the wingspan of two tennis courts.",
    },
];
/** UTC date key, e.g. "2026-12-09". */
function todayKey(now = new Date()) {
    const y = now.getUTCFullYear();
    const m = String(now.getUTCMonth() + 1).padStart(2, "0");
    const d = String(now.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}
/** Index of today's question, rotating through the bank by UTC day. */
function dailyIndex(now = new Date()) {
    const dayNumber = Math.floor(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) /
        86400000);
    return ((dayNumber % exports.QUESTIONS.length) + exports.QUESTIONS.length) % exports.QUESTIONS.length;
}
/** A practice question that is never today's question. */
function practiceIndex(daily, now = new Date()) {
    const seed = now.getUTCHours() * 60 + now.getUTCMinutes();
    let idx = (daily + 1 + (seed % (exports.QUESTIONS.length - 1))) % exports.QUESTIONS.length;
    if (idx === daily) {
        idx = (idx + 1) % exports.QUESTIONS.length;
    }
    return idx;
}
/** The question at an index. Throws if the bank is ever empty. */
function questionAt(index) {
    const item = exports.QUESTIONS[index];
    if (!item) {
        throw new Error("Question bank is empty");
    }
    return item;
}
//# sourceMappingURL=questions.js.map