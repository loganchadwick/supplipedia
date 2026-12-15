import type { Supplement } from "@/lib/types";

const ods = (slug: string, name: string, supports: string) => ({
  label: `NIH Office of Dietary Supplements — ${name}`,
  url: `https://ods.od.nih.gov/factsheets/${slug}-HealthProfessional/`,
  supports,
});

const nccih = (slug: string, name: string, supports: string) => ({
  label: `NCCIH — ${name}`,
  url: `https://www.nccih.nih.gov/health/${slug}`,
  supports,
});

const pubmed = (id: string, label: string, supports: string) => ({
  label,
  url: `https://pubmed.ncbi.nlm.nih.gov/${id}/`,
  supports,
});

export const SUPPLEMENTS: Supplement[] = [
  /* ---------------------------------------------------------------- */
  /* Vitamins                                                           */
  /* ---------------------------------------------------------------- */
  {
    slug: "vitamin-d3",
    name: "Vitamin D3",
    aka: ["Cholecalciferol", "Vitamin D"],
    category: "vitamin",
    summary:
      "The one supplement most people in northern latitudes genuinely run low on.",
    verdict:
      "Worth taking if you get little sun, have dark skin, are over 65, or have a measured level below 20 ng/mL. Test first if you can — guessing is how people end up at 10,000 IU for years.",
    evidence: "strong",
    evidenceNote:
      "Deficiency correction is well established for bone health. The large trials of supplementation in people who were already replete — VITAL and D-Health, together over 45,000 participants — found no reduction in cancer or cardiovascular events. That is the honest picture: it fixes a deficiency reliably and does very little for people who are not deficient.",
    dose: { low: 1000, high: 4000, unit: "IU", typical: 2000, note: "4,000 IU is the no-monitoring ceiling" },
    timing: "with-meal",
    timingNote:
      "Fat-soluble — take with the largest meal of the day. Absorption roughly doubles with a fat-containing meal compared with fasted.",
    food: "required",
    fatSoluble: true,
    forms: [
      { name: "D3 (cholecalciferol)", note: "Raises blood levels more effectively than D2.", rating: "best" },
      { name: "D2 (ergocalciferol)", note: "Plant-derived, less potent per IU, shorter-lived in blood.", rating: "fine" },
    ],
    contributes: { "vitamin-d": 1 },
    flags: ["fat-soluble"],
    citations: [
      ods("VitaminD", "Vitamin D", "Upper limit, deficiency thresholds, forms"),
      pubmed("30415629", "VITAL trial (NEJM 2019) — Vitamin D and Omega-3", "No reduction in cancer or CVD in replete adults"),
      pubmed("23320612", "Effect of a meal on vitamin D absorption", "Absorption increases with fat-containing meal"),
    ],
    buyKeys: ["iherb", "brand-direct"],
    longform: [
      "Vitamin D is the most-recommended supplement in the English-speaking world and also the most over-interpreted. The case for it rests on one solid fact: a meaningful share of people living above about 40 degrees latitude have blood levels low enough to affect bone metabolism, and oral D3 reliably fixes that.",
      "What it does not do, on current evidence, is extend life or prevent cancer in people whose levels are already adequate. The VITAL trial randomised nearly 26,000 adults to 2,000 IU daily for over five years and found no effect on the primary cancer or cardiovascular endpoints. D-Health, in Australia, found the same with monthly high-dose supplementation. Taking more of it does not buy anything beyond repletion.",
      "The practical upshot: get a 25(OH)D test if you can. Below 20 ng/mL, supplement. Between 20 and 30, a modest dose through winter is reasonable. Above 30, you are not deficient and more will not help.",
    ],
  },
  {
    slug: "vitamin-k2",
    name: "Vitamin K2 (MK-7)",
    aka: ["Menaquinone-7", "MK-7"],
    category: "vitamin",
    summary:
      "Directs calcium into bone rather than arteries — the usual partner to vitamin D.",
    verdict:
      "Reasonable alongside vitamin D and calcium, especially past middle age. The bone-fracture evidence is better than the artery evidence. Absolutely not if you take warfarin.",
    evidence: "moderate",
    evidenceNote:
      "K2 activates osteocalcin and matrix Gla protein, the proteins that put calcium into bone and keep it out of vessel walls. Japanese trials of high-dose MK-4 showed fracture reduction; Western MK-7 trials are smaller and more mixed. The mechanism is sound and the safety margin is wide, but this is not vitamin-D-grade evidence.",
    dose: { low: 90, high: 200, unit: "mcg", typical: 100 },
    timing: "with-meal",
    timingNote: "Fat-soluble — take with vitamin D and a meal containing fat.",
    food: "required",
    fatSoluble: true,
    forms: [
      { name: "MK-7", note: "Half-life of ~3 days, so once-daily dosing works. The usual choice.", rating: "best" },
      { name: "MK-4", note: "Cleared within hours; the Japanese fracture trials used 45 mg three times daily.", rating: "fine" },
      { name: "K1 (phylloquinone)", note: "Fine for clotting, but goes to the liver rather than bone.", rating: "poor" },
    ],
    contributes: { "vitamin-k": 1 },
    flags: ["fat-soluble", "vitamin-k"],
    citations: [
      ods("VitaminK", "Vitamin K", "Forms, requirement, warfarin interaction"),
      pubmed("23525894", "Three-year MK-7 supplementation and bone health", "Reduced bone loss in postmenopausal women"),
    ],
    buyKeys: ["iherb", "brand-direct"],
  },
  {
    slug: "vitamin-b12",
    name: "Vitamin B12",
    aka: ["Cobalamin", "Methylcobalamin"],
    category: "vitamin",
    summary:
      "Essential, and genuinely deficient in vegans, over-60s, and anyone on long-term metformin or acid blockers.",
    verdict:
      "Take it if you are in one of those groups. If you eat meat, are under 50, and take no acid-suppressing drugs, you almost certainly do not need it.",
    evidence: "strong",
    evidenceNote:
      "Deficiency causes macrocytic anaemia and, more seriously, irreversible nerve damage if allowed to run. Oral supplementation at 500–1,000 mcg works even without intrinsic factor, because about 1% is absorbed by passive diffusion — which is why injections are rarely necessary anymore.",
    dose: { low: 250, high: 1000, unit: "mcg", typical: 500 },
    timing: "morning",
    timingNote: "Anytime, but mildly stimulating for some people — take it in the morning.",
    food: "either",
    forms: [
      { name: "Methylcobalamin", note: "Active form, well retained.", rating: "best" },
      { name: "Cyanocobalamin", note: "Cheap, stable, converts fine in almost everyone. The form used in most trials.", rating: "good" },
      { name: "Adenosylcobalamin", note: "The mitochondrial form; usually sold blended with methyl.", rating: "good" },
    ],
    contributes: { "vitamin-b12": 1 },
    flags: ["b-vitamin"],
    citations: [
      ods("VitaminB12", "Vitamin B12", "Absorption, deficiency groups, oral dosing"),
      pubmed("20236541", "Metformin and vitamin B12 deficiency", "Long-term metformin lowers B12"),
    ],
    buyKeys: ["iherb", "brand-direct"],
  },
  {
    slug: "folate",
    name: "Folate",
    aka: ["Folic acid", "Methylfolate", "5-MTHF", "Vitamin B9"],
    category: "vitamin",
    summary:
      "Non-negotiable before and during pregnancy; largely unnecessary otherwise in a fortified country.",
    verdict:
      "400 mcg daily for anyone who could become pregnant — this is one of the clearest wins in all of nutrition. For everyone else, flour fortification has already handled it.",
    evidence: "strong",
    evidenceNote:
      "Periconceptional folic acid cuts neural tube defects by roughly 70%, established by the MRC Vitamin Study in 1991 and the reason for mandatory fortification in over 80 countries. Outside pregnancy, supplementation has not shown benefit, and high intakes can mask B12 deficiency.",
    dose: { low: 400, high: 800, unit: "mcg", typical: 400 },
    timing: "anytime",
    timingNote: "No timing constraint.",
    food: "either",
    forms: [
      { name: "Folic acid", note: "The form used in every major trial and in fortification. Stable and effective.", rating: "best" },
      { name: "L-5-MTHF (methylfolate)", note: "Bypasses the MTHFR enzyme step. Marketed heavily on that basis; outcome data is thin.", rating: "good" },
    ],
    contributes: { folate: 1 },
    flags: ["b-vitamin"],
    citations: [
      ods("Folate", "Folate", "RDA, UL, B12 masking"),
      pubmed("1677062", "MRC Vitamin Study (Lancet 1991)", "72% reduction in neural tube defect recurrence"),
    ],
    buyKeys: ["iherb"],
  },
  {
    slug: "vitamin-c",
    name: "Vitamin C",
    aka: ["Ascorbic acid"],
    category: "vitamin",
    summary:
      "Will not stop you catching a cold. Shortens one slightly if you were already taking it.",
    verdict:
      "Cheap and harmless at 200–500 mg. Do not expect much. The megadose culture around it is built on Linus Pauling's advocacy, not on trial data.",
    evidence: "moderate",
    evidenceNote:
      "The Cochrane review of 29 trials and 11,000 people found regular supplementation did not reduce cold incidence in the general population, but did shorten duration by about 8% in adults. Starting it after symptoms begin does nothing. Absorption saturates around 200 mg per dose; beyond that most of it is excreted.",
    dose: { low: 200, high: 1000, unit: "mg", typical: 500, note: "Split doses above 500 mg — absorption saturates" },
    timing: "anytime",
    timingNote:
      "Take with iron if you are treating iron deficiency — it markedly increases non-heme iron absorption.",
    food: "either",
    contributes: { "vitamin-c": 1 },
    flags: ["iron-enhancer"],
    citations: [
      ods("VitaminC", "Vitamin C", "Saturation kinetics, UL"),
      pubmed("23440782", "Cochrane — Vitamin C for preventing and treating the common cold", "No effect on incidence; ~8% shorter duration"),
    ],
    buyKeys: ["iherb", "amazon"],
  },
  {
    slug: "vitamin-e",
    name: "Vitamin E",
    aka: ["Alpha-tocopherol"],
    category: "vitamin",
    summary: "An antioxidant that trials have repeatedly failed to vindicate.",
    verdict:
      "Skip it. High-dose vitamin E raised all-cause mortality in meta-analysis and prostate cancer risk in the SELECT trial. There is no deficiency to correct in a normal diet.",
    evidence: "weak",
    evidenceNote:
      "The SELECT trial randomised 35,000 men to 400 IU daily and found a 17% increase in prostate cancer. A dose-response meta-analysis found increased all-cause mortality above 400 IU/day. Isolated alpha-tocopherol also displaces the other seven tocopherols and tocotrienols found in food.",
    dose: { low: 15, high: 268, unit: "mg", typical: 15, note: "268 mg ≈ 400 IU natural — the dose associated with harm" },
    timing: "with-meal",
    timingNote: "Fat-soluble.",
    food: "required",
    fatSoluble: true,
    contributes: { "vitamin-e": 1 },
    flags: ["fat-soluble", "antiplatelet"],
    citations: [
      ods("VitaminE", "Vitamin E", "UL, bleeding risk"),
      pubmed("22048730", "SELECT trial (JAMA 2011)", "17% increase in prostate cancer at 400 IU/day"),
      pubmed("15537682", "Meta-analysis: high-dosage vitamin E and all-cause mortality", "Increased mortality above 400 IU/day"),
    ],
    buyKeys: [],
  },
  {
    slug: "vitamin-a",
    name: "Vitamin A (retinol)",
    aka: ["Retinyl palmitate", "Preformed vitamin A"],
    category: "vitamin",
    summary:
      "Easy to overdose, especially if you stack a multivitamin with cod liver oil.",
    verdict:
      "Do not supplement preformed vitamin A unless a clinician told you to. The UL is 3,000 mcg and ordinary products get you there fast. Dangerous in pregnancy.",
    evidence: "limited",
    evidenceNote:
      "Deficiency is a major cause of childhood blindness in low-income countries, where supplementation saves lives. In well-fed populations the risk runs the other way: chronic intake above the UL causes liver damage and bone loss, and high intake in early pregnancy is teratogenic.",
    dose: { low: 0, high: 3000, unit: "mcg RAE", typical: 900 },
    timing: "with-meal",
    timingNote: "Fat-soluble. Accumulates in the liver — daily excess adds up over months.",
    food: "required",
    fatSoluble: true,
    contributes: { "vitamin-a-retinol": 1 },
    flags: ["fat-soluble", "pregnancy-caution"],
    citations: [
      ods("VitaminA", "Vitamin A", "UL, teratogenicity, retinol vs carotenoids"),
    ],
    buyKeys: [],
  },
  {
    slug: "vitamin-b6",
    name: "Vitamin B6",
    aka: ["Pyridoxine", "P5P"],
    category: "vitamin",
    summary:
      "The B vitamin that can actually hurt you — chronic high doses cause nerve damage.",
    verdict:
      "Only worth taking for a specific reason. If a product in your stack has 50 mg or more, check whether anything else does too; the cases of neuropathy come from stacking, not from single products.",
    evidence: "moderate",
    evidenceNote:
      "Effective for nausea in pregnancy at 10–25 mg and for some cases of premenstrual symptoms. Above that the picture turns: sensory peripheral neuropathy is documented with long-term use, sometimes at doses under the 100 mg UL, and recovery can be incomplete.",
    dose: { low: 1.3, high: 50, unit: "mg", typical: 10 },
    timing: "anytime",
    timingNote:
      "Avoid taking near levodopa if you take it without carbidopa — B6 accelerates its peripheral breakdown.",
    food: "either",
    forms: [
      { name: "Pyridoxine HCl", note: "Standard, cheap, used in the trials.", rating: "good" },
      { name: "P5P (pyridoxal-5-phosphate)", note: "The active form. Some evidence it is less implicated in neuropathy, but not conclusive.", rating: "good" },
    ],
    contributes: { "vitamin-b6": 1 },
    flags: ["b-vitamin"],
    citations: [
      ods("VitaminB6", "Vitamin B6", "UL, neuropathy, levodopa interaction"),
      pubmed("6308447", "Sensory neuropathy from pyridoxine abuse (NEJM 1983)", "Neuropathy at chronic high doses"),
    ],
    buyKeys: [],
  },
  {
    slug: "multivitamin",
    name: "Multivitamin",
    aka: ["Multi", "One-a-day"],
    category: "vitamin",
    summary:
      "Nutritional insurance that mostly insures against a risk you do not have.",
    verdict:
      "Harmless, cheap, and has never shown a mortality or disease benefit in a large trial. Its main practical effect on a stack is hidden duplication — it is the single most common reason people exceed an upper limit without realising.",
    evidence: "weak",
    evidenceNote:
      "The Physicians' Health Study II found a small reduction in total cancer incidence over 11 years and nothing else. COSMOS suggested a modest cognitive effect. Against that, multivitamins have repeatedly failed to move cardiovascular or mortality endpoints. The nutrients listed here are a typical one-a-day profile — check your own label, as products vary enormously.",
    dose: { low: 1, high: 1, unit: "serving", typical: 1 },
    timing: "with-meal",
    timingNote:
      "With food, for the fat-soluble vitamins and to limit nausea from the minerals. If it contains iron, keep it away from coffee and calcium.",
    food: "required",
    fixedContribution: {
      "vitamin-a-retinol": 450,
      "vitamin-d": 1000,
      "vitamin-e": 20,
      "vitamin-k": 25,
      "vitamin-c": 90,
      thiamin: 1.5,
      riboflavin: 1.7,
      niacin: 20,
      "vitamin-b6": 6,
      folate: 400,
      "vitamin-b12": 25,
      biotin: 30,
      "pantothenic-acid": 10,
      calcium: 200,
      iron: 18,
      magnesium: 100,
      zinc: 15,
      copper: 1,
      manganese: 2,
      selenium: 55,
      iodine: 150,
      chromium: 120,
    },
    flags: ["multi", "contains-iron", "contains-calcium", "fat-soluble"],
    citations: [
      pubmed("23117775", "Physicians' Health Study II (JAMA 2012)", "8% reduction in total cancer; no CVD benefit"),
      nccih("multivitamin-mineral-supplements", "Multivitamin/Mineral Supplements", "Overview of evidence"),
    ],
    buyKeys: ["iherb", "amazon"],
  },

  /* ---------------------------------------------------------------- */
  /* Minerals                                                           */
  /* ---------------------------------------------------------------- */
  {
    slug: "magnesium-glycinate",
    name: "Magnesium Glycinate",
    aka: ["Magnesium bisglycinate"],
    category: "mineral",
    summary:
      "The form to pick if you want magnesium without spending the evening in the bathroom.",
    verdict:
      "A sound default. Most people eat below the RDA, the deficiency is real if unglamorous, and glycinate is absorbed well without the laxative effect. Modest but genuine effects on sleep quality and muscle cramps.",
    evidence: "moderate",
    evidenceNote:
      "Roughly half of US adults consume less magnesium than the estimated requirement. Supplementation lowers blood pressure by a few mmHg in hypertensive people, modestly improves sleep latency in older adults, and helps nocturnal cramps in some. The glycinate form matters mainly for tolerability — organic salts are better absorbed than oxide.",
    dose: { low: 100, high: 400, unit: "mg", typical: 200, note: "Elemental magnesium, not the weight of the compound" },
    timing: "evening",
    timingNote:
      "Evening suits most people — it is mildly relaxing and does not need to be with food. Keep it 2 hours clear of thyroid medication and 4 hours from tetracycline or quinolone antibiotics.",
    food: "either",
    forms: [
      { name: "Glycinate / bisglycinate", note: "Well absorbed, gentle, calming. Best general choice.", rating: "best" },
      { name: "Citrate", note: "Well absorbed, mildly laxative. Fine, and cheaper.", rating: "good" },
      { name: "Malate", note: "Well absorbed; popular for fatigue on thin evidence.", rating: "good" },
      { name: "L-threonate", note: "Crosses into CSF in rodents. Expensive, and human cognitive data is minimal.", rating: "fine" },
      { name: "Oxide", note: "About 4% absorbed. It is an antacid and laxative, not really a magnesium supplement.", rating: "avoid" },
    ],
    contributes: { magnesium: 1 },
    flags: ["mineral", "chelator", "sedative-mild"],
    citations: [
      ods("Magnesium", "Magnesium", "Intake gap, UL, absorption by form"),
      pubmed("27401335", "Magnesium supplementation and blood pressure meta-analysis", "Small reduction in hypertensive adults"),
    ],
    buyKeys: ["iherb", "brand-direct"],
    longform: [
      "Magnesium is the one mineral where the gap between intake and requirement is both large and real. Around half of American adults fall short of the estimated average requirement, and unlike most 'deficiencies' sold by the supplement industry, this one is not an artefact of a fringe testing method.",
      "The catch is that the cheapest and most widely sold form — magnesium oxide — is absorbed at roughly four percent. It functions as a laxative and an antacid. If you have tried magnesium and found it did nothing except send you to the bathroom, you were probably taking oxide.",
      "Glycinate is the sensible default: well absorbed, well tolerated, and the glycine itself is mildly calming. Citrate is the budget option and works nearly as well. Threonate commands a large premium on the strength of rodent brain data, and you should not pay it until there is human evidence.",
    ],
  },
  {
    slug: "zinc",
    name: "Zinc",
    category: "mineral",
    summary:
      "Genuinely shortens colds at lozenge doses. Depletes copper if you take it daily for months.",
    verdict:
      "Useful short-term at the first sign of a cold. Not a good daily supplement above about 25 mg unless paired with copper — chronic zinc is the most common cause of acquired copper deficiency.",
    evidence: "moderate",
    evidenceNote:
      "Zinc lozenges started within 24 hours of symptom onset shorten colds by roughly two days in meta-analysis, at doses of 75 mg or more daily as a lozenge. That is a short-term, high-dose, local-contact use case. Chronic oral zinc above 40 mg interferes with copper absorption and can cause anaemia and myelopathy over months.",
    dose: { low: 8, high: 50, unit: "mg", typical: 15, note: "Elemental zinc. Cold treatment uses 75+ mg as lozenges for under a week" },
    timing: "with-meal",
    timingNote:
      "On an empty stomach it causes nausea in a lot of people. Keep it 2 hours from iron, calcium and high-dose folate, and 4 hours from tetracycline or quinolone antibiotics.",
    food: "better",
    forms: [
      { name: "Picolinate", note: "Well absorbed.", rating: "best" },
      { name: "Acetate / gluconate lozenge", note: "The forms used in the cold trials; release ionic zinc in the throat.", rating: "best" },
      { name: "Citrate", note: "Comparable to gluconate, less metallic.", rating: "good" },
      { name: "Oxide", note: "Poorly absorbed. Common in cheap multivitamins.", rating: "poor" },
    ],
    contributes: { zinc: 1 },
    flags: ["mineral", "copper-antagonist"],
    citations: [
      ods("Zinc", "Zinc", "UL, copper interaction, absorption"),
      pubmed("28515951", "Zinc lozenges and the duration of the common cold — meta-analysis", "~2 day reduction when started early"),
    ],
    buyKeys: ["iherb", "amazon"],
  },
  {
    slug: "iron",
    name: "Iron",
    aka: ["Ferrous sulfate", "Ferrous bisglycinate"],
    category: "mineral",
    summary:
      "Only take it if a blood test said to. Otherwise it is the supplement most likely to do you harm.",
    verdict:
      "Essential treatment for diagnosed iron deficiency, and a bad idea without one. Excess iron accumulates, there is no excretion route, and overdose is the leading cause of poisoning deaths in young children.",
    evidence: "strong",
    evidenceNote:
      "For diagnosed deficiency, oral iron works and the evidence is unambiguous. The important recent finding is that alternate-day dosing produces better total absorption than daily dosing, because a dose raises hepcidin for about 24 hours and blocks the next one. 60 mg every other day beats 60 mg daily.",
    dose: { low: 18, high: 65, unit: "mg", typical: 18, note: "Elemental iron. Alternate-day dosing absorbs better than daily" },
    timing: "empty-stomach",
    timingNote:
      "Best absorbed fasted with vitamin C. Coffee, tea, calcium, zinc and whole grains all inhibit it — keep them 2 hours away. 4 hours from levothyroxine.",
    food: "empty",
    forms: [
      { name: "Bisglycinate", note: "Much gentler on the gut, well absorbed. Worth the premium.", rating: "best" },
      { name: "Ferrous sulfate", note: "Cheap, effective, and constipating. The trial standard.", rating: "good" },
      { name: "Ferrous gluconate", note: "Lower elemental iron per tablet, somewhat gentler.", rating: "good" },
      { name: "Carbonyl iron", note: "Slower absorption, lower overdose risk.", rating: "fine" },
    ],
    contributes: { iron: 1 },
    flags: ["mineral", "contains-iron", "needs-testing"],
    citations: [
      ods("Iron", "Iron", "UL, absorption inhibitors, deficiency"),
      pubmed("28642207", "Hepcidin and alternate-day iron dosing (Blood 2015 / Lancet Haematol 2017)", "Alternate-day dosing improves fractional absorption"),
    ],
    buyKeys: ["iherb"],
  },
  {
    slug: "calcium",
    name: "Calcium",
    category: "mineral",
    summary:
      "Better from food. Supplemental calcium blocks other minerals and may not help your arteries.",
    verdict:
      "Only supplement what your diet is short of, and keep each dose under 500 mg. If you eat dairy, you probably do not need it at all. It is the most disruptive single item in a stack for absorption.",
    evidence: "moderate",
    evidenceNote:
      "Calcium with vitamin D reduces fracture risk modestly in institutionalised older adults; in community-dwelling adults the effect is small or absent. Several meta-analyses have found a signal for increased cardiovascular events with supplemental — not dietary — calcium, which remains contested but is reason enough to prefer food.",
    dose: { low: 200, high: 1000, unit: "mg", typical: 500, note: "Absorption drops sharply above 500 mg per dose" },
    timing: "split",
    timingNote:
      "Split into doses of 500 mg or less. Keep 2 hours clear of iron and zinc, and 4 hours from levothyroxine and quinolone antibiotics. Carbonate needs stomach acid, so take it with food; citrate does not.",
    food: "better",
    forms: [
      { name: "Citrate", note: "Absorbed without stomach acid — the right choice on a PPI or omeprazole.", rating: "best" },
      { name: "Carbonate", note: "40% elemental calcium, cheapest, needs food and acid.", rating: "good" },
      { name: "Coral / oyster shell", note: "Carbonate with a marketing story, and a heavy-metal testing question.", rating: "poor" },
    ],
    contributes: { calcium: 1 },
    flags: ["mineral", "contains-calcium", "chelator"],
    citations: [
      ods("Calcium", "Calcium", "UL, per-dose absorption, drug interactions"),
      pubmed("21505219", "Calcium supplements and cardiovascular risk (BMJ 2011)", "Signal for increased MI risk with supplements"),
    ],
    buyKeys: ["iherb"],
  },
  {
    slug: "selenium",
    name: "Selenium",
    category: "mineral",
    summary:
      "A narrow window between requirement and toxicity, and two Brazil nuts already fill it.",
    verdict:
      "Do not supplement unless you live somewhere with selenium-poor soil. The gap between the 55 mcg requirement and the 400 mcg upper limit is one of the tightest in nutrition, and hair loss from over-supplementation is well documented.",
    evidence: "limited",
    evidenceNote:
      "Correcting deficiency matters for thyroid and immune function. Supplementation in replete people has not delivered: SELECT found no cancer prevention, and some analyses suggest higher selenium status is associated with increased type 2 diabetes risk.",
    dose: { low: 55, high: 200, unit: "mcg", typical: 55 },
    timing: "with-meal",
    timingNote: "No particular constraint.",
    food: "better",
    contributes: { selenium: 1 },
    flags: ["mineral"],
    citations: [ods("Selenium", "Selenium", "RDA, UL, selenosis")],
    buyKeys: [],
  },
  {
    slug: "iodine",
    name: "Iodine",
    aka: ["Kelp", "Potassium iodide"],
    category: "mineral",
    summary:
      "Both too little and too much cause thyroid disease. Kelp supplements routinely deliver too much.",
    verdict:
      "Iodised salt handles this for most people. Kelp and bladderwrack products can contain many times the upper limit per serving and are a recognised cause of thyroid dysfunction.",
    evidence: "strong",
    evidenceNote:
      "Iodine deficiency remains the leading preventable cause of intellectual disability worldwide, and requirements rise in pregnancy. But the dose-response is U-shaped: excess iodine triggers both hyperthyroidism and hypothyroidism, particularly in people with existing autoimmune thyroid disease.",
    dose: { low: 150, high: 300, unit: "mcg", typical: 150 },
    timing: "anytime",
    timingNote: "No constraint.",
    food: "either",
    contributes: { iodine: 1 },
    flags: ["mineral", "thyroid-active"],
    citations: [ods("Iodine", "Iodine", "UL, U-shaped risk, pregnancy requirement")],
    buyKeys: [],
  },
  {
    slug: "copper",
    name: "Copper",
    category: "mineral",
    summary: "Mostly relevant as the thing chronic zinc supplementation depletes.",
    verdict:
      "Not worth taking on its own. Worth adding at 1–2 mg if you take more than 40 mg of zinc daily for an extended period.",
    evidence: "limited",
    evidenceNote:
      "Primary copper deficiency is rare from diet alone. Secondary deficiency from zinc over-supplementation is not rare, and presents as anaemia unresponsive to iron, neutropenia, or a spinal cord syndrome that can be permanent.",
    dose: { low: 0.9, high: 2, unit: "mg", typical: 1 },
    timing: "with-meal",
    timingNote: "Separate from zinc by a couple of hours if you take both.",
    food: "better",
    contributes: { copper: 1 },
    flags: ["mineral"],
    citations: [ods("Copper", "Copper", "RDA, UL, zinc-induced deficiency")],
    buyKeys: ["iherb"],
  },
  {
    slug: "potassium",
    name: "Potassium",
    category: "mineral",
    summary:
      "Capped at 99 mg per tablet in the US for a reason — it can stop a heart.",
    verdict:
      "Get it from food. Supplemental potassium is dangerous for anyone on ACE inhibitors, ARBs, or potassium-sparing diuretics, or with any degree of kidney impairment.",
    evidence: "moderate",
    evidenceNote:
      "Higher dietary potassium lowers blood pressure and stroke risk. That finding does not transfer to pills: the US limits over-the-counter tablets to 99 mg because larger doses have caused fatal arrhythmias and gut ulceration.",
    dose: { low: 99, high: 99, unit: "mg", typical: 99 },
    timing: "with-meal",
    timingNote: "With food.",
    food: "required",
    contributes: { potassium: 1 },
    flags: ["mineral", "hyperkalemia-risk"],
    citations: [ods("Potassium", "Potassium", "99 mg OTC cap, drug interactions")],
    buyKeys: [],
  },

  /* ---------------------------------------------------------------- */
  /* Omega-3                                                            */
  /* ---------------------------------------------------------------- */
  {
    slug: "fish-oil",
    name: "Fish Oil (EPA/DHA)",
    aka: ["Omega-3", "Cod liver oil", "Krill oil"],
    category: "omega",
    summary:
      "Lowers triglycerides reliably. Everything else it was sold for has mostly failed to replicate.",
    verdict:
      "Worth it if your triglycerides are high or you eat no fish. The cardiovascular-prevention story is weaker than the shelf space suggests, and high doses raise atrial fibrillation risk.",
    evidence: "moderate",
    evidenceNote:
      "REDUCE-IT found a 25% reduction in cardiovascular events with 4 g of purified EPA, but the mineral oil placebo has been heavily criticised. STRENGTH, using a different formulation, found nothing. Triglyceride lowering of 20–30% at 2–4 g is consistent and not disputed. Several trials now show a dose-dependent increase in atrial fibrillation.",
    dose: { low: 500, high: 3000, unit: "mg", typical: 1000, note: "Combined EPA + DHA, not total oil weight" },
    timing: "with-meal",
    timingNote:
      "With a meal — improves absorption and largely prevents fishy burps. Freezing the capsules helps too.",
    food: "required",
    fatSoluble: true,
    forms: [
      { name: "Triglyceride (rTG)", note: "Better absorbed than ethyl ester; most quality brands.", rating: "best" },
      { name: "Ethyl ester (EE)", note: "Cheaper, needs dietary fat, slightly lower bioavailability.", rating: "good" },
      { name: "Krill oil", note: "Phospholipid-bound, low EPA/DHA per capsule for the price.", rating: "fine" },
      { name: "Cod liver oil", note: "Contains substantial preformed vitamin A and D — count those toward your limits.", rating: "fine" },
      { name: "Algae oil", note: "Vegan, DHA-dominant, fine.", rating: "good" },
    ],
    contributes: { "epa-dha": 1 },
    flags: ["antiplatelet", "fat-soluble"],
    citations: [
      ods("Omega3FattyAcids", "Omega-3 Fatty Acids", "Dosing, safety, EPA/DHA content"),
      pubmed("30415628", "REDUCE-IT (NEJM 2019)", "25% relative risk reduction with 4 g icosapent ethyl"),
      pubmed("34505892", "Omega-3 and atrial fibrillation — meta-analysis", "Dose-dependent increase in AF risk"),
    ],
    buyKeys: ["iherb", "brand-direct", "amazon"],
    longform: [
      "Fish oil is the clearest case in the supplement aisle of a product whose reputation was set before the trials came in. Through the 1990s and 2000s, observational data linking fish consumption to lower heart disease made omega-3 capsules an obvious buy. The randomised trials have been far less kind.",
      "What survives is the triglyceride effect, which is large, consistent, and dose-dependent: 2–4 g of EPA and DHA daily lowers triglycerides by 20–30%. If that is your problem, fish oil solves it.",
      "What has not survived is the general cardiovascular prevention claim. ASCEND and VITAL both found no benefit at 1 g daily in people without established disease. REDUCE-IT did find a large benefit at 4 g of purified EPA, but its mineral oil placebo appeared to worsen outcomes in the control arm, and STRENGTH — testing a similar hypothesis with a corn oil placebo — found nothing at all.",
      "There is also a real downside at the top of the dose range. Multiple meta-analyses now show a dose-dependent rise in atrial fibrillation. At 1 g the risk is small; at 4 g it is not nothing. This is a supplement where more is not better.",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Performance                                                        */
  /* ---------------------------------------------------------------- */
  {
    slug: "creatine",
    name: "Creatine Monohydrate",
    category: "performance",
    summary:
      "The most thoroughly validated sports supplement there is, and it costs almost nothing.",
    verdict:
      "If you lift, take it. Hundreds of trials, a clear mechanism, a wide safety margin and a price of pennies per day. Monohydrate — do not pay more for anything else.",
    evidence: "strong",
    evidenceNote:
      "Creatine increases phosphocreatine stores, improving repeated high-intensity efforts and, over weeks of training, lean mass and strength. The effect sizes are modest but they replicate across hundreds of studies. Long-term safety data out to five years shows no kidney effects in healthy people — the widespread kidney concern comes from creatine raising serum creatinine, a marker, without impairing function.",
    dose: { low: 3, high: 5, unit: "g", typical: 5, note: "No loading phase needed; 5 g daily saturates in about 4 weeks" },
    timing: "anytime",
    timingNote:
      "Timing does not matter. Consistency does — it works by saturating muscle stores over weeks.",
    food: "either",
    forms: [
      { name: "Monohydrate", note: "The form in essentially every positive trial. Buy this.", rating: "best" },
      { name: "HCl, buffered, nitrate, etc.", note: "More expensive, no demonstrated advantage over monohydrate.", rating: "poor" },
    ],
    flags: ["performance"],
    citations: [
      pubmed("28615996", "ISSN position stand: creatine supplementation", "Efficacy, dosing, safety review"),
      pubmed("31093808", "Creatine and kidney function in healthy adults", "No adverse renal effects in healthy individuals"),
    ],
    buyKeys: ["brand-direct", "iherb", "amazon"],
    longform: [
      "Creatine is the rare supplement where the evidence is so consistent that arguing about it is mostly a sign of unfamiliarity with the literature. Hundreds of randomised trials, a well-characterised mechanism, and a safety record stretching over decades.",
      "It works by increasing the muscle's store of phosphocreatine, the substrate used to regenerate ATP during efforts lasting a few seconds to a couple of minutes. More phosphocreatine means a few more repetitions, and a few more repetitions each session, compounded across months of training, means measurably more strength and lean mass.",
      "Two pieces of folklore are worth killing. The first is loading: taking 20 g daily for a week saturates stores faster, but 5 g daily gets there in about four weeks with less GI upset and no difference in the end state. The second is the kidney scare. Creatine supplementation raises serum creatinine, which is a breakdown product of creatine and a standard marker of kidney function. The marker moves; function does not. Trials measuring glomerular filtration rate directly find nothing.",
    ],
  },
  {
    slug: "caffeine",
    name: "Caffeine",
    category: "performance",
    summary:
      "The most effective legal performance drug, with a tight dose-response and a long tail into your sleep.",
    verdict:
      "Works. The problem is almost never whether it works, it is the half-life: at six hours, an afternoon coffee is still a quarter present at bedtime.",
    evidence: "strong",
    evidenceNote:
      "3–6 mg/kg improves endurance, power output and reaction time, consistently across a very large literature. Above 6 mg/kg the benefit flattens and the side effects do not. The half-life averages about 5–6 hours but varies two- to three-fold by CYP1A2 genotype, which is why some people can drink espresso at 9pm and others cannot.",
    dose: { low: 100, high: 400, unit: "mg", typical: 200, note: "3–6 mg/kg for performance; 400 mg/day is the FDA's general ceiling" },
    timing: "morning",
    timingNote:
      "Stop by early afternoon. A 200 mg dose at 2pm still leaves roughly 50 mg on board at 10pm, which measurably reduces slow-wave sleep.",
    food: "either",
    contributes: { caffeine: 1 },
    flags: ["stimulant", "performance"],
    citations: [
      pubmed("33388079", "ISSN position stand: caffeine and exercise performance", "Dose-response and ergogenic effects"),
      pubmed("24235903", "Caffeine effects on sleep taken 0, 3, or 6 hours before bed", "Significant sleep disruption even 6 hours before bed"),
    ],
    buyKeys: ["amazon"],
  },
  {
    slug: "beta-alanine",
    name: "Beta-Alanine",
    category: "performance",
    summary:
      "Helps on efforts lasting one to four minutes. Makes your skin tingle.",
    verdict:
      "Narrowly useful — rowing, 400–1500 m, high-rep sets, grappling rounds. Useless for a one-rep max or a marathon. The tingling is harmless.",
    evidence: "moderate",
    evidenceNote:
      "Beta-alanine raises muscle carnosine, which buffers the acidity that builds during sustained high-intensity work. Meta-analysis shows a reliable benefit specifically in the 1–4 minute range, with little effect outside it. Requires weeks of loading; the paraesthesia comes from the dose size and is avoided by splitting it or using sustained-release.",
    dose: { low: 3.2, high: 6.4, unit: "g", typical: 4, note: "Split into doses of 1.6 g to limit tingling" },
    timing: "split",
    timingNote: "Timing irrelevant; saturation over 4+ weeks is what matters.",
    food: "either",
    flags: ["performance"],
    citations: [
      pubmed("22270875", "Beta-alanine supplementation and exercise capacity — meta-analysis", "Benefit concentrated in 1–4 minute efforts"),
    ],
    buyKeys: ["brand-direct", "amazon"],
  },
  {
    slug: "citrulline",
    name: "L-Citrulline",
    aka: ["Citrulline malate"],
    category: "performance",
    summary: "Raises nitric oxide more effectively than arginine does.",
    verdict:
      "Modest but real effect on training volume and soreness at 6–8 g. Much of the market sells 1–2 g, which does nothing.",
    evidence: "limited",
    evidenceNote:
      "Citrulline bypasses the first-pass liver metabolism that destroys most oral arginine, so it raises plasma arginine and nitric oxide better than arginine itself. Trials at 6–8 g show small increases in repetitions to failure and reduced next-day soreness. The effect is not large.",
    dose: { low: 6, high: 8, unit: "g", typical: 8, note: "Citrulline malate 2:1 means ~5.3 g of actual citrulline per 8 g" },
    timing: "morning",
    timingNote: "60–90 minutes before training.",
    food: "either",
    flags: ["performance", "vasodilator"],
    citations: [
      pubmed("20386132", "Citrulline malate and resistance exercise performance", "Increased repetitions and reduced soreness"),
    ],
    buyKeys: ["brand-direct"],
  },
  {
    slug: "whey-protein",
    name: "Whey Protein",
    category: "performance",
    summary: "Food in a tub. Convenient, well absorbed, and not magic.",
    verdict:
      "Useful if you struggle to hit a protein target. Not superior to the equivalent protein from food, just easier to carry.",
    evidence: "strong",
    evidenceNote:
      "Total daily protein intake drives muscle protein synthesis; around 1.6 g/kg appears to be where the benefit plateaus in meta-analysis. Whey is rapidly absorbed and high in leucine, which makes it efficient per gram, but studies comparing supplemental whey against equivalent whole-food protein generally find no difference.",
    dose: { low: 20, high: 40, unit: "g", typical: 25 },
    timing: "anytime",
    timingNote:
      "The 'anabolic window' has not held up — total daily intake matters far more than timing around a session.",
    food: "either",
    flags: ["protein"],
    citations: [
      pubmed("28698222", "Protein supplementation and resistance training — meta-analysis", "Benefit plateaus near 1.6 g/kg/day"),
    ],
    buyKeys: ["brand-direct", "amazon"],
  },

  /* ---------------------------------------------------------------- */
  /* Sleep & mood                                                       */
  /* ---------------------------------------------------------------- */
  {
    slug: "melatonin",
    name: "Melatonin",
    category: "sleep",
    summary:
      "A circadian signal, not a sedative. Almost everyone takes far too much, far too late.",
    verdict:
      "Excellent for jet lag and delayed sleep phase. Mediocre as a general sleeping pill. Use 0.5–1 mg several hours before target bedtime, not 10 mg at lights-out.",
    evidence: "moderate",
    evidenceNote:
      "Melatonin shifts the body clock, and the dose-response for phase-shifting is flat above about 0.5 mg — larger doses do not shift the clock further, they just spill over into the next day and cause grogginess. Meta-analysis shows it reduces sleep latency by around 7 minutes and improves total sleep time modestly. For jet lag the effect is considerably larger.",
    dose: { low: 0.3, high: 3, unit: "mg", typical: 0.5, note: "Products sold at 5–10 mg are well above the trial-effective dose" },
    timing: "evening",
    timingNote:
      "For phase-shifting, take it 4–6 hours before your current sleep onset. For jet lag, at target bedtime in the new zone. Taking it at bedtime treats it as a sedative, which it mostly is not.",
    food: "either",
    contributes: { melatonin: 1 },
    flags: ["sedative", "hormone"],
    citations: [
      nccih("melatonin-what-you-need-to-know", "Melatonin: What You Need To Know", "Dosing, jet lag, safety"),
      pubmed("23691095", "Meta-analysis of melatonin for primary sleep disorders", "~7 min reduction in sleep latency"),
    ],
    buyKeys: ["iherb", "amazon"],
    longform: [
      "The single most common mistake with melatonin is treating it like a sleeping pill. It is not a sedative — it is a timing signal. Your pineal gland releases it a couple of hours before you naturally fall asleep, telling the rest of the body that night has started.",
      "That has two practical consequences. First, dose: the phase-shifting response saturates around 0.3–0.5 mg, which is roughly what the body produces. The 5 mg and 10 mg products that dominate shelves do not shift the clock further; they produce blood levels many times physiological and are still elevated the next morning, which is where the grogginess comes from.",
      "Second, timing: if you want to move your sleep earlier, the dose needs to come several hours before your current sleep onset, not at lights-out. Taken at bedtime it is nearly too late to do the thing it is good at.",
      "Where melatonin genuinely shines is jet lag and delayed sleep phase disorder — situations where your clock is in the wrong place and needs moving. For ordinary insomnia in someone whose clock is fine, expect a few minutes off sleep latency and not much more.",
    ],
  },
  {
    slug: "l-theanine",
    name: "L-Theanine",
    category: "sleep",
    summary:
      "Takes the edge off caffeine without taking away the alertness.",
    verdict:
      "One of the few supplement pairings with a plausible mechanism and consistent user experience. Low risk, low cost, modest effect.",
    evidence: "limited",
    evidenceNote:
      "Theanine increases alpha-wave activity and reduces subjective stress and physiological stress markers in small trials. Combined with caffeine it improves attention-switching and reduces the jitteriness and blood-pressure rise caffeine produces alone. The literature is small and mostly short-term.",
    dose: { low: 100, high: 400, unit: "mg", typical: 200, note: "Commonly paired 2:1 with caffeine" },
    timing: "anytime",
    timingNote: "With caffeine for focus, or in the evening for its own mild calming effect.",
    food: "either",
    flags: ["calming"],
    citations: [
      pubmed("18006208", "L-theanine and caffeine effects on cognition and mood", "Improved attention-switching, reduced jitter"),
    ],
    buyKeys: ["iherb", "brand-direct"],
  },
  {
    slug: "ashwagandha",
    name: "Ashwagandha",
    aka: ["Withania somnifera", "KSM-66", "Sensoril"],
    category: "herb",
    summary:
      "The best-evidenced adaptogen, which is a low bar, plus a growing file of liver injury reports.",
    verdict:
      "Modest, replicated effects on stress and sleep. But liver injury case reports have accumulated enough that several countries have issued warnings. Do not take it with other hepatotoxic agents, and stop if you feel unwell.",
    evidence: "moderate",
    evidenceNote:
      "Multiple randomised trials show reductions in perceived stress scores and cortisol, with effect sizes that are real but measured on subjective scales in short trials, many industry-funded. Against that, dozens of cases of hepatotoxicity have been published; Denmark has restricted it and the UK and Nordic authorities have warned. It also raises thyroid hormones, which matters if you take thyroid medication.",
    dose: { low: 300, high: 600, unit: "mg", typical: 300, note: "Standardised root extract" },
    timing: "evening",
    timingNote:
      "Evening suits most people. Take with food to reduce GI upset.",
    food: "better",
    flags: ["sedative-mild", "thyroid-active", "hepatotoxic-risk", "immunomodulator"],
    citations: [
      nccih("ashwagandha", "Ashwagandha", "Evidence summary and liver safety warning"),
      pubmed("31517876", "Liver injury associated with ashwagandha — case series", "Documented hepatotoxicity"),
      pubmed("31728244", "Ashwagandha for stress and anxiety — systematic review", "Reduction in stress scales"),
    ],
    buyKeys: ["brand-direct", "iherb"],
  },
  {
    slug: "5-htp",
    name: "5-HTP",
    aka: ["5-Hydroxytryptophan"],
    category: "amino-acid",
    summary:
      "A direct serotonin precursor, which is exactly why it is risky to combine.",
    verdict:
      "Avoid if you take any antidepressant, triptan, tramadol, or St John's Wort. Serotonin syndrome is a real and occasionally fatal outcome, and the efficacy evidence is thin enough not to be worth the risk.",
    evidence: "weak",
    evidenceNote:
      "The Cochrane review found only two usable trials out of 108 and concluded the evidence was insufficient. Meanwhile the pharmacology is unambiguous: 5-HTP crosses into the brain and is converted to serotonin without any rate-limiting step, so additive effects with serotonergic drugs are predictable rather than theoretical.",
    dose: { low: 50, high: 300, unit: "mg", typical: 100 },
    timing: "evening",
    timingNote: "Usually taken at night. Take with food — nausea is common.",
    food: "better",
    flags: ["serotonergic"],
    citations: [
      pubmed("11869656", "Cochrane — Tryptophan and 5-HTP for depression", "Insufficient evidence of efficacy"),
      nccih("5-htp", "5-HTP", "Safety and interaction profile"),
    ],
    buyKeys: [],
  },
  {
    slug: "st-johns-wort",
    name: "St John's Wort",
    aka: ["Hypericum perforatum"],
    category: "herb",
    summary:
      "Genuinely works for mild depression, and wrecks the metabolism of half the pharmacy.",
    verdict:
      "The most dangerous interaction profile of any common supplement. It induces CYP3A4 and P-glycoprotein, which means it can cause contraceptive failure, transplant rejection, and HIV treatment failure. Do not combine it with prescription drugs without a pharmacist checking.",
    evidence: "moderate",
    evidenceNote:
      "Cochrane found it comparable to SSRIs for mild to moderate depression with fewer side effects — the efficacy is not in doubt. The problem is that it is a potent inducer of CYP3A4, CYP2C9 and P-glycoprotein, lowering blood levels of oral contraceptives, warfarin, ciclosporin, protease inhibitors, statins and many more. Documented consequences include unplanned pregnancies and rejected organ transplants.",
    dose: { low: 300, high: 900, unit: "mg", typical: 300, note: "Standardised to 0.3% hypericin, three times daily in trials" },
    timing: "split",
    timingNote: "Usually three times daily with meals.",
    food: "better",
    flags: ["serotonergic", "cyp3a4-inducer", "photosensitising"],
    citations: [
      pubmed("18843608", "Cochrane — St John's wort for major depression", "Comparable to standard antidepressants in mild-moderate depression"),
      nccih("st-johns-wort", "St. John's Wort", "Drug interaction warnings"),
    ],
    buyKeys: [],
  },
  {
    slug: "valerian",
    name: "Valerian Root",
    category: "herb",
    summary: "Smells awful, works inconsistently, interacts with sedatives.",
    verdict:
      "The evidence is poor and heterogeneous. If it helps you, the dose is modest and the risk is low — but do not stack it with other sedatives.",
    evidence: "weak",
    evidenceNote:
      "Trials are small, use varied preparations and report inconsistent results; meta-analyses find a possible subjective improvement in sleep quality with no objective change on polysomnography. It appears to act on GABA pathways, which is the basis for additive sedation with alcohol, benzodiazepines and Z-drugs.",
    dose: { low: 300, high: 600, unit: "mg", typical: 450 },
    timing: "evening",
    timingNote: "30–120 minutes before bed.",
    food: "either",
    flags: ["sedative"],
    citations: [nccih("valerian", "Valerian", "Evidence and safety")],
    buyKeys: [],
  },

  /* ---------------------------------------------------------------- */
  /* Herbs & metabolic                                                  */
  /* ---------------------------------------------------------------- */
  {
    slug: "curcumin",
    name: "Curcumin",
    aka: ["Turmeric extract"],
    category: "herb",
    summary:
      "Barely absorbed on its own, which is why every product adds something to fix that.",
    verdict:
      "Reasonable evidence for osteoarthritis pain. The absorption problem is real and the enhanced formulations are the only ones worth considering — but piperine also raises the blood levels of your other medications.",
    evidence: "moderate",
    evidenceNote:
      "Plain curcumin has oral bioavailability close to nothing, which is why it has been called a 'pan-assay interference compound' and why much of the in-vitro literature does not translate. Trials using enhanced formulations do show pain reduction in knee osteoarthritis comparable to ibuprofen in some head-to-head studies. Piperine increases curcumin absorption roughly twentyfold, and does the same to many drugs.",
    dose: { low: 500, high: 1500, unit: "mg", typical: 1000, note: "Of a bioavailability-enhanced extract, not raw turmeric powder" },
    timing: "with-meal",
    timingNote: "With a fat-containing meal.",
    food: "required",
    fatSoluble: true,
    forms: [
      { name: "Phytosome (Meriva)", note: "Phospholipid complex, good human data.", rating: "best" },
      { name: "With piperine", note: "Effective and cheap, but piperine raises drug levels too.", rating: "good" },
      { name: "Nanoparticle / micellar", note: "High measured bioavailability.", rating: "good" },
      { name: "Plain turmeric powder", note: "Essentially unabsorbed. A spice, not a supplement.", rating: "avoid" },
    ],
    flags: ["antiplatelet", "cyp-inhibitor"],
    citations: [
      nccih("turmeric", "Turmeric", "Bioavailability and evidence"),
      pubmed("27533649", "Curcumin for knee osteoarthritis — meta-analysis", "Pain reduction comparable to NSAIDs"),
    ],
    buyKeys: ["iherb", "brand-direct"],
  },
  {
    slug: "berberine",
    name: "Berberine",
    category: "herb",
    summary:
      "Lowers blood glucose about as much as a low dose of metformin, with the interaction profile to match.",
    verdict:
      "The 'natural Ozempic' framing is nonsense, but the glucose effect is real. That makes it a drug-like intervention: do not combine it casually with diabetes medication, and know that it inhibits CYP3A4.",
    evidence: "moderate",
    evidenceNote:
      "Meta-analyses of mostly Chinese trials show HbA1c and fasting glucose reductions comparable to metformin monotherapy. Trial quality is variable. Berberine inhibits CYP3A4 and CYP2D6 and is a P-glycoprotein substrate, so it raises levels of a long list of medications. GI side effects are common and it is poorly absorbed.",
    dose: { low: 500, high: 1500, unit: "mg", typical: 1000, note: "Split into 2–3 doses; single large doses cause GI upset" },
    timing: "split",
    timingNote: "With meals, 2–3 times daily, because of the short half-life and GI effects.",
    food: "required",
    flags: ["glucose-lowering", "cyp-inhibitor"],
    citations: [
      pubmed("25498346", "Berberine for type 2 diabetes — meta-analysis", "Comparable glycaemic effect to metformin"),
    ],
    buyKeys: ["iherb"],
  },
  {
    slug: "red-yeast-rice",
    name: "Red Yeast Rice",
    category: "herb",
    summary:
      "Contains lovastatin. It is a statin sold as a supplement, with none of the dose control.",
    verdict:
      "Do not take it alongside a prescription statin — that is double-dosing. Monacolin K content varies by up to a hundredfold between products, so you cannot know your dose.",
    evidence: "moderate",
    evidenceNote:
      "Monacolin K is chemically identical to lovastatin, and red yeast rice lowers LDL by 15–25% as you would expect. The difficulty is manufacturing: analyses of commercial products have found monacolin content varying from undetectable to prescription-strength, plus occasional citrinin contamination, a nephrotoxic mycotoxin. The EU has capped monacolin K at 3 mg per serving for this reason.",
    dose: { low: 1200, high: 2400, unit: "mg", typical: 1200, note: "Monacolin K content is what matters and is rarely disclosed" },
    timing: "evening",
    timingNote: "Evening, like other statins.",
    food: "better",
    flags: ["statin-like", "hepatotoxic-risk", "coq10-depleting"],
    citations: [
      nccih("red-yeast-rice", "Red Yeast Rice", "Monacolin variability, citrinin, statin equivalence"),
      pubmed("28616384", "Monacolin K content variability in commercial products", "Up to 100-fold variation between products"),
    ],
    buyKeys: [],
  },
  {
    slug: "ginkgo",
    name: "Ginkgo Biloba",
    category: "herb",
    summary:
      "Failed the large dementia prevention trials. Still thins the blood.",
    verdict:
      "The GEM study followed 3,000 older adults for six years and found no reduction in dementia. The bleeding risk is not similarly hypothetical. Hard to justify.",
    evidence: "weak",
    evidenceNote:
      "The Ginkgo Evaluation of Memory study randomised 3,069 adults over 75 to 240 mg daily for a median of six years and found no effect on dementia incidence or cognitive decline. Case reports link ginkgo to spontaneous bleeding, particularly intracranial, and it inhibits platelet-activating factor.",
    dose: { low: 120, high: 240, unit: "mg", typical: 120 },
    timing: "anytime",
    timingNote: "No constraint.",
    food: "either",
    flags: ["antiplatelet", "seizure-threshold"],
    citations: [
      pubmed("19017911", "Ginkgo Evaluation of Memory study (JAMA 2008)", "No reduction in dementia incidence over 6 years"),
      nccih("ginkgo", "Ginkgo", "Safety and bleeding risk"),
    ],
    buyKeys: [],
  },
  {
    slug: "garlic-extract",
    name: "Garlic Extract",
    aka: ["Aged garlic extract", "Allicin"],
    category: "herb",
    summary: "A small blood pressure effect and a real antiplatelet effect.",
    verdict:
      "Lowers systolic pressure by a few mmHg in hypertensive people. Worth knowing it affects platelets if you are already on fish oil or aspirin.",
    evidence: "limited",
    evidenceNote:
      "Meta-analyses show systolic reductions of roughly 5–8 mmHg in hypertensive subjects, less in normotensive ones. Garlic inhibits platelet aggregation, and notably induces the metabolism of saquinavir, substantially reducing its levels.",
    dose: { low: 600, high: 1200, unit: "mg", typical: 600 },
    timing: "with-meal",
    timingNote: "With food.",
    food: "better",
    flags: ["antiplatelet", "blood-pressure-lowering"],
    citations: [
      pubmed("27155281", "Garlic and blood pressure — meta-analysis", "5–8 mmHg systolic reduction in hypertensives"),
    ],
    buyKeys: ["iherb"],
  },
  {
    slug: "saw-palmetto",
    name: "Saw Palmetto",
    category: "herb",
    summary:
      "The largest, best-controlled trials found it no better than placebo for prostate symptoms.",
    verdict:
      "Early positive trials did not survive better methodology. CAMUS, with 369 men and escalating doses, found nothing. Skip it.",
    evidence: "weak",
    evidenceNote:
      "The CAMUS trial escalated to three times the standard dose and found no improvement over placebo in lower urinary tract symptoms. The Cochrane review of 32 trials reached the same conclusion. Earlier positive results came largely from smaller, lower-quality studies.",
    dose: { low: 160, high: 320, unit: "mg", typical: 320 },
    timing: "with-meal",
    timingNote: "With food.",
    food: "better",
    flags: ["antiplatelet-mild", "hormonal"],
    citations: [
      pubmed("21954478", "CAMUS trial (JAMA 2011)", "No benefit over placebo at escalating doses"),
      pubmed("23076925", "Cochrane — Serenoa repens for BPH", "No improvement in urinary symptoms"),
    ],
    buyKeys: [],
  },
  {
    slug: "milk-thistle",
    name: "Milk Thistle",
    aka: ["Silymarin"],
    category: "herb",
    summary: "Widely taken for liver health on evidence that does not support it.",
    verdict:
      "The Cochrane review found no convincing effect on liver disease mortality or histology. Low risk, low benefit.",
    evidence: "weak",
    evidenceNote:
      "Cochrane reviewed 18 trials in alcoholic and hepatitis B/C liver disease and found no significant effect on mortality, complications or liver histology, with the apparent benefits concentrated in the lowest-quality studies. Mild CYP2C9 inhibition has been reported.",
    dose: { low: 140, high: 600, unit: "mg", typical: 300 },
    timing: "with-meal",
    timingNote: "With food.",
    food: "better",
    flags: ["cyp-inhibitor-mild"],
    citations: [
      pubmed("17943856", "Cochrane — Milk thistle for liver diseases", "No significant effect on mortality or histology"),
    ],
    buyKeys: [],
  },
  {
    slug: "rhodiola",
    name: "Rhodiola Rosea",
    category: "herb",
    summary: "Small trials suggest it helps with fatigue. Small trials suggest a lot of things.",
    verdict:
      "Plausible for mental fatigue, poorly established. Avoid combining with stimulants or MAOIs.",
    evidence: "limited",
    evidenceNote:
      "Several small randomised trials report reduced fatigue and improved performance under stress, but the systematic reviews consistently flag high risk of bias and small samples. Mechanistically it has monoamine effects, which is the basis for caution with stimulants and antidepressants.",
    dose: { low: 200, high: 600, unit: "mg", typical: 400, note: "Standardised to 3% rosavins, 1% salidroside" },
    timing: "morning",
    timingNote: "Morning — it can be activating and disrupt sleep if taken late.",
    food: "either",
    flags: ["stimulant-mild", "monoamine-active"],
    citations: [
      pubmed("22228617", "Rhodiola rosea for physical and mental fatigue — systematic review", "Promising but high risk of bias"),
    ],
    buyKeys: ["iherb"],
  },

  /* ---------------------------------------------------------------- */
  /* Joint, gut, other                                                  */
  /* ---------------------------------------------------------------- */
  {
    slug: "glucosamine",
    name: "Glucosamine",
    aka: ["Glucosamine sulfate", "Glucosamine HCl"],
    category: "joint",
    summary:
      "The largest independent trial found it no better than placebo, except possibly in severe cases.",
    verdict:
      "GAIT found no benefit overall. Industry-funded trials of the sulfate form look better than independent ones, which is itself informative. Raises INR in people on warfarin.",
    evidence: "weak",
    evidenceNote:
      "The NIH-funded GAIT trial, with 1,583 participants, found neither glucosamine nor chondroitin beat placebo for knee osteoarthritis pain overall, with a possible signal in the moderate-to-severe subgroup. Trials funded by manufacturers of glucosamine sulfate report larger effects than independent ones. Case reports and pharmacovigilance data link it to raised INR on warfarin.",
    dose: { low: 1500, high: 1500, unit: "mg", typical: 1500 },
    timing: "with-meal",
    timingNote: "With food.",
    food: "better",
    flags: ["warfarin-interacting"],
    citations: [
      pubmed("16495392", "GAIT trial (NEJM 2006)", "No benefit over placebo overall"),
    ],
    buyKeys: ["amazon"],
  },
  {
    slug: "collagen-peptides",
    name: "Collagen Peptides",
    category: "joint",
    summary:
      "Hydrolysed protein that is digested into amino acids like any other protein.",
    verdict:
      "The skin elasticity trials are small and mostly industry-funded, but reasonably consistent. The joint claims are weaker. It is an incomplete protein — do not count it toward your protein target.",
    evidence: "limited",
    evidenceNote:
      "Collagen is broken down to amino acids and di/tripeptides during digestion; the proposed mechanism is that specific peptides like prolyl-hydroxyproline survive and signal fibroblasts. Meta-analyses of skin hydration and elasticity find small positive effects, with most trials funded by manufacturers. Collagen lacks tryptophan and is low in essential amino acids generally.",
    dose: { low: 2.5, high: 15, unit: "g", typical: 10 },
    timing: "anytime",
    timingNote: "No constraint. Some trials pair it with vitamin C.",
    food: "either",
    flags: ["protein"],
    citations: [
      pubmed("33742704", "Collagen peptides and skin ageing — meta-analysis", "Small improvements in hydration and elasticity"),
    ],
    buyKeys: ["brand-direct", "amazon"],
  },
  {
    slug: "probiotics",
    name: "Probiotics",
    category: "gut",
    summary:
      "Strain-specific and condition-specific. 'Probiotics' as a category means almost nothing.",
    verdict:
      "Some strains have good evidence for specific things — S. boulardii for antibiotic-associated diarrhoea, for instance. A generic multi-strain capsule for general wellness has essentially none. Check the strain, not the genus.",
    evidence: "limited",
    evidenceNote:
      "Effects do not generalise across strains: Lactobacillus rhamnosus GG and Saccharomyces boulardii reduce antibiotic-associated diarrhoea, and specific strains help in IBS, but these findings say nothing about an unrelated strain in a different product. Caution is warranted in immunocompromised patients, where fungaemia and bacteraemia have been reported.",
    dose: { low: 1, high: 50, unit: "billion CFU", typical: 10 },
    timing: "anytime",
    timingNote:
      "If taking alongside antibiotics, separate by 2 hours and continue for a couple of weeks after the course.",
    food: "either",
    flags: ["live-organism"],
    citations: [
      nccih("probiotics", "Probiotics: What You Need To Know", "Strain specificity and safety"),
      pubmed("23235595", "Cochrane — Probiotics for antibiotic-associated diarrhoea", "Benefit for specific strains"),
    ],
    buyKeys: ["iherb", "brand-direct"],
  },
  {
    slug: "psyllium",
    name: "Psyllium Husk",
    category: "gut",
    summary:
      "A soluble fibre that works for constipation and modestly lowers LDL. Also absorbs your other pills.",
    verdict:
      "Genuinely effective and cheap. The one thing to know is that it is a bulk-forming fibre, so anything taken within an hour or two gets caught in it.",
    evidence: "strong",
    evidenceNote:
      "Psyllium increases stool water content and reliably improves both constipation and, somewhat paradoxically, diarrhoea. It lowers LDL cholesterol by around 7% at 10 g daily by binding bile acids. That same binding capacity reduces absorption of medications taken at the same time.",
    dose: { low: 5, high: 15, unit: "g", typical: 10, note: "Start low and increase — sudden high doses cause bloating" },
    timing: "split",
    timingNote:
      "Take other supplements and medications at least 2 hours before or 4 hours after. Always with a full glass of water.",
    food: "either",
    flags: ["fibre", "absorption-blocker"],
    citations: [
      pubmed("30078355", "Psyllium for constipation and cholesterol — review", "Effective for constipation; ~7% LDL reduction"),
    ],
    buyKeys: ["amazon", "iherb"],
  },
  {
    slug: "coq10",
    name: "CoQ10",
    aka: ["Ubiquinone", "Ubiquinol"],
    category: "other",
    summary:
      "Mainly worth taking if a statin has depleted it or you have heart failure.",
    verdict:
      "The Q-SYMBIO trial in heart failure is the one solid result. For statin-associated muscle pain the evidence is mixed but the risk is nil, so it is a reasonable thing to try.",
    evidence: "limited",
    evidenceNote:
      "Q-SYMBIO randomised 420 patients with moderate-to-severe heart failure to 300 mg daily and found reduced major cardiovascular events over two years. For statin myopathy, meta-analyses disagree — some find modest pain reduction, others nothing. Statins do measurably lower circulating CoQ10, which makes the hypothesis reasonable.",
    dose: { low: 100, high: 300, unit: "mg", typical: 100 },
    timing: "with-meal",
    timingNote: "Fat-soluble — absorption is poor without a fatty meal.",
    food: "required",
    fatSoluble: true,
    forms: [
      { name: "Ubiquinol", note: "Reduced form, better absorbed, more expensive.", rating: "best" },
      { name: "Ubiquinone", note: "Oxidised form, used in most trials including Q-SYMBIO.", rating: "good" },
    ],
    flags: ["fat-soluble", "warfarin-interacting-mild"],
    citations: [
      pubmed("25282031", "Q-SYMBIO trial (JACC Heart Failure 2014)", "Reduced MACE in heart failure at 300 mg/day"),
    ],
    buyKeys: ["iherb", "brand-direct"],
  },
  {
    slug: "nac",
    name: "NAC",
    aka: ["N-Acetylcysteine"],
    category: "amino-acid",
    summary:
      "A hospital antidote with a long list of off-label supplement claims.",
    verdict:
      "Unambiguously effective intravenously for paracetamol overdose. Oral supplementation for anything else is far less established. Its regulatory status in the US has been unstable.",
    evidence: "limited",
    evidenceNote:
      "NAC replenishes glutathione, which is why it works as an overdose antidote. Oral trials in psychiatry — trichotillomania, OCD, substance use — show scattered positive results at 1,200–2,400 mg with inconsistent replication. It potentiates nitroglycerin-induced hypotension and headache.",
    dose: { low: 600, high: 1800, unit: "mg", typical: 1200 },
    timing: "split",
    timingNote: "Split twice daily. Sulphurous smell is normal.",
    food: "either",
    flags: ["antiplatelet-mild"],
    citations: [
      pubmed("23887223", "N-acetylcysteine in psychiatry — systematic review", "Mixed results across indications"),
    ],
    buyKeys: ["iherb"],
  },
  {
    slug: "alpha-lipoic-acid",
    name: "Alpha-Lipoic Acid",
    aka: ["ALA", "Thioctic acid"],
    category: "other",
    summary:
      "Reasonable evidence in diabetic neuropathy, and it lowers blood glucose.",
    verdict:
      "The neuropathy data is the strongest thing about it. If you take diabetes medication, it can compound the glucose-lowering effect — watch for hypoglycaemia.",
    evidence: "moderate",
    evidenceNote:
      "The SYDNEY and ALADIN trials showed symptomatic improvement in diabetic peripheral neuropathy at 600 mg, mostly intravenously, with weaker oral data. It improves insulin sensitivity, which is a benefit and an interaction at once. Rare reports of insulin autoimmune syndrome exist.",
    dose: { low: 300, high: 600, unit: "mg", typical: 600 },
    timing: "empty-stomach",
    timingNote: "Absorption drops roughly 30% with food — take it fasted.",
    food: "empty",
    flags: ["glucose-lowering"],
    citations: [
      pubmed("16704741", "SYDNEY 2 trial — oral alpha-lipoic acid in diabetic neuropathy", "Symptom improvement at 600 mg"),
    ],
    buyKeys: ["iherb"],
  },
  {
    slug: "biotin",
    name: "Biotin",
    aka: ["Vitamin B7"],
    category: "vitamin",
    summary:
      "Does nothing for hair unless you were deficient, and it corrupts blood tests.",
    verdict:
      "The hair and nail claims rest on studies in people with genuine deficiency or brittle nail syndrome. The real issue is that high-dose biotin skews immunoassays — including troponin, which has led to missed heart attacks. Stop it 72 hours before blood work.",
    evidence: "weak",
    evidenceNote:
      "Biotin deficiency does cause hair loss, and correcting it reverses that. There is no evidence supplementation helps hair in people who are replete, which is nearly everyone. The FDA has issued a safety communication about biotin interference with immunoassays at the 5,000–10,000 mcg doses common in hair products.",
    dose: { low: 30, high: 5000, unit: "mcg", typical: 30 },
    timing: "anytime",
    timingNote: "Stop at least 72 hours before any blood test.",
    food: "either",
    contributes: { biotin: 1 },
    flags: ["assay-interference"],
    citations: [
      ods("Biotin", "Biotin", "Requirement and assay interference"),
      {
        label: "FDA Safety Communication — Biotin interference with lab tests",
        url: "https://www.fda.gov/medical-devices/safety-communications/update-fda-warns-biotin-may-interfere-lab-tests-fda-safety-communication",
        supports: "Troponin and other immunoassay interference",
      },
    ],
    buyKeys: [],
  },
  {
    slug: "yohimbine",
    name: "Yohimbine",
    category: "performance",
    summary:
      "A genuine alpha-2 antagonist with a genuinely narrow safety margin.",
    verdict:
      "Not a casual fat burner. It raises blood pressure and heart rate, causes anxiety and panic in susceptible people, and has a dangerous interaction profile with stimulants and MAOIs.",
    evidence: "weak",
    evidenceNote:
      "Blocking alpha-2 adrenoceptors does increase lipolysis in fasted conditions, and small trials in athletes show modest fat loss. Against that, yohimbine has caused hypertensive crises, arrhythmias and severe anxiety, and product content analyses have found actual yohimbine wildly divergent from label claims.",
    dose: { low: 5, high: 20, unit: "mg", typical: 10, note: "Often dosed per kg; 0.2 mg/kg in trials" },
    timing: "morning",
    timingNote: "Fasted, morning. Not within 8 hours of sleep.",
    food: "empty",
    flags: ["stimulant", "blood-pressure-raising", "monoamine-active", "anxiogenic"],
    citations: [
      pubmed("17214405", "Yohimbine and body composition in athletes", "Modest fat loss in a small trial"),
      nccih("yohimbe", "Yohimbe", "Safety profile and adverse events"),
    ],
    buyKeys: [],
  },
  {
    slug: "beetroot-nitrate",
    name: "Beetroot / Dietary Nitrate",
    category: "performance",
    summary: "One of the few genuinely effective endurance aids.",
    verdict:
      "Real, modest, well-replicated effect on endurance economy. Do not use antibacterial mouthwash — it kills the oral bacteria the mechanism depends on.",
    evidence: "moderate",
    evidenceNote:
      "Dietary nitrate is reduced to nitrite by oral bacteria and then to nitric oxide, lowering the oxygen cost of submaximal exercise by a few percent. Meta-analyses support small improvements in time-trial performance. The oral microbiome step is essential — chlorhexidine mouthwash abolishes the effect.",
    dose: { low: 300, high: 600, unit: "mg", typical: 400, note: "Of nitrate; roughly 70 mL of concentrated beet juice" },
    timing: "morning",
    timingNote: "2–3 hours before exercise, when plasma nitrite peaks.",
    food: "either",
    flags: ["performance", "vasodilator", "blood-pressure-lowering"],
    citations: [
      pubmed("23580439", "Dietary nitrate and exercise performance — meta-analysis", "Small improvement in time-trial performance"),
    ],
    buyKeys: ["brand-direct"],
  },

  /* ---------------------------------------------------------------- */
  /* Batch 2 — ported from the original Supplipedia and rewritten       */
  /* ---------------------------------------------------------------- */
  {
    slug: "niacin",
    name: "Niacin (B3)",
    aka: ["Nicotinic acid", "Vitamin B3"],
    category: "vitamin",
    summary:
      "Raises HDL impressively and improves no outcome whatsoever. Two large trials settled it.",
    verdict:
      "Do not take high-dose niacin for cholesterol. AIM-HIGH and HPS2-THRIVE both found no cardiovascular benefit on top of a statin, and HPS2-THRIVE found real harm. The 35 mg in a B-complex is a different thing and is fine.",
    evidence: "weak",
    evidenceNote:
      "Niacin is the textbook case of a surrogate marker misleading everyone. It raises HDL by 20–25%, which for decades was assumed to mean fewer heart attacks. AIM-HIGH stopped early for futility. HPS2-THRIVE, with 25,673 patients, found no reduction in vascular events and a significant excess of diabetes, infection and bleeding. The HDL went up; the patients did not do better.",
    dose: { low: 16, high: 35, unit: "mg", typical: 20, note: "Gram doses are a prescription-strength intervention, not a supplement" },
    timing: "with-meal",
    timingNote:
      "With food. The flush — hot, red, itchy skin for 15–30 minutes — is harmless and fades with regular use.",
    food: "better",
    forms: [
      { name: "Nicotinamide / niacinamide", note: "No flush, and no lipid effect either. Fine for meeting the RDA.", rating: "good" },
      { name: "Nicotinic acid (immediate release)", note: "The flushing form used in the trials.", rating: "fine" },
      { name: "Sustained-release niacin", note: "Less flushing, more hepatotoxicity. The worst of both.", rating: "avoid" },
    ],
    contributes: { niacin: 1 },
    flags: ["b-vitamin", "hepatotoxic-risk", "glucose-raising"],
    citations: [
      ods("Niacin", "Niacin", "UL, flushing, forms"),
      pubmed("25014686", "HPS2-THRIVE (NEJM 2014)", "No vascular benefit; excess diabetes, infection and bleeding"),
      pubmed("22085343", "AIM-HIGH (NEJM 2011)", "Stopped early for futility despite raising HDL"),
    ],
    buyKeys: [],
  },
  {
    slug: "same",
    name: "SAMe",
    aka: ["S-Adenosyl methionine", "Ademetionine"],
    category: "amino-acid",
    summary:
      "One of the better-evidenced supplements for depression, and one of the riskiest to combine.",
    verdict:
      "Genuinely active — which is the problem. It raises serotonin, so combining it with an antidepressant risks serotonin syndrome, and it can trigger mania in people with bipolar disorder. Not a casual purchase.",
    evidence: "moderate",
    evidenceNote:
      "Meta-analyses find SAMe superior to placebo for major depression and roughly comparable to tricyclic antidepressants, which is a stronger result than almost any other supplement in psychiatry. The caveats are substantial: trials are mostly short, many used injections rather than tablets, oral SAMe is unstable and poorly absorbed, and it is expensive. It has precipitated mania in people with undiagnosed bipolar disorder.",
    dose: { low: 400, high: 1600, unit: "mg", typical: 800, note: "Enteric-coated only; plain SAMe degrades" },
    timing: "empty-stomach",
    timingNote:
      "Fasted, and in the morning — it is activating and disrupts sleep for many people.",
    food: "empty",
    flags: ["serotonergic", "monoamine-active"],
    citations: [
      pubmed("27113121", "SAMe for depression — systematic review and meta-analysis", "Superior to placebo; comparable to tricyclics"),
      nccih("sam-e", "SAMe", "Safety, interactions, mania risk"),
    ],
    buyKeys: [],
  },
  {
    slug: "kava",
    name: "Kava",
    aka: ["Piper methysticum"],
    category: "herb",
    summary:
      "It actually works for anxiety. It has also caused liver failure requiring transplant.",
    verdict:
      "The rare herb with a real, replicated anxiolytic effect — and a liver safety record bad enough that several countries banned it outright. If you use it, never with alcohol, never with other sedatives, and not for months on end.",
    evidence: "moderate",
    evidenceNote:
      "The Cochrane review of 12 trials found kava significantly better than placebo for anxiety, with a modest effect size. Against that sit dozens of reports of severe hepatotoxicity, including fatalities and transplants, which led to bans or restrictions in Germany, Switzerland, France, Canada and the UK during the 2000s. The risk appears higher with acetone or ethanol extracts than with traditional water-based preparations, but it is not confined to them.",
    dose: { low: 60, high: 280, unit: "mg", typical: 120, note: "Kavalactones. Water-extracted root only — never aerial parts" },
    timing: "evening",
    timingNote:
      "Evening. Do not drive afterwards, and do not combine with alcohol — that pairing appears in several of the liver injury reports.",
    food: "either",
    flags: ["sedative", "hepatotoxic-risk", "anxiolytic"],
    citations: [
      pubmed("12535473", "Cochrane — Kava extract for treating anxiety", "Significant reduction versus placebo"),
      nccih("kava", "Kava", "Hepatotoxicity and regulatory actions"),
    ],
    buyKeys: [],
  },
  {
    slug: "green-tea-extract",
    name: "Green Tea Extract",
    aka: ["EGCG", "Camellia sinensis extract"],
    category: "herb",
    summary:
      "Drinking green tea is fine. Concentrating it into a capsule is how people end up with liver injury.",
    verdict:
      "The fat-loss effect is trivial — a few extra calories a day. The liver risk at supplement doses is not. The EFSA concluded that 800 mg or more of EGCG daily from supplements is associated with liver damage. Drink the tea instead.",
    evidence: "weak",
    evidenceNote:
      "Meta-analyses of green tea catechins for weight loss find reductions on the order of a kilogram over twelve weeks, which is close to noise. Meanwhile green tea extract is one of the most common botanical causes of drug-induced liver injury in Western case series, and the EFSA's 2018 opinion identified 800 mg/day of EGCG as the threshold of concern. Brewed tea has not shown the same signal — the dose and the matrix both differ.",
    dose: { low: 100, high: 400, unit: "mg", typical: 200, note: "EGCG. Stay well below 800 mg/day, and take with food" },
    timing: "with-meal",
    timingNote:
      "With food — fasted intake raises peak EGCG levels and appears to raise the liver risk. Keep it clear of iron supplements, which it inhibits.",
    food: "required",
    flags: ["hepatotoxic-risk", "stimulant-mild", "iron-inhibitor"],
    citations: [
      pubmed("30374196", "EFSA scientific opinion on green tea catechins", "Liver injury signal at ≥800 mg EGCG/day from supplements"),
      pubmed("23235645", "Cochrane — Green tea for weight loss", "Small, not clinically meaningful"),
    ],
    buyKeys: [],
  },
  {
    slug: "black-cohosh",
    name: "Black Cohosh",
    aka: ["Actaea racemosa", "Cimicifuga"],
    category: "herb",
    summary: "Mixed evidence for hot flushes, and a liver safety question that has not gone away.",
    verdict:
      "Trials disagree, and the better-designed ones are less positive. Regulators in the EU, UK and Australia require liver warnings on the label. If you try it and feel unwell, stop.",
    evidence: "limited",
    evidenceNote:
      "The Cochrane review found insufficient evidence for menopausal symptoms, with substantial heterogeneity between trials. Case reports of hepatitis and liver failure led the EMA to require a warning, and Australia and the UK followed. Causation is contested — some cases involved misidentified species — but the regulatory consensus has been to warn rather than wait.",
    dose: { low: 20, high: 80, unit: "mg", typical: 40, note: "Standardised extract" },
    timing: "anytime",
    timingNote: "No constraint. Stop at any sign of jaundice, dark urine or unexplained fatigue.",
    food: "better",
    flags: ["hepatotoxic-risk", "hormonal"],
    citations: [
      pubmed("22895968", "Cochrane — Black cohosh for menopausal symptoms", "Insufficient evidence of benefit"),
      nccih("blackcohosh", "Black Cohosh", "Liver safety warnings"),
    ],
    buyKeys: [],
  },
  {
    slug: "garcinia-cambogia",
    name: "Garcinia Cambogia",
    aka: ["Hydroxycitric acid", "HCA"],
    category: "herb",
    summary: "A television weight-loss phenomenon that failed in the one well-designed trial.",
    verdict:
      "Skip it. A randomised trial in JAMA found no difference from placebo, and it appears repeatedly in liver injury case series — including hepatitis severe enough to require transplant.",
    evidence: "weak",
    evidenceNote:
      "Heymsfield's 1998 JAMA trial randomised 135 people and found garcinia produced no greater fat loss than placebo. Later meta-analyses found at most a kilogram of difference across low-quality studies. Garcinia-containing products are among the most frequently implicated botanicals in the US Drug-Induced Liver Injury Network, and HCA also has serotonergic activity, which adds an interaction risk to a supplement with no demonstrated benefit.",
    dose: { low: 500, high: 1500, unit: "mg", typical: 1000 },
    timing: "with-meal",
    timingNote: "Not recommended at any timing.",
    food: "better",
    flags: ["hepatotoxic-risk", "serotonergic"],
    citations: [
      pubmed("9820262", "Garcinia cambogia for weight loss — randomised trial (JAMA 1998)", "No difference from placebo"),
      pubmed("28899970", "Hepatotoxicity associated with garcinia cambogia", "Liver injury case reports"),
    ],
    buyKeys: [],
  },
  {
    slug: "dhea",
    name: "DHEA",
    aka: ["Dehydroepiandrosterone"],
    category: "other",
    summary: "A hormone sold as a supplement, with the side effects a hormone implies.",
    verdict:
      "This is not a vitamin. It converts into testosterone and oestrogen, and the effects follow — acne, hair loss, facial hair in women, suppressed natural production. Banned by WADA. Evidence of benefit outside diagnosed adrenal insufficiency is thin.",
    evidence: "limited",
    evidenceNote:
      "DHEA replacement helps in adrenal insufficiency, where there is a genuine deficiency to correct. In healthy older adults, trials of DHEA for strength, cognition and wellbeing have been largely null. Because it is an androgen precursor, it is prohibited in competitive sport and carries theoretical concerns in hormone-sensitive cancers. It is prescription-only in much of Europe for exactly these reasons.",
    dose: { low: 25, high: 50, unit: "mg", typical: 25 },
    timing: "morning",
    timingNote: "Morning, mirroring the natural rhythm.",
    food: "either",
    flags: ["hormonal", "hepatotoxic-risk"],
    citations: [
      nccih("dhea", "DHEA", "Evidence and safety"),
      pubmed("17062768", "DHEA in elderly women and men — randomised trial (NEJM 2006)", "No benefit on body composition or quality of life"),
    ],
    buyKeys: [],
  },
  {
    slug: "bacopa",
    name: "Bacopa Monnieri",
    aka: ["Brahmi"],
    category: "herb",
    summary: "One of the few nootropics with replicated human memory data, and it takes three months.",
    verdict:
      "Modest but real improvement in memory acquisition, consistently found after 12 weeks — not after one dose. GI upset is common. Take it with food and give it the full course or don't bother.",
    evidence: "moderate",
    evidenceNote:
      "Meta-analyses of randomised trials find Bacopa improves speed of attention and memory acquisition, with effects emerging around the 12-week mark. The effect sizes are small and most trials are modest in size, but the direction is consistent — which is more than most cognitive supplements manage. Cramping, nausea and loose stools affect a meaningful minority.",
    dose: { low: 300, high: 600, unit: "mg", typical: 300, note: "Standardised to 45–55% bacosides" },
    timing: "with-meal",
    timingNote: "With food — the GI side effects are much worse fasted.",
    food: "required",
    flags: ["cholinergic", "sedative-mild"],
    citations: [
      pubmed("24252493", "Bacopa monnieri and cognition — meta-analysis", "Improved memory acquisition and attention speed"),
    ],
    buyKeys: [],
  },
  {
    slug: "lions-mane",
    name: "Lion's Mane",
    aka: ["Hericium erinaceus"],
    category: "herb",
    summary: "One small Japanese trial, endlessly cited, never properly replicated.",
    verdict:
      "Nearly every claim traces back to a 2009 trial of 30 older adults with mild cognitive impairment, where the benefit disappeared once supplementation stopped. Interesting, unproven, and low risk.",
    evidence: "limited",
    evidenceNote:
      "Mori's 2009 trial found improved cognitive scores over 16 weeks in 30 participants, with scores falling back after a four-week washout. The nerve growth factor mechanism is demonstrated in cell culture and rodents, not in humans. Larger trials have not followed in the fifteen years since, which for a supplement this popular is itself informative.",
    dose: { low: 500, high: 3000, unit: "mg", typical: 1000, note: "Fruiting body extract, not mycelium on grain" },
    timing: "anytime",
    timingNote: "No constraint.",
    food: "either",
    flags: [],
    citations: [
      pubmed("18844328", "Improving effects of Hericium erinaceus on mild cognitive impairment", "Benefit over 16 weeks in 30 subjects; lost after washout"),
    ],
    buyKeys: [],
  },
  {
    slug: "resveratrol",
    name: "Resveratrol",
    category: "other",
    summary: "The red wine molecule. The dose in a glass of wine is about a thousandth of what trials use.",
    verdict:
      "The lifespan story came from yeast, worms and flies, and did not survive contact with humans. Poorly absorbed, and the field's most cited researcher had papers retracted for data manipulation. Skip it.",
    evidence: "weak",
    evidenceNote:
      "Resveratrol activates sirtuins in model organisms and extends lifespan in some of them. Human trials of metabolic and cardiovascular endpoints have been small and largely null, and a prospective cohort found no association between resveratrol intake and mortality. Oral bioavailability is under 1% because it is conjugated almost immediately. The sirtuin-ageing field was also damaged by the retraction of multiple papers from Dipak Das in 2012.",
    dose: { low: 150, high: 500, unit: "mg", typical: 250 },
    timing: "with-meal",
    timingNote: "With a fat-containing meal, for what little absorption there is.",
    food: "required",
    fatSoluble: true,
    flags: ["fat-soluble", "antiplatelet-mild", "cyp-inhibitor-mild"],
    citations: [
      pubmed("24819398", "Resveratrol levels and all-cause mortality in older adults (JAMA Intern Med 2014)", "No association with mortality, cancer or cardiovascular disease"),
    ],
    buyKeys: [],
  },
  {
    slug: "quercetin",
    name: "Quercetin",
    category: "other",
    summary: "Impressive in a test tube, barely absorbed in a person.",
    verdict:
      "A flavonoid with wide in-vitro activity and bioavailability of a few percent. Trials in humans show small effects on blood pressure at best. It also inhibits CYP3A4, so it raises levels of other drugs.",
    evidence: "limited",
    evidenceNote:
      "Meta-analyses find a reduction in blood pressure of a few mmHg at doses above 500 mg, and little else reliable. The gap between the laboratory literature and the clinical literature is wide, and it is explained mostly by absorption. The COVID-era claims rested on cell culture work that did not translate.",
    dose: { low: 500, high: 1000, unit: "mg", typical: 500 },
    timing: "with-meal",
    timingNote: "With food. Often sold with bromelain or vitamin C to aid absorption.",
    food: "better",
    flags: ["cyp-inhibitor", "blood-pressure-lowering"],
    citations: [
      pubmed("27405810", "Quercetin and blood pressure — meta-analysis", "Small reduction at doses above 500 mg"),
    ],
    buyKeys: [],
  },
  {
    slug: "elderberry",
    name: "Elderberry",
    aka: ["Sambucus nigra"],
    category: "herb",
    summary: "Small trials suggest shorter colds. The trials are small and mostly industry-funded.",
    verdict:
      "Plausible and low risk at normal doses. The evidence is a handful of modest trials, several funded by the manufacturer of the extract being tested. Never eat raw elderberries — they are toxic uncooked.",
    evidence: "limited",
    evidenceNote:
      "A meta-analysis of four randomised trials found elderberry reduced upper respiratory symptom duration, but the total sample was under 200 people and funding ties were common. There is also a theoretical immune-stimulation concern in autoimmune disease and with immunosuppressants, which is poorly studied rather than disproven.",
    dose: { low: 300, high: 1200, unit: "mg", typical: 600, note: "Standardised extract; syrups vary enormously" },
    timing: "anytime",
    timingNote: "At the first sign of symptoms, not continuously.",
    food: "either",
    flags: ["immunomodulator"],
    citations: [
      pubmed("30670267", "Elderberry supplementation for upper respiratory symptoms — meta-analysis", "Reduced symptom duration across four small trials"),
    ],
    buyKeys: [],
  },
  {
    slug: "bcaa",
    name: "BCAAs",
    aka: ["Branched-chain amino acids", "Leucine, isoleucine, valine"],
    category: "performance",
    summary: "Three of the nine amino acids you need. Muscle requires all nine.",
    verdict:
      "Superseded. You cannot build muscle protein from three amino acids any more than you can build a wall from three bricks and a plan. If you already eat enough protein, BCAAs add nothing; if you don't, whole protein fixes it better and cheaper.",
    evidence: "weak",
    evidenceNote:
      "BCAAs raise muscle protein synthesis acutely, which is where the marketing comes from, but the response is lower than with complete protein containing all essential amino acids, because synthesis stalls on whichever amino acid runs out first. Trials against an equivalent dose of whey consistently favour whey. The one remaining niche is fasted training on a very low protein intake.",
    dose: { low: 5, high: 20, unit: "g", typical: 10 },
    timing: "anytime",
    timingNote: "Timing is not the issue; total daily protein is.",
    food: "either",
    flags: ["protein"],
    citations: [
      pubmed("28852372", "BCAAs do not maximally stimulate muscle protein synthesis", "Submaximal response versus complete protein"),
    ],
    buyKeys: [],
  },
  {
    slug: "l-carnitine",
    name: "L-Carnitine",
    category: "amino-acid",
    summary: "Moves fat into mitochondria, which does not mean it makes you lose fat.",
    verdict:
      "The fat-burning logic is a mechanism, not a result. Trials show little. Gut bacteria also convert carnitine to TMAO, a metabolite associated with cardiovascular risk — not proven to cause harm, but not nothing either.",
    evidence: "limited",
    evidenceNote:
      "Meta-analyses of carnitine for weight loss find around a kilogram of difference, concentrated in lower-quality studies. There is better evidence in specific clinical contexts — haemodialysis, diagnosed carnitine deficiency, some cardiac settings. The TMAO pathway is a genuine open question: carnitine from red meat and supplements is converted by gut microbiota into a compound linked to atherosclerosis in observational work.",
    dose: { low: 500, high: 2000, unit: "mg", typical: 1000 },
    timing: "with-meal",
    timingNote: "With carbohydrate, which improves muscle uptake.",
    food: "better",
    flags: [],
    citations: [
      pubmed("23435695", "Intestinal microbiota metabolism of L-carnitine and atherosclerosis (Nat Med 2013)", "TMAO pathway"),
      pubmed("26813529", "L-carnitine and weight loss — meta-analysis", "Small effect, low-quality studies"),
    ],
    buyKeys: [],
  },
  {
    slug: "casein-protein",
    name: "Casein Protein",
    category: "performance",
    summary: "Slow-digesting milk protein. Useful mainly as a way to eat protein before bed.",
    verdict:
      "Fine, unremarkable, and not meaningfully better than whey or food. The overnight-recovery angle has modest support. Buy on price and taste.",
    evidence: "moderate",
    evidenceNote:
      "Casein forms a gel in the stomach and releases amino acids over several hours, versus whey's sharper spike. Pre-sleep casein does increase overnight muscle protein synthesis in trials, though whether that translates into more muscle over months is less clear. As with whey, total daily protein dominates.",
    dose: { low: 20, high: 40, unit: "g", typical: 30 },
    timing: "evening",
    timingNote: "Before bed, if you are using it for the slow-release property.",
    food: "either",
    flags: ["protein"],
    citations: [
      pubmed("22330017", "Pre-sleep protein ingestion and overnight muscle protein synthesis", "Increased overnight synthesis rates"),
    ],
    buyKeys: [],
  },
  {
    slug: "mct-oil",
    name: "MCT Oil",
    aka: ["Medium-chain triglycerides", "C8", "Caprylic acid"],
    category: "other",
    summary: "Absorbed differently from other fats. Still fats, still calories.",
    verdict:
      "Raises blood ketones reliably, which matters if you are managing a ketogenic diet or certain neurological conditions. For general fat loss the effect is marginal, and it causes cramping and diarrhoea above a couple of tablespoons.",
    evidence: "limited",
    evidenceNote:
      "MCTs bypass normal fat digestion and go to the liver, where they are converted to ketones. Meta-analyses of MCT for weight loss show about half a kilogram over several weeks versus long-chain fats — real but small, and achieved by replacing other fats rather than adding. GI tolerance is the practical limit.",
    dose: { low: 5, high: 30, unit: "g", typical: 15, note: "Start at 5 g. Jumping straight to a tablespoon is a memorable mistake" },
    timing: "morning",
    timingNote: "With or without food; tolerance is better when split across the day.",
    food: "either",
    flags: [],
    citations: [
      pubmed("25636220", "MCT versus LCT and body composition — meta-analysis", "Modest reduction in body weight"),
    ],
    buyKeys: [],
  },
  {
    slug: "chromium",
    name: "Chromium Picolinate",
    category: "mineral",
    summary: "Marketed for blood sugar and cravings; trials keep coming back empty.",
    verdict:
      "Deficiency is essentially unheard of on a normal diet, and supplementation has not reliably improved glucose control or body weight in people who are not deficient. Harmless, pointless.",
    evidence: "weak",
    evidenceNote:
      "Cochrane found no reliable evidence that chromium improves glycaemic control in type 2 diabetes. Weight loss meta-analyses show differences under a kilogram, within the range explained by publication bias. The picolinate form has drawn some theoretical DNA-damage concerns in vitro, which have not been borne out clinically.",
    dose: { low: 35, high: 200, unit: "mcg", typical: 200 },
    timing: "with-meal",
    timingNote: "With food.",
    food: "better",
    contributes: { chromium: 1 },
    flags: ["mineral", "glucose-lowering"],
    citations: [
      ods("Chromium", "Chromium", "Requirement, deficiency rarity"),
      pubmed("23979591", "Chromium for type 2 diabetes — Cochrane review", "No reliable glycaemic benefit"),
    ],
    buyKeys: [],
  },
  {
    slug: "chondroitin",
    name: "Chondroitin",
    category: "joint",
    summary: "The other half of the glucosamine tablet, with the same disappointing trial.",
    verdict:
      "GAIT tested it alone and with glucosamine and found neither beat placebo overall. Later analyses are split along funding lines. Low risk, low expectation.",
    evidence: "weak",
    evidenceNote:
      "The NIH-funded GAIT trial found chondroitin no better than placebo for knee osteoarthritis pain, including in combination with glucosamine. Some European trials of pharmaceutical-grade chondroitin report structural benefit on joint space narrowing, but those used a regulated preparation unlike most supplements, and independent replication is limited.",
    dose: { low: 800, high: 1200, unit: "mg", typical: 1200 },
    timing: "with-meal",
    timingNote: "With food.",
    food: "better",
    flags: ["warfarin-interacting"],
    citations: [
      pubmed("16495392", "GAIT trial (NEJM 2006)", "No benefit over placebo, alone or combined"),
    ],
    buyKeys: [],
  },
  {
    slug: "msm",
    name: "MSM",
    aka: ["Methylsulfonylmethane"],
    category: "joint",
    summary: "A sulphur compound with a handful of small, mostly positive, mostly weak trials.",
    verdict:
      "Cheap and well tolerated, with small trials suggesting modest pain reduction in knee osteoarthritis. Nothing large or independent enough to be confident about.",
    evidence: "limited",
    evidenceNote:
      "Several randomised trials of 50–100 participants report reductions in pain and stiffness over 12 weeks at 3–6 g daily. Sample sizes are small, blinding is imperfect given the taste, and no large independent trial has been run. The safety record is good.",
    dose: { low: 1500, high: 6000, unit: "mg", typical: 3000 },
    timing: "split",
    timingNote: "Split into two doses with food.",
    food: "better",
    flags: [],
    citations: [
      pubmed("16309928", "MSM in knee osteoarthritis — randomised controlled trial", "Reduced pain and physical function impairment"),
    ],
    buyKeys: [],
  },
];

export const BY_SLUG: Record<string, Supplement> = Object.fromEntries(
  SUPPLEMENTS.map((s) => [s.slug, s])
);

export const CATEGORY_LABELS: Record<string, string> = {
  vitamin: "Vitamins",
  mineral: "Minerals",
  omega: "Omega-3",
  "amino-acid": "Amino acids",
  herb: "Herbs & botanicals",
  performance: "Performance",
  sleep: "Sleep & mood",
  joint: "Joints & skin",
  gut: "Gut health",
  other: "Other",
};
