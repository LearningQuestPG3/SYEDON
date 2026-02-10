import { LevelData, CharacterOption } from './types';

export const TILE_SIZE = 40;
export const GRAVITY = 0.6;
export const JUMP_STRENGTH = -12;
export const MOVE_SPEED = 4;
export const FRICTION = 0.8;

/* 
====================================================================
GOOGLE SHEETS INTEGRATION URL
====================================================================
Gantikan URL di bawah dengan URL Google Apps Script (Web App) anda sendiri 
untuk menerima data pemain ke dalam Google Sheet.
Format data yang dihantar (POST):
{ name, className, levelId, score, date, history: [{question, isCorrect}] }
====================================================================
*/
export const GOOGLE_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw_DUMMY_URL_SILA_TUKAR/exec";

// Highly detailed Chibi Legged Animal SVGs
const catSvg = `<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><path d="M20 60 Q5 50 10 30" stroke="#d97706" stroke-width="6" stroke-linecap="round" fill="none"/><rect x="30" y="70" width="8" height="20" rx="4" fill="#b45309" /><rect x="60" y="70" width="8" height="20" rx="4" fill="#b45309" /><ellipse cx="50" cy="65" rx="25" ry="18" fill="#f59e0b" /><rect x="40" y="75" width="8" height="20" rx="4" fill="#d97706" /><rect x="70" y="75" width="8" height="20" rx="4" fill="#d97706" /><circle cx="65" cy="40" r="22" fill="#f59e0b" /><polygon points="55,25 60,10 70,20" fill="#f59e0b" /><polygon points="75,20 85,10 85,25" fill="#f59e0b" /><circle cx="60" cy="38" r="3" fill="#000" /><circle cx="75" cy="38" r="3" fill="#000" /><path d="M65 44 Q67 46 70 44" stroke="#000" stroke-width="2" fill="none"/><circle cx="67" cy="43" r="1.5" fill="#ff9999" /></svg>`;

const dogSvg = `<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><path d="M25 60 Q15 65 20 50" stroke="#713f12" stroke-width="6" stroke-linecap="round" fill="none"/><rect x="30" y="70" width="8" height="20" rx="4" fill="#713f12" /><rect x="60" y="70" width="8" height="20" rx="4" fill="#713f12" /><ellipse cx="50" cy="65" rx="25" ry="18" fill="#a16207" /><rect x="40" y="75" width="8" height="20" rx="4" fill="#854d0e" /><rect x="70" y="75" width="8" height="20" rx="4" fill="#854d0e" /><circle cx="65" cy="40" r="22" fill="#a16207" /><ellipse cx="55" cy="30" rx="5" ry="12" fill="#713f12" transform="rotate(-20 55 30)"/><ellipse cx="78" cy="30" rx="5" ry="12" fill="#713f12" transform="rotate(20 78 30)"/><circle cx="60" cy="38" r="3" fill="#000" /><circle cx="75" cy="38" r="3" fill="#000" /><ellipse cx="68" cy="45" rx="4" ry="3" fill="#000" /></svg>`;

const rabbitSvg = `<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="60" r="8" fill="#fdf2f8" /><rect x="35" y="75" width="8" height="15" rx="4" fill="#db2777" /><ellipse cx="60" cy="80" rx="12" ry="6" fill="#db2777" /><ellipse cx="45" cy="65" rx="22" ry="18" fill="#f472b6" /><ellipse cx="70" cy="85" rx="14" ry="7" fill="#f9a8d4" /><rect x="45" y="75" width="8" height="15" rx="4" fill="#f9a8d4" /><circle cx="65" cy="40" r="20" fill="#f9a8d4" /><ellipse cx="55" cy="15" rx="6" ry="25" fill="#f472b6" /><ellipse cx="55" cy="15" rx="3" ry="20" fill="#fbcfe8" /><ellipse cx="70" cy="15" rx="6" ry="25" fill="#f472b6" /><ellipse cx="70" cy="15" rx="3" ry="20" fill="#fbcfe8" /><circle cx="60" cy="38" r="3" fill="#000" /><circle cx="75" cy="38" r="3" fill="#000" /><circle cx="68" cy="43" r="2" fill="#db2777" /></svg>`;

