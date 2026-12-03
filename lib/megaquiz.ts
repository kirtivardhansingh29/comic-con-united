// Bigger Quiz — Mega 50 — SERVER SIDE ONLY.
// Same rule as the quiz bank: the correct index must never reach a browser
// before the reveal phase. Scoring is identical to Live Quiz
// (600 base + up to 400 speed bonus).
//
// Order: SHUFFLED 3 Dec 2026 (seed 20261203) — last time (26 Nov) ke
// Live Quiz sequence se alag hai. 50 questions: 30 base + 20 docx
// (10 uncommon/studio wale hataye gaye). Order yahan FIXED hai —
// har deploy par yahi order chalega, aur Q&A file bhi yahi order hai.

import type { Question } from "./questions";

export const MEGA_QUESTIONS: Question[] = [
  {
    category: "Nerd Quiz",
    text: "Time ko manipulate karne wala Infinity Stone kaunsa hai?",
    options: ["Soul Stone", "Mind Stone", "Time Stone", "Power Stone"],
    correct: 2,
  },
  {
    category: "Nerd Quiz",
    text: "Demon Slayer me Tengen Uzui kaunsi breathing style use karta hai?",
    options: ["Beast Breathing", "Love Breathing", "Sound Breathing", "Flower Breathing"],
    correct: 2,
  },
  {
    category: "Dialogue Pura Karo",
    text: "“Don ko pakadna mushkil hi nahi, ________ hai!”",
    options: ["Aasaan", "Naamumkin", "Zaroori", "Timepass"],
    correct: 1,
  },
  {
    category: "Sach Ya Jhooth",
    text: "Sach ya Jhooth: Doraemon ki 4D jeb se kuch bhi nikal sakta hai.",
    options: ["Sach", "Jhooth"],
    correct: 0,
  },
  {
    category: "Nerd Quiz",
    text: "Nagraj ka asal naam kya hai?",
    options: ["Vishal", "Raj", "Suraj", "Nagendra"],
    correct: 1,
  },
  {
    category: "Sach Ya Jhooth",
    text: "Sach ya Jhooth: Doraemon ko billiyon se darr lagta hai.",
    options: ["Sach", "Jhooth"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Pikachu kis type ka Pokemon hai?",
    options: ["Fire", "Water", "Grass", "Electric"],
    correct: 3,
  },
  {
    category: "Nerd Quiz",
    text: "Doraemon kis century se aaya hai?",
    options: ["20th century", "21st century", "22nd century", "25th century"],
    correct: 2,
  },
  {
    category: "Nerd Quiz",
    text: "Avengers: Endgame me Thanos ke Infinity Gauntlet me kul kitne Infinity Stones the?",
    options: ["4", "5", "6", "7"],
    correct: 2,
  },
  {
    category: "Nerd Quiz",
    text: "Captain America ki shield kis metal se bani hai?",
    options: ["Adamantium", "Vibranium", "Titanium", "Uru"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Avatar: The Last Airbender me metalbending sabse pehle kisne discover ki?",
    options: ["Katara", "Toph Beifong", "Azula", "Suki"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Gravity Falls me triangular demon ka naam kya hai?",
    options: ["Gideon", "Bill Cipher", "Blendin Blandin", "The Axolotl"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Naruto ka sabse khaas jutsu kaun sa hai?",
    options: ["Rasengan", "Shadow Clone Jutsu (Kage Bunshin)", "Chidori", "Fireball Jutsu"],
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
    text: "Phineas and Ferb me unke pet platypus ka naam kya hai?",
    options: ["Perry", "Harry", "Terry", "Barry"],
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
    text: "Avatar: The Last Airbender me Aang ke flying bison ka naam kya hai?",
    options: ["Appa", "Momo", "Naga", "Fang"],
    correct: 0,
  },
  {
    category: "Nerd Quiz",
    text: "Kaunsa Robin aage jaakar Red Hood banta hai?",
    options: ["Dick Grayson", "Tim Drake", "Jason Todd", "Damian Wayne"],
    correct: 2,
  },
  {
    category: "Emoji Pehchano",
    text: "🕷️ 🕸️ 🧑 — ye hero kaun hai?",
    options: ["Spider-Man", "Batman", "Iron Man", "Ant-Man"],
    correct: 0,
  },
  {
    category: "Nerd Quiz",
    text: "Iron Man ka asal naam kya hai?",
    options: ["Steve Rogers", "Bruce Banner", "Tony Stark", "Clint Barton"],
    correct: 2,
  },
  {
    category: "Nerd Quiz",
    text: "Kis MCU film me pehli baar saare Avengers ek saath aaye?",
    options: ["Iron Man 2", "Avengers: Age of Ultron", "The Avengers (2012)", "Captain America: Civil War"],
    correct: 2,
  },
  {
    category: "Emoji Pehchano",
    text: "🦇 🌃 🧑 — ye hero kaun hai?",
    options: ["Spider-Man", "Superman", "Batman", "Nightwing"],
    correct: 2,
  },
  {
    category: "Nerd Quiz",
    text: "Superman ka biological birth name kya hai?",
    options: ["Kal-El", "Jor-El", "Zor-El", "Kara-Zor-El"],
    correct: 0,
  },
  {
    category: "Sach Ya Jhooth",
    text: "Sach ya Jhooth: Batman ke paas koi superpower nahi hai.",
    options: ["Sach", "Jhooth"],
    correct: 0,
  },
  {
    category: "Emoji Pehchano",
    text: "🐲 🔮 ⭐ — ye series kaun si hai?",
    options: ["Naruto", "Dragon Ball", "Pokemon", "Beyblade"],
    correct: 1,
  },
  {
    category: "Ulta-Pulta Naam",
    text: "UKGO ko sudharo — hero ka sahi naam kya hai?",
    options: ["Kogu", "Gouku", "Goku", "Kugo"],
    correct: 2,
  },
  {
    category: "Nerd Quiz",
    text: "Chhota Bheem kahan rehta hai?",
    options: ["Pehelwanpur", "Dholakpur", "Fatehpur", "Chandanpur"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Batman ka asal naam kya hai?",
    options: ["Clark Kent", "Peter Parker", "Tony Stark", "Bruce Wayne"],
    correct: 3,
  },
  {
    category: "Nerd Quiz",
    text: "Goku ka sabse mashhoor attack kaun sa hai?",
    options: ["Kamehameha", "Special Beam Cannon", "Destructo Disc", "Final Flash"],
    correct: 0,
  },
  {
    category: "Dialogue Pura Karo",
    text: "Motu Patlu: “Khali pet mere dimag ki ________ nahi jalti.”",
    options: ["Light", "Tube", "Batti", "Bijli"],
    correct: 2,
  },
  {
    category: "Nerd Quiz",
    text: "Marvel Comics me Ultron ko kisne banaya tha?",
    options: ["Tony Stark", "Bruce Banner", "Hank Pym", "Reed Richards"],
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
    text: "Doctor Strange ke mentor ka naam kya hai?",
    options: ["Wong", "The Ancient One", "Dormammu", "Mordo"],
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
    text: "Batman ke butler ka naam kya hai?",
    options: ["Lucius Fox", "Alfred Pennyworth", "James Gordon", "Harvey Bullock"],
    correct: 1,
  },
  {
    category: "Sach Ya Jhooth",
    text: "Sach ya Jhooth: MCU ki sabse pehli film Iron Man (2008) hai.",
    options: ["Sach", "Jhooth"],
    correct: 0,
  },
  {
    category: "Dialogue Pura Karo",
    text: "Avengers… ________!",
    options: ["Charge", "Attack", "Assemble", "Together"],
    correct: 2,
  },
  {
    category: "Ulta-Pulta Naam",
    text: "TANBA ko sudharo — hero ka sahi naam kya hai?",
    options: ["Bantan", "Batman", "Tabna", "Natab"],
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
    text: "Jujutsu Kaisen me Sukuna ke Domain Expansion ka naam kya hai?",
    options: ["Unlimited Void", "Malevolent Shrine", "Chimera Shadow Garden", "Self-Embodiment of Perfection"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Harry Potter me ajeeb stories chhapne wali magazine ka naam kya hai?",
    options: ["Witch Weekly", "The Quibbler", "The Daily Prophet", "The Wizarding Gazette"],
    correct: 1,
  },
  {
    category: "Nerd Quiz",
    text: "Hulk ka asal naam kya hai?",
    options: ["Bruce Banner", "Tony Stark", "Peter Parker", "Thor Odinson"],
    correct: 0,
  },
  {
    category: "Nerd Quiz",
    text: "Motu Patlu me Motu ka favourite khana kya hai?",
    options: ["Samosa", "Jalebi", "Kachori", "Pakora"],
    correct: 0,
  },
  {
    category: "Nerd Quiz",
    text: "Thor ke hathode ka naam kya hai?",
    options: ["Stormbreaker", "Gungnir", "Mjolnir", "Aegis"],
    correct: 2,
  },
  {
    category: "Nerd Quiz",
    text: "Attack on Titan me Ymir Fritz ke paas pehle kaunsa Titan tha?",
    options: ["Founding Titan", "Attack Titan", "Jaw Titan", "War Hammer Titan"],
    correct: 0,
  },
  {
    category: "Nerd Quiz",
    text: "Luffy ke crew ka naam kya hai?",
    options: ["Red Hair Pirates", "Whitebeard Pirates", "Straw Hat Pirates (Mugiwara)", "Heart Pirates"],
    correct: 2,
  },
  {
    category: "Nerd Quiz",
    text: "Shaktimaan ka asal naam kya hai?",
    options: ["Pandit Gangadhar", "Raj", "Major Aditya", "Pandit Trilok"],
    correct: 0,
  },
  {
    category: "Ulta-Pulta Naam",
    text: "JARGAN ko sudharo — hero ka sahi naam kya hai?",
    options: ["Jangar", "Nagraj", "Rajang", "Gargan"],
    correct: 1,
  },
  {
    category: "Emoji Pehchano",
    text: "🍜 🦊 👦 — ye ninja kaun hai?",
    options: ["Goku", "Luffy", "Naruto", "Shinchan"],
    correct: 2,
  },
  {
    category: "Sach Ya Jhooth",
    text: "Sach ya Jhooth: Chacha Chaudhary ka saathi Sabu Jupiter grah se aaya hai.",
    options: ["Sach", "Jhooth"],
    correct: 0,
  },
];
