// Saudization figures recomputed 6 Dec 2026 with the org-id company matcher.
// Source of truth: saudization-decider docs/company-figures.md (commit c9bf08b).
// Every earlier figure was produced by a slug-only matcher that dropped real
// employees, so nothing here was carried forward from a previous run.
//
// A figure is Saudi / (Saudi + not) over the people visible on LinkedIn. The low/high
// band counts the undecided middle as all not, then all Saudi. A company with fewer
// than three people has no publishable percentage and is marked too-few-samples.

export type Saudization =
  | { kind: "figure"; pct: number; low: number; high: number; n: number }
  | { kind: "too-few-samples"; n: number }
  | { kind: "no-figure" }

export const saudization: Record<string, Saudization> = {
  "abwab-ai": { kind: "figure", pct: 37.5, low: 37.5, high: 37.5, n: 8 }, // Abwab.ai
  "aec": { kind: "figure", pct: 28.6, low: 25, high: 37.5, n: 8 }, // Advanced Electronics Company
  "alat": { kind: "figure", pct: 50, low: 50, high: 50, n: 6 }, // Alat
  "algooru": { kind: "figure", pct: 33.3, low: 25, high: 50, n: 8 }, // AlGooru
  "aramco-digital": { kind: "figure", pct: 33.3, low: 28.6, high: 42.9, n: 7 }, // Aramco Digital
  "arat": { kind: "figure", pct: 52, low: 44.8, high: 58.6, n: 29 }, // Arat Capital
  "audiom": { kind: "figure", pct: 37.5, low: 37.5, high: 37.5, n: 8 }, // Audiom
  "aumet": { kind: "figure", pct: 0, low: 0, high: 0, n: 8 }, // Aumet
  "aya": { kind: "figure", pct: 63.3, low: 63.3, high: 63.3, n: 30 }, // Aya
  "ayen": { kind: "figure", pct: 65.4, low: 58.6, high: 69, n: 29 }, // AYEN
  "ballurh": { kind: "figure", pct: 100, low: 100, high: 100, n: 6 }, // Ballurh
  "bynow": { kind: "figure", pct: 12.5, low: 12.5, high: 12.5, n: 8 }, // Bynow
  "caly": { kind: "figure", pct: 87.5, low: 87.5, high: 87.5, n: 8 }, // Caly
  "carwah": { kind: "figure", pct: 16.7, low: 12.5, high: 37.5, n: 8 }, // CARWAH
  "ceer": { kind: "figure", pct: 28.6, low: 25, high: 37.5, n: 8 }, // Ceer Motors
  "center3": { kind: "figure", pct: 78.6, low: 75.9, high: 79.3, n: 29 }, // Center3
  "classera": { kind: "figure", pct: 0, low: 0, high: 0, n: 8 }, // Classera
  "cognna": { kind: "figure", pct: 57.1, low: 57.1, high: 57.1, n: 7 }, // Cognna
  "cranl": { kind: "too-few-samples", n: 2 }, // Cranl
  "cura": { kind: "no-figure" }, // Cura
  "cycls": { kind: "figure", pct: 62.5, low: 62.5, high: 62.5, n: 8 }, // Cycls
  "d360": { kind: "figure", pct: 78.6, low: 73.3, high: 80, n: 30 }, // D360 Bank
  "deep-sa": { kind: "too-few-samples", n: 1 }, // DEEP.SA
  "dhimam": { kind: "figure", pct: 100, low: 83.3, high: 100, n: 6 }, // Dhimam
  "doos": { kind: "figure", pct: 57.1, low: 50, high: 62.5, n: 8 }, // Doos
  "dphish": { kind: "figure", pct: 6.7, low: 6.7, high: 6.7, n: 30 }, // dPhish
  "edama": { kind: "figure", pct: 50, low: 50, high: 50, n: 8 }, // Edama
  "ejari": { kind: "figure", pct: 74.1, low: 66.7, high: 76.7, n: 30 }, // Ejari
  "entropy": { kind: "figure", pct: 86.2, low: 83.3, high: 86.7, n: 30 }, // Entropy
  "erad": { kind: "figure", pct: 25, low: 25, high: 25, n: 8 }, // Erad
  "ertikaz-solutions": { kind: "figure", pct: 59.1, low: 59.1, high: 59.1, n: 22 }, // Ertikaz Solutions
  "fahes": { kind: "figure", pct: 71.4, low: 62.5, high: 75, n: 8 }, // Fahes
  "falconviz": { kind: "figure", pct: 71.4, low: 62.5, high: 75, n: 8 }, // FalconViz
  "firnas": { kind: "figure", pct: 16.7, low: 16.7, high: 16.7, n: 6 }, // Firnas
  "foodics": { kind: "figure", pct: 37.5, low: 37.5, high: 37.5, n: 8 }, // Foodics
  "gathern": { kind: "figure", pct: 50, low: 50, high: 50, n: 8 }, // Gathern
  "gbt": { kind: "too-few-samples", n: 2 }, // GBT (GulfBoost)
  "glamera": { kind: "figure", pct: 3.6, low: 3.6, high: 3.6, n: 28 }, // Glamera
  "governata": { kind: "figure", pct: 42.9, low: 37.5, high: 50, n: 8 }, // Governata
  "hala": { kind: "figure", pct: 50, low: 33.3, high: 66.7, n: 6 }, // HALA
  "halo-media": { kind: "figure", pct: 0, low: 0, high: 0, n: 8 }, // Halo
  "hazen": { kind: "figure", pct: 37.5, low: 37.5, high: 37.5, n: 8 }, // Hazen.ai
  "hudhud-ai": { kind: "figure", pct: 50, low: 50, high: 50, n: 4 }, // Hudhud AI
  "humain": { kind: "figure", pct: 25, low: 25, high: 25, n: 8 }, // Humain
  "intella-ai": { kind: "figure", pct: 12.5, low: 12.5, high: 12.5, n: 8 }, // Intella
  "intelmatix": { kind: "figure", pct: 50, low: 50, high: 50, n: 8 }, // Intelmatix
  "isnaad": { kind: "figure", pct: 26.7, low: 26.7, high: 26.7, n: 30 }, // ISNAAD
  "jahez": { kind: "figure", pct: 35.3, low: 31.6, high: 42.1, n: 19 }, // Jahez
  "jaree": { kind: "too-few-samples", n: 1 }, // Jaree
  "jdar": { kind: "too-few-samples", n: 2 }, // Jdar
  "jisr": { kind: "figure", pct: 42.9, low: 42.9, high: 42.9, n: 7 }, // Jisr
  "juthor": { kind: "too-few-samples", n: 2 }, // Juthor
  "kliq": { kind: "figure", pct: 37.5, low: 37.5, high: 37.5, n: 8 }, // KLIQ
  "labayh": { kind: "figure", pct: 66.7, low: 60, high: 70, n: 10 }, // Labayh
  "lean-technologies": { kind: "figure", pct: 24.1, low: 23.3, high: 26.7, n: 30 }, // Lean Technologies
  "leejak": { kind: "figure", pct: 20, low: 16.7, high: 33.3, n: 30 }, // Leejak
  "lendo": { kind: "figure", pct: 63.3, low: 63.3, high: 63.3, n: 30 }, // Lendo
  "livedin": { kind: "figure", pct: 0, low: 0, high: 0, n: 5 }, // Livedin
  "lucidya": { kind: "figure", pct: 34.5, low: 33.3, high: 36.7, n: 30 }, // Lucidya
  "mawj-ai": { kind: "figure", pct: 75, low: 75, high: 75, n: 8 }, // Mawj.ai
  "merit-incentives": { kind: "figure", pct: 0, low: 0, high: 0, n: 10 }, // Merit Incentives
  "mismar": { kind: "figure", pct: 76.7, low: 76.7, high: 76.7, n: 30 }, // MisMar
  "mnzl": { kind: "figure", pct: 8.3, low: 8.3, high: 8.3, n: 24 }, // Mnzil
  "motery": { kind: "figure", pct: 25, low: 25, high: 25, n: 8 }, // Motory
  "mozn": { kind: "figure", pct: 37.5, low: 37.5, high: 37.5, n: 8 }, // Mozn
  "mrsool": { kind: "figure", pct: 37.5, low: 37.5, high: 37.5, n: 8 }, // Mrsool
  "nabt": { kind: "figure", pct: 50, low: 42.9, high: 57.1, n: 28 }, // Nabt
  "nana": { kind: "figure", pct: 0, low: 0, high: 11.1, n: 9 }, // NANA
  "nayla": { kind: "too-few-samples", n: 1 }, // NAYLA
  "neo-space": { kind: "figure", pct: 71.4, low: 62.5, high: 75, n: 8 }, // Neo Space Group
  "newera-ai": { kind: "figure", pct: 66.7, low: 60, high: 70, n: 10 }, // Newera.ai
  "ninja": { kind: "figure", pct: 66.7, low: 66.7, high: 66.7, n: 3 }, // Ninja
  "nitx": { kind: "figure", pct: 100, low: 87.5, high: 100, n: 8 }, // Nitx
  "noon-academy": { kind: "figure", pct: 37.5, low: 37.5, high: 37.5, n: 8 }, // Noon Academy
  "nqoodlet": { kind: "figure", pct: 25, low: 25, high: 25, n: 8 }, // Nqoodlet
  "nua-security": { kind: "figure", pct: 25, low: 25, high: 25, n: 8 }, // Nua Security
  "nugttah": { kind: "figure", pct: 64.3, low: 64.3, high: 64.3, n: 28 }, // Nugttah
  "nuzul": { kind: "figure", pct: 47.4, low: 47.4, high: 47.4, n: 19 }, // Nuzul
  "omniful": { kind: "figure", pct: 33.3, low: 33.3, high: 33.3, n: 6 }, // Omniful
  "oqood": { kind: "figure", pct: 0, low: 0, high: 33.3, n: 3 }, // Oqood
  "oto": { kind: "figure", pct: 17.4, low: 17.4, high: 17.4, n: 23 }, // OTO
  "oumla": { kind: "figure", pct: 75, low: 75, high: 75, n: 8 }, // Oumla
  "paytabs": { kind: "figure", pct: 23.3, low: 23.3, high: 23.3, n: 30 }, // PayTabs Global
  "penny": { kind: "figure", pct: 62.5, low: 62.5, high: 62.5, n: 8 }, // Penny
  "petroapp": { kind: "figure", pct: 50, low: 50, high: 50, n: 8 }, // PetroApp
  "picship": { kind: "figure", pct: 19.2, low: 16.7, high: 30, n: 30 }, // Picship
  "proven-robotics": { kind: "figure", pct: 66.7, low: 66.7, high: 66.7, n: 3 }, // PROVEN Robotics
  "qawafel": { kind: "figure", pct: 44, low: 39.3, high: 50, n: 28 }, // Qawafel
  "rasan": { kind: "figure", pct: 0, low: 0, high: 0, n: 3 }, // Rasan
  "rased": { kind: "figure", pct: 0, low: 0, high: 0, n: 3 }, // Rased
  "rasmal": { kind: "figure", pct: 0, low: 0, high: 0, n: 10 }, // RasMal
  "rela": { kind: "figure", pct: 100, low: 100, high: 100, n: 8 }, // Rela
  "rewaa": { kind: "figure", pct: 53.6, low: 51.7, high: 55.2, n: 29 }, // Rewaa
  "rime": { kind: "no-figure" }, // RIME
  "riyadh-air": { kind: "figure", pct: 71.4, low: 62.5, high: 75, n: 8 }, // Riyadh Air
  "riyadh-dynamics": { kind: "figure", pct: 50, low: 33.3, high: 66.7, n: 3 }, // Riyadh Dynamics
  "rize": { kind: "figure", pct: 63.3, low: 63.3, high: 63.3, n: 30 }, // Rize
  "robonito": { kind: "figure", pct: 7.7, low: 7.7, high: 7.7, n: 13 }, // Robonito
  "runelements": { kind: "figure", pct: 33.3, low: 33.3, high: 33.3, n: 12 }, // Elements
  "safqah": { kind: "too-few-samples", n: 1 }, // Safqah Capital
  "sahl-ai": { kind: "figure", pct: 7.7, low: 7.7, high: 7.7, n: 13 }, // Sahl.ai
  "salla": { kind: "figure", pct: 50, low: 48.3, high: 51.7, n: 29 }, // Salla
  "sarj-ai": { kind: "figure", pct: 28.6, low: 25, high: 37.5, n: 8 }, // Sarj AI
  "sary": { kind: "figure", pct: 46.2, low: 42.9, high: 50, n: 28 }, // Sary
  "sawt": { kind: "figure", pct: 53.8, low: 46.7, high: 60, n: 30 }, // Sawt
  "shaffra": { kind: "figure", pct: 23.3, low: 23.3, high: 23.3, n: 30 }, // Shaffra
  "shiftat": { kind: "figure", pct: 57.1, low: 50, high: 62.5, n: 8 }, // Shiftat
  "sifi": { kind: "figure", pct: 50, low: 50, high: 50, n: 8 }, // SiFi
  "sighti": { kind: "figure", pct: 18.2, low: 18.2, high: 18.2, n: 11 }, // Sighti.ai
  "signit": { kind: "figure", pct: 12.5, low: 12.5, high: 12.5, n: 8 }, // Signit
  "sindbad-tech": { kind: "figure", pct: 100, low: 66.7, high: 100, n: 6 }, // Sindbad.Tech
  "sirdab": { kind: "figure", pct: 87.5, low: 87.5, high: 87.5, n: 8 }, // Sirdab
  "solidrange": { kind: "figure", pct: 85.7, low: 75, high: 87.5, n: 8 }, // Solidrange
  "soum": { kind: "figure", pct: 12.5, low: 12.5, high: 12.5, n: 8 }, // Soum
  "spoilz": { kind: "figure", pct: 66.7, low: 66.7, high: 66.7, n: 3 }, // SPOILZ
  "stamp": { kind: "figure", pct: 57.1, low: 50, high: 62.5, n: 8 }, // STAMP
  "stc-pay": { kind: "figure", pct: 66.7, low: 60, high: 70, n: 10 }, // STC Bank
  "stc-solutions": { kind: "figure", pct: 9.1, low: 9.1, high: 9.1, n: 22 }, // STC Solutions
  "stitch-sa": { kind: "figure", pct: 10, low: 10, high: 10, n: 30 }, // Stitch
  "string-tech": { kind: "no-figure" }, // String
  "suplift": { kind: "figure", pct: 39.1, low: 33.3, high: 48.1, n: 27 }, // Suplift
  "supplai": { kind: "figure", pct: 0, low: 0, high: 0, n: 3 }, // Supplai
  "sweater": { kind: "figure", pct: 72.4, low: 70, high: 73.3, n: 30 }, // Sweater
  "syarah": { kind: "figure", pct: 32.1, low: 30, high: 36.7, n: 30 }, // Syarah
  "tabsense": { kind: "figure", pct: 25, low: 22.2, high: 33.3, n: 9 }, // TABsense
  "talmal": { kind: "figure", pct: 80, low: 66.7, high: 83.3, n: 6 }, // TalMal
  "tamam": { kind: "figure", pct: 25, low: 25, high: 25, n: 8 }, // Tamam
  "tamara": { kind: "figure", pct: 28.6, low: 25, high: 37.5, n: 8 }, // Tamara
  "telfaz11": { kind: "figure", pct: 50, low: 50, high: 50, n: 10 }, // Telfaz11
  "telgani": { kind: "figure", pct: 51.8, low: 46.7, high: 56.7, n: 30 }, // Telgani
  "thmanyah": { kind: "figure", pct: 71.4, low: 62.5, high: 75, n: 8 }, // Thmanyah
  "torod": { kind: "figure", pct: 77.8, low: 70, high: 80, n: 10 }, // Torod
  "trubuild": { kind: "too-few-samples", n: 1 }, // TruBuild
  "tweeq": { kind: "figure", pct: 42.9, low: 37.5, high: 50, n: 8 }, // Tweeq
  "umx-studio": { kind: "figure", pct: 12.5, low: 12.5, high: 12.5, n: 8 }, // UMX Studio
  "unifonic": { kind: "figure", pct: 16.7, low: 16.7, high: 16.7, n: 30 }, // Unifonic
  "velents": { kind: "figure", pct: 37.5, low: 37.5, high: 37.5, n: 8 }, // Velents.ai
  "vuz": { kind: "figure", pct: 0, low: 0, high: 0, n: 8 }, // Vuz
  "wakecap": { kind: "figure", pct: 27.6, low: 26.7, high: 30, n: 30 }, // WakeCap
  "whitehelmet": { kind: "figure", pct: 46.2, low: 41.4, high: 51.7, n: 29 }, // WhiteHelmet
  "whj": { kind: "figure", pct: 20, low: 20, high: 20, n: 5 }, // WHJ
  "wittify": { kind: "too-few-samples", n: 1 }, // Wittify.ai
  "yamm": { kind: "figure", pct: 47.4, low: 42.9, high: 52.4, n: 21 }, // Yamm
  "zid": { kind: "figure", pct: 75, low: 75, high: 75, n: 4 }, // Zid
}

export function getSaudization(slug: string): Saudization | undefined {
  return saudization[slug]
}

/** "63.3%" — one decimal, trailing .0 dropped, to match how the figures are published. */
export function formatPct(value: number): string {
  const fixed = value.toFixed(1)
  return `${fixed.endsWith(".0") ? fixed.slice(0, -2) : fixed}%`
}
