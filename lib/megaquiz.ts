// Bigger Quiz — Mega 40 — SERVER SIDE ONLY.
// Same rule as the quiz bank: the correct index must never reach a browser
// before the reveal phase. 40 questions: the full 30-question Live Quiz
// bank, plus 10 new Marvel / DC / Anime / Indian Comics questions.
// Scoring is identical to Live Quiz (600 base + up to 400 speed bonus).

import type { Question } from "./questions";
import { QUESTIONS } from "./questions";

const MEGA_EXTRA: Question[] = [
  // Famous picks from Delhi_comic_con.docx — Comic Con Ultimate Fan Quiz.
  // Skipped the too-niche ones (Miraculous kwamis, Wammy's House, etc.)
  // and the Dholakpur one (already in the base 30 as Chhota Bheem).
  {
    category: "Nerd Quiz",
    text: "Gravity Falls me triangular demon ka naam kya hai?",
    options: ["Gideon", "Bill Cipher", "Blendin Blandin", "The Axolotl"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Marvel Comics me Ultron ko kisne banaya tha?",
    options: ["Tony Stark", "Bruce Banner", "Hank Pym", "Reed Richards"],
    correct: 2,
  },
  {
    category: "Nerd Quiz",
    text: "Avatar: The Last Airbender me metalbending sabse pehle kisne discover ki?",
    options: ["Katara", "Toph Beifong", "Azula", "Suki"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Kaunsa Robin aage jaakar Red Hood banta hai?",
    options: ["Dick Grayson", "Tim Drake", "Jason Todd", "Damian Wayne"],
    correct: 2,
  },
  {
    category: "Nerd Quiz",
    text: "Motu Patlu me Motu ka favourite khana kya hai?",
    options: ["Samosa", "Jalebi", "Kachori", "Pakora"],
    correct: 0,
  },
  {
    category: "Nerd Quiz",
    text: "Tesseract ke andar kaunsa Infinity Stone tha?",
    options: ["Mind Stone", "Reality Stone", "Space Stone", "Time Stone"],
    correct: 2,
  },
  {
    category: "Nerd Quiz",
    text: "Superman ka biological birth name kya hai?",
    options: ["Kal-El", "Jor-El", "Zor-El", "Kara-Zor-El"],
    correct: 0,
  },
  {
    category: "Nerd Quiz",
    text: "Batman ke butler ka naam kya hai?",
    options: ["Lucius Fox", "Alfred Pennyworth", "James Gordon", "Harvey Bullock"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Phineas and Ferb me unke pet platypus ka naam kya hai?",
    options: ["Perry", "Harry", "Terry", "Barry"],
    correct: 0,
  },
  {
    category: "Nerd Quiz",
    text: "Avatar: The Last Airbender me Aang ke flying bison ka naam kya hai?",
    options: ["Appa", "Momo", "Naga", "Fang"],
    correct: 0,
  },
];

export const MEGA_QUESTIONS: Question[] = [...QUESTIONS, ...MEGA_EXTRA];
