// Bigger Quiz — Mega 60 — SERVER SIDE ONLY.
// Same rule as the quiz bank: the correct index must never reach a browser
// before the reveal phase. 60 questions: the full 30-question Live Quiz
// bank, plus 30 from Delhi_comic_con.docx (10 famous picks + 20 more,
// added 3 Dec on Kirti's "20 questions daal de us file se").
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
  // --- 20 more from Delhi_comic_con.docx (3 Dec, "20 questions daal de") ---
  // Skipped the most niche leftovers: Miraculous Sentimonster / Duusu /
  // Master Fu, Owl House, Naruto Indra Mangekyo, Fullmetal Father, Hunter Netero.
  {
    category: "Nerd Quiz",
    text: "JoJo's Bizarre Adventure ko kis manga artist ne banaya?",
    options: ["Yoshihiro Togashi", "Hirohiko Araki", "Tite Kubo", "Naoki Urasawa"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Death Note me L ka successor Wammy's House se kaun hai?",
    options: ["Mello", "Near", "Matt", "Mikami"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Demon Slayer me Tengen Uzui kaunsi breathing style use karta hai?",
    options: ["Beast Breathing", "Love Breathing", "Sound Breathing", "Flower Breathing"],
    correct: 2,
  },
  {
    category: "Nerd Quiz",
    text: "Berserk manga ko kisne banaya?",
    options: ["Eiichiro Oda", "Kentaro Miura", "Takehiko Inoue", "Hirohiko Araki"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Minecraft me kaunsa mob teleport kar sakta hai aur blocks utha sakta hai?",
    options: ["Creeper", "Enderman", "Endermite", "Shulker"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Adventure Time me Ice King ki asli pehchan kya hai?",
    options: ["Simon Petrikov", "Martin Mertens", "Fern", "Hunson Abadeer"],
    correct: 0,
  },
  {
    category: "Nerd Quiz",
    text: "The Walking Dead ko pehle kis comic company ne publish kiya?",
    options: ["DC Comics", "Marvel Comics", "Image Comics", "Dark Horse Comics"],
    correct: 2,
  },
  {
    category: "Nerd Quiz",
    text: "Tokyo Ghoul me ghouls ki jaanch karne wali organisation ka naam kya hai?",
    options: ["AOGIRI", "CCG", "V Organization", "Anteiku"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Bleach me Ichigo Kurosaki ke Bankai ka naam kya hai?",
    options: ["Senbonzakura Kageyoshi", "Zanka no Tachi", "Tensa Zangetsu", "Katen Kyokotsu"],
    correct: 2,
  },
  {
    category: "Nerd Quiz",
    text: "One Piece pehle kis magazine me serialise hua tha?",
    options: ["Weekly Shonen Sunday", "Weekly Shonen Jump", "Weekly Shonen Magazine", "V Jump"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Jujutsu Kaisen me Sukuna ke Domain Expansion ka naam kya hai?",
    options: ["Unlimited Void", "Malevolent Shrine", "Chimera Shadow Garden", "Self-Embodiment of Perfection"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Pokemon franchise me sabse pehle design kiya gaya Pokemon kaunsa tha?",
    options: ["Pikachu", "Bulbasaur", "Rhydon", "Charizard"],
    correct: 2,
  },
  {
    category: "Nerd Quiz",
    text: "The Legend of Zelda me kingdom ka naam kya hai?",
    options: ["Termina", "Hyrule", "Lorule", "Koholint"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Attack on Titan me Ymir Fritz ke paas pehle kaunsa Titan tha?",
    options: ["Founding Titan", "Attack Titan", "Jaw Titan", "War Hammer Titan"],
    correct: 0,
  },
  {
    category: "Nerd Quiz",
    text: "Doctor Strange ke mentor ka naam kya hai?",
    options: ["Wong", "The Ancient One", "Dormammu", "Mordo"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Time ko manipulate karne wala Infinity Stone kaunsa hai?",
    options: ["Soul Stone", "Mind Stone", "Time Stone", "Power Stone"],
    correct: 2,
  },
  {
    category: "Nerd Quiz",
    text: "Harry Potter me ajeeb stories chhapne wali magazine ka naam kya hai?",
    options: ["Witch Weekly", "The Quibbler", "The Daily Prophet", "The Wizarding Gazette"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Miraculous me pehle seasons me Butterfly Miraculous use karne wala villain kaun hai?",
    options: ["Mayura", "Hawk Moth", "Chat Blanc", "Shadow Moth"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "The Amazing World of Gumball ko kis studio ne banaya?",
    options: ["Nickelodeon Animation Studio", "Cartoon Network Studios Europe", "Pixar", "DreamWorks Animation"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Roll No. 21 me Kris kis school me padhta hai?",
    options: ["St. Xavier's", "Mathura Das School", "Krishna Public School", "Gokuldham School"],
    correct: 1,
  },
];

export const MEGA_QUESTIONS: Question[] = [...QUESTIONS, ...MEGA_EXTRA];