const foxSvg = `<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><path d="M30 65 Q5 70 10 40 Q25 45 35 60" fill="#c2410c" /><path d="M10 40 Q15 42 12 48" fill="#fff" /><rect x="35" y="70" width="6" height="20" rx="3" fill="#7c2d12" /><rect x="60" y="70" width="6" height="20" rx="3" fill="#7c2d12" /><ellipse cx="50" cy="65" rx="24" ry="16" fill="#ea580c" /><rect x="42" y="75" width="6" height="20" rx="3" fill="#9a3412" /><rect x="68" y="75" width="6" height="20" rx="3" fill="#9a3412" /><circle cx="65" cy="40" r="20" fill="#ea580c" /><polygon points="52,25 58,10 68,22" fill="#ea580c" /><polygon points="72,22 82,10 85,25" fill="#ea580c" /><polygon points="55,40 65,55 75,40" fill="#fff" /><circle cx="60" cy="36" r="3" fill="#000" /><circle cx="72" cy="36" r="3" fill="#000" /><circle cx="65" cy="55" r="3" fill="#000" /></svg>`;

const pandaSvg = `<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="70" width="10" height="20" rx="5" fill="#1f2937" /><rect x="60" y="70" width="10" height="20" rx="5" fill="#1f2937" /><ellipse cx="50" cy="65" rx="26" ry="20" fill="#f8fafc" /><rect x="38" y="70" width="10" height="20" rx="5" fill="#0f172a" /><rect x="68" y="70" width="10" height="20" rx="5" fill="#0f172a" /><path d="M24 65 Q50 85 76 65 L76 50 L24 50 Z" fill="#1f2937" /><circle cx="65" cy="40" r="22" fill="#f8fafc" /><circle cx="50" cy="22" r="8" fill="#1f2937" /><circle cx="80" cy="22" r="8" fill="#1f2937" /><ellipse cx="58" cy="38" rx="6" ry="8" fill="#1f2937" transform="rotate(-20 58 38)" /><ellipse cx="74" cy="38" rx="6" ry="8" fill="#1f2937" transform="rotate(20 74 38)" /><circle cx="58" cy="38" r="2" fill="#fff" /><circle cx="74" cy="38" r="2" fill="#fff" /><circle cx="66" cy="45" r="3" fill="#000" /></svg>`;

const bearSvg = `<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><circle cx="22" cy="65" r="6" fill="#78350f" /><rect x="30" y="70" width="10" height="20" rx="5" fill="#78350f" /><rect x="60" y="70" width="10" height="20" rx="5" fill="#78350f" /><ellipse cx="50" cy="65" rx="26" ry="22" fill="#92400e" /><rect x="40" y="75" width="10" height="20" rx="5" fill="#b45309" /><rect x="70" y="75" width="10" height="20" rx="5" fill="#b45309" /><circle cx="65" cy="40" r="23" fill="#92400e" /><circle cx="50" cy="22" r="8" fill="#92400e" /><circle cx="80" cy="22" r="8" fill="#92400e" /><ellipse cx="65" cy="45" rx="10" ry="8" fill="#fcd34d" /><circle cx="60" cy="35" r="3" fill="#000" /><circle cx="72" cy="35" r="3" fill="#000" /><circle cx="65" cy="42" r="3" fill="#000" /><path d="M62 46 Q65 48 68 46" stroke="#000" stroke-width="2" fill="none"/></svg>`;

export const alienSvg = `<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="45" r="35" fill="#22c55e" /><ellipse cx="35" cy="40" rx="10" ry="15" fill="#000" transform="rotate(-15 35 40)" /><ellipse cx="65" cy="40" rx="10" ry="15" fill="#000" transform="rotate(15 65 40)" /><path d="M40 70 Q50 80 60 70" stroke="#000" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="50" cy="90" r="20" fill="#15803d" opacity="0.5" transform="scale(1, 0.3)"/></svg>`;

// Extremely Fierce LOTR-style Cinematic Dragon (Smaug inspired) engulfing a town in fire
export const dragonSvg = `
<svg viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
  <defs>
    <!-- Background Smoky Sky -->
    <radialGradient id="skyGradient" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#4a1c0d" />
      <stop offset="50%" stop-color="#1c0b05" />
      <stop offset="100%" stop-color="#080302" />
    </radialGradient>
    
    <!-- Intense Fire Blast Gradient -->
    <linearGradient id="fireBlast" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="20%" stop-color="#fef08a" />
      <stop offset="60%" stop-color="#ea580c" />
      <stop offset="100%" stop-color="#7f1d1d" stop-opacity="0" />
    </linearGradient>

    <!-- Leathery Wing Gradient -->
    <radialGradient id="wingGradient" cx="50%" cy="20%" r="80%">
      <stop offset="0%" stop-color="#2a0a0a" />
      <stop offset="70%" stop-color="#110404" />
      <stop offset="100%" stop-color="#050101" />
    </radialGradient>
    
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="15" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Deep Smoky Sky Background -->
  <rect width="1200" height="800" fill="url(#skyGradient)" />
  
  <!-- Back Embers and Smoke -->
  <circle cx="300" cy="300" r="250" fill="#ea580c" opacity="0.1" filter="url(#glow)" />
  <circle cx="900" cy="350" r="300" fill="#ea580c" opacity="0.05" filter="url(#glow)" />

  <!-- Massive Left Wing -->
  <path d="M 500 350 C 250 -50, -50 150, -100 400 C 50 550, 200 450, 450 500 Z" fill="url(#wingGradient)" stroke="#0a0202" stroke-width="5" />
  <path d="M 500 350 C 300 100, 100 200, -50 350" fill="none" stroke="#450a0a" stroke-width="8" opacity="0.7" /> <!-- Wing Bones -->
  <path d="M 450 400 C 250 250, 50 400, 20 450" fill="none" stroke="#450a0a" stroke-width="6" opacity="0.6" />
  
  <!-- Massive Right Wing -->
  <path d="M 700 350 C 950 -50, 1250 150, 1300 400 C 1150 550, 1000 450, 750 500 Z" fill="url(#wingGradient)" stroke="#0a0202" stroke-width="5" />
  <path d="M 700 350 C 900 100, 1100 200, 1250 350" fill="none" stroke="#450a0a" stroke-width="8" opacity="0.7" /> <!-- Wing Bones -->
  <path d="M 750 400 C 950 250, 1150 400, 1180 450" fill="none" stroke="#450a0a" stroke-width="6" opacity="0.6" />

  <!-- The Fire Blast (Behind the town, coming from the mouth) -->
  <polygon points="570,380 630,380 900,800 300,800" fill="url(#fireBlast)" opacity="0.95" filter="url(#glow)" className="animate-pulse" />

  <!-- Dragon Body & Neck -->
  <path d="M 500 700 C 450 500, 550 450, 580 350 C 600 400, 620 350, 620 350 C 650 450, 750 500, 700 700 Z" fill="#140402" />
  
  <!-- Scaly Belly Texture -->
  <path d="M 540 650 C 530 550, 570 450, 580 380 C 620 450, 650 550, 660 650 Z" fill="#2e0a05" />
  <path d="M 550 500 Q 600 520 650 500 M 545 550 Q 600 570 655 550 M 540 600 Q 600 620 660 600" fill="none" stroke="#140402" stroke-width="4" />
  
  <!-- Back Spikes -->
  <polygon points="500,700 450,650 490,600 460,550 500,500 480,450 530,420 550,380" fill="#050100" />
  <polygon points="700,700 750,650 710,600 740,550 700,500 720,450 670,420 650,380" fill="#050100" />

  <!-- Dragon Head (Facing forward, menacing) -->
  <!-- Base Head -->
  <path d="M 530 250 C 500 150, 700 150, 670 250 C 690 320, 650 380, 600 380 C 550 380, 510 320, 530 250 Z" fill="#140402" stroke="#050100" stroke-width="4" />
  
  <!-- Wicked Horns -->
  <path d="M 540 180 C 480 100, 420 120, 400 150 C 450 180, 500 190, 530 220 Z" fill="#0a0201" stroke="#2a0a0a" stroke-width="2" />
  <path d="M 660 180 C 720 100, 780 120, 800 150 C 750 180, 700 190, 670 220 Z" fill="#0a0201" stroke="#2a0a0a" stroke-width="2" />
  <path d="M 560 160 C 520 80, 480 70, 460 90 C 500 120, 540 150, 560 180 Z" fill="#0a0201" stroke="#2a0a0a" stroke-width="2" />
  <path d="M 640 160 C 680 80, 720 70, 740 90 C 700 120, 660 150, 640 180 Z" fill="#0a0201" stroke="#2a0a0a" stroke-width="2" />
  
  <!-- Snout / Nose -->
  <path d="M 570 340 L 600 380 L 630 340 Z" fill="#0a0201" />
  <circle cx="585" cy="360" r="4" fill="#000" />
  <circle cx="615" cy="360" r="4" fill="#000" />

  <!-- Glowing Yellow/Orange Eyes -->
  <path d="M 540 280 L 570 270 L 560 290 Z" fill="#fef08a" filter="url(#glow)" />
  <path d="M 660 280 L 630 270 L 640 290 Z" fill="#fef08a" filter="url(#glow)" />
  <!-- Slit Pupils -->
  <ellipse cx="560" cy="280" rx="2" ry="6" fill="#000" />
  <ellipse cx="640" cy="280" rx="2" ry="6" fill="#000" />

  <!-- Terrible Open Jaw and Teeth -->
  <polygon points="560,370 570,380 580,370 590,385 600,375 610,385 620,370 630,380 640,370" fill="#fff" opacity="0.8" />
  <polygon points="570,390 580,380 590,395 600,385 610,395 620,380 630,390" fill="#fff" opacity="0.8" />

  <!-- Burning Town / Village at the Bottom -->
  <!-- Back Row Houses -->
  <path d="M 0 800 L 0 650 L 50 600 L 100 650 L 100 800 Z" fill="#080301" />
  <path d="M 80 800 L 80 680 L 150 620 L 220 680 L 220 800 Z" fill="#080301" />
  <path d="M 900 800 L 900 650 L 980 580 L 1060 650 L 1060 800 Z" fill="#080301" />
  <path d="M 1000 800 L 1000 620 L 1100 550 L 1200 620 L 1200 800 Z" fill="#080301" />

  <!-- Foreground Houses & Bridge in Silhouette -->
  <path d="M -50 800 L -50 680 L 40 600 L 130 680 L 130 800 Z" fill="#000" />
  <path d="M 100 800 L 100 700 L 180 650 L 260 700 L 260 800 Z" fill="#000" />
  
  <path d="M 850 800 L 850 720 L 950 630 L 1050 720 L 1050 800 Z" fill="#000" />
  <path d="M 1000 800 L 1000 680 L 1100 600 L 1200 680 L 1200 800 Z" fill="#000" />

  <!-- The Bridge in the Center -->
  <rect x="250" y="720" width="600" height="25" fill="#000" />
  <rect x="300" y="745" width="20" height="55" fill="#000" />
  <rect x="450" y="745" width="20" height="55" fill="#000" />
  <rect x="600" y="745" width="20" height="55" fill="#000" />
  <rect x="750" y="745" width="20" height="55" fill="#000" />

  <!-- Foreground Fires Overlapping the Town -->
  <g className="animate-pulse">
    <path d="M 50 750 Q 100 650 150 750 Q 100 700 50 750 Z" fill="#ea580c" filter="url(#glow)" />
    <path d="M 200 780 Q 250 680 300 780 Q 250 720 200 780 Z" fill="#facc15" filter="url(#glow)" />
    <path d="M 800 740 Q 880 600 950 740 Q 880 680 800 740 Z" fill="#ea580c" filter="url(#glow)" />
    <path d="M 1050 780 Q 1100 650 1150 780 Q 1100 720 1050 780 Z" fill="#facc15" filter="url(#glow)" />
    
    <!-- Fire on the bridge -->
    <path d="M 400 720 Q 450 620 500 720 Q 450 680 400 720 Z" fill="#ea580c" filter="url(#glow)" />
    <path d="M 550 720 Q 600 580 650 720 Q 600 660 550 720 Z" fill="#fef08a" filter="url(#glow)" />
  </g>
  
  <!-- Falling Embers -->
  <circle cx="450" cy="550" r="6" fill="#fef08a" opacity="0.8" className="animate-pulse" filter="url(#glow)" />
  <circle cx="350" cy="650" r="4" fill="#ea580c" opacity="0.9" filter="url(#glow)" />
  <circle cx="750" cy="500" r="5" fill="#fef08a" opacity="0.7" className="animate-pulse" filter="url(#glow)" />
  <circle cx="850" cy="600" r="8" fill="#ea580c" opacity="0.8" filter="url(#glow)" />
</svg>
`;

// Available Characters
export const CHARACTERS: CharacterOption[] = [
  { id: 'cat', name: 'Kucing', emoji: '🐱', svg: catSvg, color: '#f59e0b' },
  { id: 'dog', name: 'Anjing', emoji: '🐶', svg: dogSvg, color: '#a16207' },
  { id: 'rabbit', name: 'Arnab', emoji: '🐰', svg: rabbitSvg, color: '#ec4899' },
  { id: 'fox', name: 'Musang', emoji: '🦊', svg: foxSvg, color: '#ea580c' },
  { id: 'panda', name: 'Panda', emoji: '🐼', svg: pandaSvg, color: '#14b8a6' },
  { id: 'bear', name: 'Beruang', emoji: '🐻', svg: bearSvg, color: '#92400e' }
];

// Maps:
// . = empty
// X = solid ground/block
// ? = question block (requires answering to pass)
// P = player start
// G = goal
// A = Alien Enemy
// M = Moving Platform

export const LEVELS: LevelData[] = [
  {
    id: 1,
    title: "Tahap 1: Asas Pola",
    description: "Jawab soalan asas tentang pola dan corak nombor. (TP2)",
    tp: "TP2",
    map: [
      "........................................",
      "........................................",
      "........................................",
      "........................................",
      "........................................",
      "..................X.....................",
      ".......?..........X.........?...........",
      ".......X.....A....X.........X....A....G.",
      "P......X..........X.........X.........X.",
      "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
    ],
    // Larger question pool for shuffling
    questions: [
      { id: "q1_1", text: "Apakah pola bagi jujukan ini: 2, 4, 6, 8, ... ?", options: ["Menambah 2", "Mendarab 2", "Menolak 2", "Membahagi 2"], correctAnswerIndex: 0, explanation: "Setiap nombor ditambah 2 untuk mendapat nombor seterusnya." },
      { id: "q1_2", text: "Kenalpasti pola bagi jujukan: 100, 90, 80, 70, ...", options: ["Menolak 5", "Menolak 10", "Membahagi 10", "Tolak 20"], correctAnswerIndex: 1, explanation: "Setiap nombor berkurang sebanyak 10." },
      { id: "q1_3", text: "Pola jujukan 5, 15, 45, 135 ialah...", options: ["Tambah 10", "Darab 3", "Darab 5", "Tolak 3"], correctAnswerIndex: 1, explanation: "Setiap nombor didarab dengan 3." },
      { id: "q1_4", text: "Apakah pola bagi jujukan: 80, 40, 20, 10, ... ?", options: ["Tolak 40", "Bahagi 2", "Darab 2", "Tolak 10"], correctAnswerIndex: 1, explanation: "Setiap nombor dibahagi dengan 2." },
      { id: "q1_5", text: "Corak objek: Segitiga, Segiempat, Pentagon. Apakah pola ini?", options: ["Sisi berkurang 1", "Sisi tetap", "Sisi bertambah 1", "Sisi bertambah 2"], correctAnswerIndex: 2, explanation: "Segitiga(3), Segiempat(4), Pentagon(5). Bilangan sisi bertambah 1." }
    ]
  },
  {
    id: 2,
    title: "Tahap 2: Pola Ganjil & Genap",
    description: "Kenalpasti pola dalam set nombor ganjil dan genap. (TP2)",
    tp: "TP2",
    map: [
      "........................................",
      "........................................",
      "........................................",
      "........................................",
      "........................................",
      ".......X................................",
      ".......X..........M..........?..........",
      ".......X.....................X........G.",
      "P......X.....A.........A.....X........X.",
      "XXXXX..XXXXXXXXXXXXXXXXXXX...XXXXXXXXXXX"
    ],
    questions: [
      { id: "q2_1", text: "Nyatakan pola bagi nombor genap: 12, 14, 16, 18, ...", options: ["Tolak 2", "Tambah 2", "Darab 2", "Bahagi 2"], correctAnswerIndex: 1, explanation: "Nombor genap berturutan ditambah 2." },
      { id: "q2_2", text: "Antara berikut yang manakah urutan nombor ganjil?", options: ["2, 4, 6", "11, 13, 15", "10, 15, 20", "1, 2, 3"], correctAnswerIndex: 1, explanation: "11, 13, 15 adalah urutan nombor ganjil." },
      { id: "q2_3", text: "Pola nombor Fibonnaci: 1, 1, 2, 3, 5, 8, ... Apakah coraknya?", options: ["Tambah 2", "Darab 2", "Tambah 2 nombor sebelumnya", "Tolak 1"], correctAnswerIndex: 2, explanation: "Nombor seterusnya ialah hasil tambah dua nombor sebelumnya." },
      { id: "q2_4", text: "Lengkapkan jujukan nombor ganjil: 7, 9, __, 13.", options: ["10", "11", "12", "14"], correctAnswerIndex: 1, explanation: "Selepas 9, nombor ganjil seterusnya ialah 11." }
    ]
  },
  {
    id: 3,
    title: "Tahap 3: Mencari Sebutan",
    description: "Kira sebutan tertentu dalam suatu jujukan. (TP3)",
    tp: "TP3",
    map: [
      "........................................",
      "........................................",
      "........................................",
      "............?...........................",
      "..........XXX.......?...................",
      "..................XXX...A...............",
      "......X......M.........................G",
      "......X.........A.........XXXXX.....XXXX",
      "P.....X.................................",
      "XXXXXXX................................."
    ],
    questions: [
      { id: "q3_1", text: "Apakah sebutan ke-6 bagi jujukan: 2, 4, 8, 16, ... ?", options: ["24", "32", "64", "128"], correctAnswerIndex: 2, explanation: "Polanya mendarab 2. Sebutan ke-5: 32, Sebutan ke-6: 64." },
      { id: "q3_2", text: "Diberi jujukan 1, 4, 7, 10, ... Apakah sebutan ke-7?", options: ["16", "19", "22", "25"], correctAnswerIndex: 1, explanation: "Polanya tambah 3. T5=13, T6=16, T7=19." },
      { id: "q3_3", text: "Jujukan: 50, 45, 40, 35... Apakah sebutan ke-8?", options: ["20", "15", "10", "5"], correctAnswerIndex: 1, explanation: "Tolak 5 setiap sebutan. T5=30, T6=25, T7=20, T8=15." },
      { id: "q3_4", text: "Diberi sebutan ke-n, Tn = 2n + 1. Cari sebutan ke-4.", options: ["5", "7", "9", "11"], correctAnswerIndex: 2, explanation: "T4 = 2(4) + 1 = 8 + 1 = 9." }
    ]
  },
  {
    id: 4,
    title: "Tahap 4: Rumus Algebra",
    description: "Menjana ungkapan algebra bagi jujukan. (TP3)",
    tp: "TP3",
    map: [
      "........................................",
      "........................................",
      "........................?...............",
      "............M...........X...............",
      "..................A.....X...............",
      ".......X........XXXXX...X...M...........",
      ".......X.............................G..",
      ".......X.............................X..",
      "P......X................?............X..",
      "XXXXXXX.................X............XXX"
    ],
    questions: [
      { id: "q4_1", text: "Jujukan: 2, 4, 6, 8. Apakah ungkapan algebra bagi sebutan ke-n?", options: ["n + 1", "2n", "n + 2", "3n - 1"], correctAnswerIndex: 1, explanation: "Nilai berganda dengan 2, maka rumusnya ialah 2n." },
      { id: "q4_2", text: "Jujukan: 1, 3, 5, 7. Rumus bagi jujukan ini ialah...", options: ["2n - 1", "2n + 1", "n + 2", "3n - 2"], correctAnswerIndex: 0, explanation: "Gantikan n=1, 2(1)-1 = 1. Gantikan n=2, 2(2)-1 = 3." },
      { id: "q4_3", text: "Jika rumus ialah Tn = 5n, apakah sebutan ke-10?", options: ["15", "25", "50", "100"], correctAnswerIndex: 2, explanation: "Gantikan n=10. 5(10) = 50." },
      { id: "q4_4", text: "Jujukan: 10, 20, 30, 40... Ungkapan algebra yang sesuai ialah?", options: ["10 + n", "10n", "n / 10", "n + 10"], correctAnswerIndex: 1, explanation: "Setiap nilai adalah gandaan 10 bagi kedudukannya (10n)." }
    ]
  },
  {
    id: 5,
    title: "Tahap 5: Penyelesaian Masalah",
    description: "Gunakan kemahiran anda untuk selesaikan masalah harian. (TP4)",
    tp: "TP4",
    map: [
      "........................................",
      "........................................",
      ".........................?..............",
      ".........................X..............",
      ".............?..........................",
      "...........XXX...A......................",
      "......M........................X........",
      ".....................A...M.....X.......G",
      "P..............................X.......X",
      "XXXXX..........XXXXXXX.........XXXXXXXXX"
    ],
    questions: [
      { id: "q5_1", text: "Ali mula menabung RM10. Setiap bulan dia tambah tabungannya sebanyak RM5 berturut-turut (Bulan 1: RM10, Bulan 2: RM15...). Berapa tabungannya pada bulan ke-4?", options: ["RM20", "RM25", "RM30", "RM35"], correctAnswerIndex: 1, explanation: "Bulan 1: 10, Bulan 2: 15, Bulan 3: 20, Bulan 4: 25." },
      { id: "q5_2", text: "Tinggi sebatang pokok anak benih ialah 15cm. Ia membesar 4cm setiap minggu. Berapakah tingginya selepas 5 minggu?", options: ["20cm", "25cm", "30cm", "35cm"], correctAnswerIndex: 3, explanation: "15 + (4 * 5) = 15 + 20 = 35cm." },
      { id: "q5_3", text: "Bakteria berganda 2 kali ganda setiap jam. Jika jam pertama ada 3 bakteria, berapakah pada jam ke-5?", options: ["15", "24", "48", "96"], correctAnswerIndex: 2, explanation: "J1=3, J2=6, J3=12, J4=24, J5=48." },
      { id: "q5_4", text: "Sebuah stadium mempunyai 20 kerusi di baris pertama, 24 di baris ke-2, 28 di baris ke-3. Berapa kerusi di baris ke-6?", options: ["36", "40", "44", "48"], correctAnswerIndex: 1, explanation: "Pola +4. B4=32, B5=36, B6=40." }
    ]
  }
];
