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
    reviewed: "2026-12-26",
    search: {
      title: "Recommended daily dose of vitamin D3 (with calculator)",
      description:
        "Most adults need 600 IU a day. Add up your multivitamin, D3 pill and anything else to see if your own total is too low, fine or over the 4,000 IU limit.",
    },
    daily: {
      question: "How much vitamin D3 should you take per day?",
      answer:
        "The recommended amount is 600 IU (15 mcg) a day for adults up to age 70, and 800 IU (20 mcg) after that. The upper limit for adults is 4,000 IU (100 mcg) a day unless a doctor is checking your blood levels.",
      table: {
        headers: ["Age", "Daily amount", "Upper limit"],
        rows: [
          ["0–6 months", "400 IU (10 mcg)", "1,000 IU"],
          ["7–12 months", "400 IU (10 mcg)", "1,500 IU"],
          ["1–3 years", "600 IU (15 mcg)", "2,500 IU"],
          ["4–8 years", "600 IU (15 mcg)", "3,000 IU"],
          ["9–18 years", "600 IU (15 mcg)", "4,000 IU"],
          ["19–70 years", "600 IU (15 mcg)", "4,000 IU"],
          ["71 and older", "800 IU (20 mcg)", "4,000 IU"],
          ["Pregnant or breastfeeding", "600 IU (15 mcg)", "4,000 IU"],
        ],
      },
      note:
        "The amounts are the same for vitamin D2 and D3. These are the US amounts from the NIH fact sheet, and they count food and supplements together. The 1,000–4,000 IU supplement dose on this page is for people who run low, not what everyone needs.",
    },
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
    sideEffects:
      "Too much vitamin D raises blood calcium. 4,000 IU a day is the upper limit used here without blood tests. Supplementation has not been shown to prevent cancer or cardiovascular disease in people who are already replete.",
    related: ["vitamin-k2", "magnesium-glycinate", "calcium"],
    citations: [
      ods("VitaminD", "Vitamin D", "Upper limit, deficiency thresholds, forms"),
      pubmed("30415629", "VITAL trial (NEJM 2019) — Vitamin D and Omega-3", "No reduction in cancer or CVD in replete adults"),
      pubmed("25441954", "Dietary fat and vitamin D3 absorption — trial (2015)", "Absorption was higher with a fat-containing meal"),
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
    reviewed: "2026-12-26",
    search: {
      title: "How much vitamin K2 per day? Dose guide and calculator",
      description:
        "No official daily amount exists for vitamin K2. Most MK-7 supplements use 90 to 200 mcg. See the vitamin K amounts by age, and who should avoid K2.",
    },
    daily: {
      question: "How much vitamin K2 should you take per day?",
      answer:
        "There is no official daily amount for vitamin K2. MK-7 supplements usually provide 90 to 200 mcg a day. The US target for all vitamin K is 120 mcg a day for men and 90 mcg for women.",
      table: {
        headers: ["Age", "All vitamin K per day"],
        rows: [
          ["0–6 months", "2 mcg"],
          ["7–12 months", "2.5 mcg"],
          ["1–3 years", "30 mcg"],
          ["4–8 years", "55 mcg"],
          ["9–13 years", "60 mcg"],
          ["14–18 years", "75 mcg"],
          ["19 and older", "120 mcg (men), 90 mcg (women)"],
        ],
      },
      note:
        "These are the US amounts from the NIH fact sheet. They cover K1 and K2 together, and most people’s intake is K1 from green vegetables. No upper limit has been set. Do not take K2 with warfarin unless your prescriber is managing the dose.",
    },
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
    sideEffects:
      "The important risk is not toxicity. Vitamin K opposes warfarin and can move the INR. Do not add it if you take warfarin unless the prescriber is managing the dose.",
    related: ["vitamin-d3", "magnesium-glycinate"],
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
    reviewed: "2026-12-26",
    search: {
      title: "Recommended daily dose of vitamin B12 (with calculator)",
      description:
        "Adults need 2.4 mcg a day, yet most pills contain 500 to 1,000 mcg. Add up the B12 in everything you take, and see if you need that extra pill at all.",
    },
    daily: {
      question: "How much vitamin B12 do you need per day?",
      answer:
        "Adults need 2.4 mcg of vitamin B12 a day, or 2.6 mcg in pregnancy and 2.8 mcg while breastfeeding. Supplements often contain 500 to 1,000 mcg because the body absorbs only a small share of a large dose.",
      table: {
        headers: ["Age", "Daily amount"],
        rows: [
          ["0–6 months", "0.4 mcg"],
          ["7–12 months", "0.5 mcg"],
          ["1–3 years", "0.9 mcg"],
          ["4–8 years", "1.2 mcg"],
          ["9–13 years", "1.8 mcg"],
          ["14 and older", "2.4 mcg"],
          ["Pregnant", "2.6 mcg"],
          ["Breastfeeding", "2.8 mcg"],
        ],
      },
      note:
        "No upper limit has been set, because high doses have not been shown to cause harm. These are the US amounts from the NIH fact sheet, and they count food and supplements together. The 250–1,000 mcg supplement dose on this page is for people who absorb B12 poorly or eat little of it.",
    },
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
      pubmed("20488910", "de Jager — metformin and vitamin B12, randomised trial (BMJ 2010)", "Long-term metformin raised the risk of B12 deficiency"),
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
    search: {
      title: "How much folate per day? Dose, limit and calculator",
      description:
        "Adults need 400 mcg DFE of folate a day, and 600 in pregnancy. Type in what your label says to see if it is too little, enough or too much.",
    },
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
    search: {
      title: "How much vitamin C per day? Dose, limit and calculator",
      description:
        "Men need 90 mg of vitamin C a day and women need 75 mg. The upper limit is 2,000 mg. Type in what you take to see if it is too much.",
    },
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
    search: {
      title: "How much vitamin E is too much? Limit and calculator",
      description:
        "Adults need 15 mg of vitamin E a day. Many pills contain 400 IU, a dose linked to harm in a large trial. Type in what you take to check it.",
    },
    dose: { low: 15, high: 268, unit: "mg", typical: 15, note: "268 mg ≈ 400 IU natural — the dose associated with harm" },
    timing: "with-meal",
    timingNote: "Fat-soluble.",
    food: "required",
    fatSoluble: true,
    contributes: { "vitamin-e": 1 },
    flags: ["fat-soluble", "antiplatelet"],
    citations: [
      ods("VitaminE", "Vitamin E", "UL, bleeding risk"),
      pubmed("21990298", "SELECT trial (JAMA 2011)", "17% increase in prostate cancer at 400 IU/day"),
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
    reviewed: "2026-12-26",
    search: {
      title: "How much vitamin A per day? Dose, limit and calculator",
      description:
        "Men need 900 mcg of vitamin A a day and women need 700 mcg. More than 3,000 mcg of retinol a day is unsafe, above all in pregnancy. See the chart by age.",
    },
    daily: {
      question: "How much vitamin A do you need per day?",
      answer:
        "Men need 900 mcg RAE of vitamin A a day and women need 700 mcg. The upper limit for adults is 3,000 mcg a day of preformed vitamin A (retinol). Going over it in early pregnancy can cause birth defects.",
      table: {
        headers: ["Age", "Daily amount (RAE)", "Upper limit (retinol)"],
        rows: [
          ["0–6 months", "400 mcg", "600 mcg"],
          ["7–12 months", "500 mcg", "600 mcg"],
          ["1–3 years", "300 mcg", "600 mcg"],
          ["4–8 years", "400 mcg", "900 mcg"],
          ["9–13 years", "600 mcg", "1,700 mcg"],
          ["14–18 years", "900 mcg (boys), 700 mcg (girls)", "2,800 mcg"],
          ["19 and older", "900 mcg (men), 700 mcg (women)", "3,000 mcg"],
          ["Pregnant, 19 and older", "770 mcg", "3,000 mcg"],
          ["Breastfeeding, 19 and older", "1,300 mcg", "3,000 mcg"],
        ],
      },
      note:
        "These are the US amounts from the NIH fact sheet. The daily amount counts food and supplements together. The upper limit covers retinol only, not the beta-carotene in vegetables.",
    },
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
    search: {
      title: "How much vitamin B6 is too much? Limit and calculator",
      description:
        "Most adults need 1.3 mg of vitamin B6 a day. High doses over a long time can damage nerves. Type in what you take to see if it is too much.",
    },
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
      "Roughly half of US adults consume less magnesium than the estimated requirement. Supplementation lowers blood pressure by about 2 mmHg on average, modestly improves sleep latency in older adults, and helps nocturnal cramps in some. The glycinate form matters mainly for tolerability — organic salts are better absorbed than oxide.",
    search: {
      title: "Magnesium glycinate dosage: daily limit and calculator",
      description:
        "The limit for magnesium from supplements is 350 mg a day. Type in what you take to see if it is too much, and learn which number on the label to use.",
    },
    dose: { low: 100, high: 350, unit: "mg", typical: 200, note: "Elemental magnesium, not the weight of the compound" },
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
    sideEffects:
      "The usual problem is diarrhoea, which is why the adult upper limit for magnesium from supplements is 350 mg a day. Oxide is the worst offender; citrate can loosen stools too. Separate supplemental magnesium from thyroid medication and from tetracycline or quinolone antibiotics.",
    related: ["vitamin-d3", "vitamin-k2", "calcium"],
    citations: [
      ods("Magnesium", "Magnesium", "Intake gap, UL of 350 mg from supplements, absorption by form"),
      pubmed("27402922", "Magnesium and blood pressure — meta-analysis (Hypertension 2016)", "About 2 mmHg lower systolic and diastolic pressure"),
      pubmed("11794633", "Firoz and Graber — bioavailability of US magnesium preparations", "Oxide about 4% fractional absorption; glycinate was not tested"),
      pubmed("2407766", "Lindberg — magnesium citrate versus oxide", "Citrate more bioavailable than oxide"),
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
    reviewed: "2026-12-26",
    search: {
      title: "Zinc supplementation: daily dose, limit and calculator",
      description:
        "Men need 11 mg a day and women need 8 mg. Add up your multivitamin, zinc pill and lozenges to see if your own total is over the 40 mg adult limit.",
    },
    daily: {
      question: "How much zinc should you take per day?",
      answer:
        "Men need 11 mg of zinc a day and women need 8 mg. The upper limit for adults is 40 mg a day from food and supplements together. Staying above it for months can cause copper deficiency.",
      table: {
        headers: ["Age", "Daily amount", "Upper limit"],
        rows: [
          ["0–6 months", "2 mg", "4 mg"],
          ["7–12 months", "3 mg", "5 mg"],
          ["1–3 years", "3 mg", "7 mg"],
          ["4–8 years", "5 mg", "12 mg"],
          ["9–13 years", "8 mg", "23 mg"],
          ["14–18 years", "11 mg (boys), 9 mg (girls)", "34 mg"],
          ["19 and older", "11 mg (men), 8 mg (women)", "40 mg"],
          ["Pregnant, 19 and older", "11 mg", "40 mg"],
          ["Breastfeeding, 19 and older", "12 mg", "40 mg"],
        ],
      },
      note:
        "These are the US amounts from the NIH fact sheet, and they count food and supplements together. Zinc lozenges for a cold go over the limit on purpose, for less than a week. See [zinc for colds](/guides/zinc-for-colds).",
    },
    dose: { low: 8, high: 40, unit: "mg", typical: 15, note: "Elemental zinc. Cold treatment uses 75+ mg as lozenges for under a week" },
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
    search: {
      title: "How much iron per day? Dose, limit and calculator",
      description:
        "Women up to age 50 need 18 mg of iron a day, and men need 8 mg. The upper limit is 45 mg. Type in what you take to see if it is too much.",
    },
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
      pubmed("29032957", "Stoffel — consecutive versus alternate-day iron (Lancet Haematology 2017)", "Alternate-day dosing improves fractional absorption"),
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
    reviewed: "2026-12-26",
    search: {
      title: "How much calcium per day? Chart and calculator",
      description:
        "Most adults need 1,000 mg of calcium a day. Women over 50 and everyone over 70 need 1,200 mg. See the amounts by age, the limits, and how to split a dose.",
    },
    daily: {
      question: "How much calcium do you need per day?",
      answer:
        "Most adults need 1,000 mg of calcium a day. Women over 50 and everyone over 70 need 1,200 mg. Food counts toward that total, so a supplement only needs to cover what your diet is missing.",
      table: {
        headers: ["Age", "Daily amount", "Upper limit"],
        rows: [
          ["0–6 months", "200 mg", "1,000 mg"],
          ["7–12 months", "260 mg", "1,500 mg"],
          ["1–3 years", "700 mg", "2,500 mg"],
          ["4–8 years", "1,000 mg", "2,500 mg"],
          ["9–18 years", "1,300 mg", "3,000 mg"],
          ["19–50 years", "1,000 mg", "2,500 mg"],
          ["51–70 years", "1,000 mg (men), 1,200 mg (women)", "2,000 mg"],
          ["71 and older", "1,200 mg", "2,000 mg"],
        ],
      },
      note:
        "These are the US amounts from the NIH fact sheet, and they count food and supplements together. Adults who are pregnant or breastfeeding need the same amount as other adults their age. Take no more than 500 mg from a supplement at one time, because absorption drops above that.",
    },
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
    search: {
      title: "How much selenium is too much? Limit and calculator",
      description:
        "Adults need 55 mcg of selenium a day, and the upper limit is 400 mcg. Type in what you take to see if it is too much.",
    },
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
    search: {
      title: "How much iodine per day? Dose, limit and calculator",
      description:
        "Adults need 150 mcg of iodine a day, and more in pregnancy. The upper limit is 1,100 mcg. Type in what you take to see if it is too much.",
    },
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
    search: {
      title: "How much copper per day? Dose, limit and calculator",
      description:
        "Adults need 0.9 mg of copper a day, and the upper limit is 10 mg. Type in what you take to see if it is too little, enough or too much.",
    },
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
    sideEffects:
      "High doses raise the risk of atrial fibrillation. High-dose omega-3 can add to the effect of warfarin and other anticoagulants. Fishy burps are common and usually improve when the capsule is taken with a meal.",
    related: ["krill-oil", "algae-oil", "flaxseed-oil"],
    citations: [
      ods("Omega3FattyAcids", "Omega-3 Fatty Acids", "Dosing, safety, EPA/DHA content"),
      pubmed("30415628", "REDUCE-IT (NEJM 2019)", "25% relative risk reduction with 4 g icosapent ethyl"),
      pubmed("34612056", "Omega-3 and atrial fibrillation — meta-analysis (Circulation 2021)", "Risk rose with dose"),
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
    sideEffects:
      "Large loading doses upset some stomachs; 5 g a day does not need a loading week. Creatine raises serum creatinine, a blood marker, without the kidney-function trials showing harm in healthy people. A 2009 study reported a higher DHT level and did not measure hair; a 2025 trial that measured hair found no difference from placebo.",
    citations: [
      pubmed("28615996", "ISSN position stand: creatine supplementation", "Efficacy, dosing, safety review"),
      pubmed("42035842", "Creatine and kidney function — meta-analysis of randomised trials (2026)", "Creatinine rises slightly; no significant change in eGFR or urea"),
      pubmed("19741313", "van der Merwe — creatine and DHT in rugby players", "Small study; DHT rose, hair was not measured"),
      pubmed("40265319", "12-week trial of creatine and hair follicle measures", "No difference versus placebo in DHT or hair measures"),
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
    reviewed: "2026-12-26",
    search: {
      title: "Melatonin dosage for adults: chart and calculator",
      description:
        "Most adults should start with 0.5 to 1 mg. Add up your sleep gummy, pills and blends to see how your own total compares with the doses that worked in trials.",
    },
    daily: {
      question: "How much melatonin should an adult take?",
      answer:
        "Most adults should start with 0.5 to 1 mg of melatonin, and the usual range is 0.3 to 3 mg. In a 2024 analysis of 26 trials, the effect on sleep peaked at 4 mg a day, so a 10 mg pill is unlikely to work better.",
      table: {
        headers: ["Reason", "Adult dose", "When to take it"],
        rows: [
          ["Moving your body clock earlier", "0.5–1 mg", "Several hours before you currently fall asleep"],
          ["Falling asleep, short term", "2 mg slow-release (NHS)", "1 to 2 hours before bed"],
          ["Jet lag", "3 mg, or up to 6 mg if needed (NHS)", "At your normal bedtime after you arrive, for up to 5 days"],
        ],
      },
      note:
        "The two NHS rows are the UK health service’s doses for melatonin medicines, which are prescribed there. This chart is for adults only. For more on timing, see [how much melatonin to take](/guides/how-much-melatonin).",
    },
    dose: { low: 0.3, high: 3, unit: "mg", typical: 0.5, note: "Products sold at 5–10 mg are well above the trial-effective dose" },
    timing: "evening",
    timingNote:
      "For phase-shifting, take it 4–6 hours before your current sleep onset. For jet lag, at target bedtime in the new zone. Taking it at bedtime treats it as a sedative, which it mostly is not.",
    food: "either",
    contributes: { melatonin: 1 },
    flags: ["sedative", "hormone"],
    sideEffects:
      "Doses of 5–10 mg are above the amount that shifts the body clock and are more likely to cause next-day grogginess. The American Academy of Sleep Medicine suggests not using melatonin as a treatment for chronic insomnia in adults. The dose on this page is for adults.",
    related: ["magnesium-glycinate", "glycine", "valerian"],
    citations: [
      nccih("melatonin-what-you-need-to-know", "Melatonin: What You Need To Know", "Dosing, jet lag, safety"),
      pubmed("23691095", "Meta-analysis of melatonin for primary sleep disorders", "~7 min reduction in sleep latency"),
      pubmed("38888087", "Melatonin dose and timing — dose-response meta-analysis (2024)", "Effect on sleep peaked at 4 mg a day"),
      { label: "NHS — How and when to take melatonin", url: "https://www.nhs.uk/medicines/melatonin/how-and-when-to-take-melatonin/", supports: "Doses for short-term sleep problems and jet lag" },
      pubmed("27998379", "AASM guideline — pharmacologic treatment of chronic insomnia", "Weak suggestion against melatonin for adult insomnia"),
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
    sideEffects:
      "Liver injury has been reported often enough that regulators have warned about it. It can raise thyroid hormone. Stop if you feel unwell, and do not combine it with other products that stress the liver.",
    related: ["rhodiola", "l-theanine"],
    citations: [
      nccih("ashwagandha", "Ashwagandha", "Evidence summary and liver safety warning"),
      pubmed("31991029", "Ashwagandha-induced liver injury — case series (2020)", "Five cases with jaundice, 2 to 12 weeks after starting"),
      pubmed("36017529", "Ashwagandha for anxiety and stress — meta-analysis (2022)", "Lower anxiety and stress scores; low certainty"),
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
    reviewed: "2026-12-26",
    search: {
      title: "St John’s wort: does it work, and is it safe?",
      description:
        "St John’s wort can ease mild depression, but it can also make birth control, blood thinners and other medicines fail. See the dose and what not to mix it with.",
    },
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
      "Do not expect much for knee arthritis. A 2026 Cochrane review found little to no difference in pain compared with placebo. If you still try it, choose an enhanced formulation, and remember that piperine also raises the blood levels of other medications.",
    evidence: "limited",
    evidenceNote:
      "Plain curcumin has oral bioavailability close to nothing, which is why it has been called a 'pan-assay interference compound' and why much of the in-vitro literature does not translate. A 2026 Cochrane review of knee osteoarthritis pooled four placebo-controlled trials and found pain only 0.7 points lower on a 10-point scale, less than the 1.5 points it counted as meaningful. Some earlier head-to-head trials found results similar to ibuprofen. Piperine increases curcumin absorption roughly twentyfold, and does the same to many drugs.",
    reviewed: "2026-12-26",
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
      pubmed("43051256", "Cochrane — turmeric for osteoarthritis (2026)", "Little to no difference in pain or function compared with placebo"),
      pubmed("27533649", "Curcumin for knee osteoarthritis — meta-analysis", "Pain reduction comparable to NSAIDs in earlier trials"),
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
    sideEffects:
      "Stomach upset is common. It lowers blood glucose and inhibits CYP3A4 and CYP2D6, so it can change the levels of many medicines. Do not combine it with diabetes drugs unless a clinician is supervising, and do not use it instead of prescribed treatment.",
    related: ["myo-inositol"],
    citations: [
      pubmed("25498346", "Berberine for type 2 diabetes — meta-analysis", "Comparable glycaemic effect to metformin; trial quality variable"),
      pubmed("39640489", "Berberine alone or combined for type 2 diabetes — 50-study meta-analysis", "About 0.59 mmol/L lower fasting glucose when used alone"),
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
      "Do not take it alongside a prescription statin — that is double-dosing. Monacolin K content varied more than sixtyfold across 28 US brands in one study, so you cannot know your dose.",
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
      pubmed("28641460", "Red yeast rice strength — 28 US brands tested (2017)", "Monacolin K varied more than 60-fold between products"),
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
      "Lowers systolic pressure by several mmHg in people with hypertension. Worth knowing it affects platelets if you are already on fish oil or aspirin.",
    evidence: "limited",
    evidenceNote:
      "Meta-analyses show systolic reductions of roughly 5 mmHg across all trials and 8 to 9 mmHg in people with hypertension. Garlic inhibits platelet aggregation, and notably induces the metabolism of saquinavir, substantially reducing its levels.",
    dose: { low: 600, high: 1200, unit: "mg", typical: 600 },
    timing: "with-meal",
    timingNote: "With food.",
    food: "better",
    flags: ["antiplatelet", "blood-pressure-lowering"],
    citations: [
      pubmed("26764326", "Ried — garlic, blood pressure, and cholesterol meta-analysis (2016)", "Lower blood pressure in people with hypertension"),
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
      "The CAMUS trial escalated to three times the standard dose and found no improvement over placebo in lower urinary tract symptoms. A 2023 Cochrane review reached the same conclusion. Earlier positive results came largely from smaller, lower-quality studies.",
    dose: { low: 160, high: 320, unit: "mg", typical: 320 },
    timing: "with-meal",
    timingNote: "With food.",
    food: "better",
    flags: ["antiplatelet-mild", "hormonal"],
    citations: [
      pubmed("21954478", "CAMUS trial (JAMA 2011)", "No benefit over placebo at escalating doses"),
      pubmed("37345871", "Cochrane — Serenoa repens for enlarged prostate (2023)", "Little to no benefit for urinary symptoms"),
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
      pubmed("17943794", "Cochrane — milk thistle for liver diseases (2007)", "No significant effect on mortality or histology"),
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
      pubmed("22643043", "Rhodiola rosea for physical and mental fatigue — systematic review (2012)", "Contradictory results; high or unclear risk of bias"),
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
      "Digested like other protein. The skin results depend on who paid for the trial.",
    verdict:
      "Industry-funded trials report small skin benefits that did not hold up in independent or high-quality trials. Joint evidence is weaker. It is an incomplete protein — do not count it toward your protein target.",
    evidence: "limited",
    evidenceNote:
      "Collagen is broken down to amino acids and di/tripeptides during digestion; the proposed mechanism is that specific peptides like prolyl-hydroxyproline survive and signal fibroblasts. A meta-analysis reported small gains in skin hydration and elasticity, with most trials funded by manufacturers. A 2025 meta-analysis of 23 trials found those gains were not present in the independent trials or in the high-quality subset. Collagen lacks tryptophan and is low in essential amino acids generally.",
    sideEffects:
      "The reason to skip it is the evidence, not a dramatic safety signal: skin results have not held up in independent and high-quality trials, and it is an incomplete protein.",
    dose: { low: 2.5, high: 15, unit: "g", typical: 10 },
    timing: "anytime",
    timingNote: "No constraint. Some trials pair it with vitamin C.",
    food: "either",
    flags: ["protein"],
    citations: [
      pubmed("33742704", "Collagen peptides and skin ageing — meta-analysis", "Small improvements in hydration and elasticity, mostly manufacturer-funded"),
      pubmed("40324552", "Collagen supplements and skin ageing, by funding and quality", "No effect in independent or high-quality trials"),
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
      pubmed("31039287", "Cochrane — probiotics for antibiotic-associated diarrhoea in children (2019)", "Moderate benefit for prevention, strongest for specific strains"),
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
      pubmed("30239559", "Psyllium and LDL cholesterol — meta-analysis (2018)", "Lower LDL cholesterol in randomised trials"),
      pubmed("35816465", "Fibre supplements for chronic constipation — meta-analysis (2022)", "Psyllium improved constipation; more than 10 g a day worked best"),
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
      pubmed("25957927", "N-acetylcysteine in psychiatry and neurology — systematic review (2015)", "Mixed results across conditions"),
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
      pubmed("17065669", "SYDNEY 2 trial — oral alpha-lipoic acid in diabetic neuropathy (2006)", "Symptom improvement at 600 mg over 5 weeks"),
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
    search: {
      title: "How much biotin per day? Dose guide and calculator",
      description:
        "Adults need only 30 mcg of biotin a day, but hair pills often contain 5,000 mcg or more, which can make blood tests wrong. Check your dose here.",
    },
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
    reviewed: "2026-12-26",
    search: {
      title: "How much niacin per day? Safe limit and calculator",
      description:
        "Men need 16 mg of niacin a day and women need 14 mg. The adult limit from supplements is 35 mg, far below a 500 mg pill. See the amounts by age.",
    },
    daily: {
      question: "How much niacin do you need per day?",
      answer:
        "Men need 16 mg of niacin a day and women need 14 mg. The upper limit for adults is 35 mg a day from supplements. A 500 mg niacin pill is far above that and should only be taken under a doctor’s care.",
      table: {
        headers: ["Age", "Daily amount", "Upper limit from supplements"],
        rows: [
          ["0–6 months", "2 mg", "Not set"],
          ["7–12 months", "4 mg", "Not set"],
          ["1–3 years", "6 mg", "10 mg"],
          ["4–8 years", "8 mg", "15 mg"],
          ["9–13 years", "12 mg", "20 mg"],
          ["14–18 years", "16 mg (boys), 14 mg (girls)", "30 mg"],
          ["19 and older", "16 mg (men), 14 mg (women)", "35 mg"],
          ["Pregnant", "18 mg", "30 mg to age 18, then 35 mg"],
          ["Breastfeeding", "17 mg", "30 mg to age 18, then 35 mg"],
        ],
      },
      note:
        "These are the US amounts from the NIH fact sheet, in niacin equivalents. The daily amount counts food and supplements together, and most people reach it from food.",
    },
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
      "A 2024 meta-analysis found SAMe better than placebo for depression and not clearly different from antidepressants, but adding it to an antidepressant gave no clear benefit. A 2016 Cochrane review rated the evidence as low quality and would not draw a firm conclusion. The caveats are substantial: trials are mostly short, many used injections rather than tablets, oral SAMe is unstable and poorly absorbed, and it is expensive. It has precipitated mania in people with undiagnosed bipolar disorder.",
    dose: { low: 400, high: 1600, unit: "mg", typical: 800, note: "Enteric-coated only; plain SAMe degrades" },
    timing: "empty-stomach",
    timingNote:
      "Fasted, and in the morning — it is activating and disrupts sleep for many people.",
    food: "empty",
    flags: ["serotonergic", "monoamine-active"],
    citations: [
      pubmed("38423354", "SAMe for depression — meta-analysis (2024)", "Better than placebo alone; no clear gain when added to antidepressants"),
      pubmed("27727432", "Cochrane — SAMe for depression in adults (2016)", "Low-quality evidence; no firm conclusion"),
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
      pubmed("32625874", "EFSA scientific opinion on green tea catechins (2018)", "Liver signal at 800 mg or more of EGCG a day from supplements"),
      pubmed("23235664", "Cochrane — green tea for weight loss (2012)", "Small, not clinically important"),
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
    reviewed: "2026-12-26",
    search: {
      title: "Black cohosh for hot flashes: does it work?",
      description:
        "Trials of black cohosh for hot flashes disagree, and several countries require a liver warning on the label. See the evidence, the usual dose, and the risks.",
    },
    dose: { low: 20, high: 80, unit: "mg", typical: 40, note: "Standardised extract" },
    timing: "anytime",
    timingNote: "No constraint. Stop at any sign of jaundice, dark urine or unexplained fatigue.",
    food: "better",
    flags: ["hepatotoxic-risk", "hormonal"],
    citations: [
      pubmed("22972105", "Cochrane — black cohosh for menopausal symptoms (2012)", "Insufficient evidence of benefit"),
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
      pubmed("34400337", "Garcinia cambogia liver injury — US DILIN cases (2022)", "Moderate to severe liver injury, including one death"),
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
      pubmed("17050889", "DHEA in elderly women and men — randomised trial (NEJM 2006)", "No benefit on body composition or quality of life"),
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
      pubmed("24819981", "Resveratrol levels and mortality in older adults (JAMA Intern Med 2014)", "No association with mortality, cancer or cardiovascular disease"),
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
      pubmed("23563705", "L-carnitine, gut bacteria, and atherosclerosis (Nat Med 2013)", "TMAO pathway"),
      pubmed("27335245", "Carnitine and weight loss — meta-analysis (2016)", "About 1.3 kg lost versus control, shrinking over time"),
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
    summary: "Marketed for blood sugar and cravings; the trials conflict and the benefit is unproven.",
    verdict:
      "Deficiency is essentially unheard of on a normal diet, and supplementation has not reliably improved glucose control or body weight. Some diabetes trials look positive, but they disagree too much to justify buying it.",
    evidence: "weak",
    evidenceNote:
      "A 2020 meta-analysis of 28 trials found lower HbA1c and fasting glucose in people with type 2 diabetes who took chromium, but the results differed so widely between trials that the average is hard to trust. For weight, a 2013 Cochrane review found a difference of about 1 kg from low-quality evidence and could not reach a firm conclusion. The picolinate form has drawn some theoretical DNA-damage concerns in vitro, which have not been borne out clinically.",
    reviewed: "2026-12-26",
    search: {
      title: "How much chromium per day? Dose and calculator",
      description:
        "Men need about 35 mcg of chromium a day and women about 25 mcg. Many pills contain 200 mcg. See the amounts by age, and whether taking more does anything.",
    },
    daily: {
      question: "How much chromium do you need per day?",
      answer:
        "The US target is 35 mcg of chromium a day for men up to age 50 and 25 mcg for women, and slightly less after that. Many supplements contain 200 mcg, but the trials do not show a reliable benefit from the extra.",
      table: {
        headers: ["Age", "Daily amount"],
        rows: [
          ["0–6 months", "0.2 mcg"],
          ["7–12 months", "5.5 mcg"],
          ["1–3 years", "11 mcg"],
          ["4–8 years", "15 mcg"],
          ["9–13 years", "25 mcg (boys), 21 mcg (girls)"],
          ["14–18 years", "35 mcg (boys), 24 mcg (girls)"],
          ["19–50 years", "35 mcg (men), 25 mcg (women)"],
          ["51 and older", "30 mcg (men), 20 mcg (women)"],
          ["Pregnant, 19 and older", "30 mcg"],
          ["Breastfeeding, 19 and older", "45 mcg"],
        ],
      },
      note:
        "These are the US amounts from the NIH fact sheet, and most people reach them from food. No upper limit has been set, but people with kidney or liver disease should be careful with high doses.",
    },
    dose: { low: 35, high: 200, unit: "mcg", typical: 200 },
    timing: "with-meal",
    timingNote: "With food.",
    food: "better",
    contributes: { chromium: 1 },
    flags: ["mineral", "glucose-lowering"],
    citations: [
      ods("Chromium", "Chromium", "Requirement, deficiency rarity"),
      pubmed("32730903", "Chromium and blood sugar in type 2 diabetes — meta-analysis (2020)", "Lower HbA1c on average, with extreme differences between trials"),
      pubmed("24293292", "Cochrane — chromium picolinate for overweight or obesity (2013)", "About 1 kg difference; low-quality evidence"),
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

  {
    slug: "b-complex",
    name: "B-Complex",
    category: "vitamin",
    summary: "Eight B vitamins at once, two of which you can genuinely overdo.",
    verdict:
      "Only useful if you have a reason — vegan diet, metformin, heavy drinking, pregnancy. The thing to check is the B6: products carrying 50–100 mg are common, and that is where nerve damage cases come from, especially stacked with another product.",
    evidence: "limited",
    evidenceNote:
      "Correcting a B vitamin deficiency works. Supplementing people who are replete has not improved cognition, mood or cardiovascular outcomes in large trials. B-complexes are also the most common hidden source of high-dose B6 and niacin in a stack.",
    dose: { low: 1, high: 1, unit: "serving", typical: 1 },
    timing: "morning",
    timingNote: "Morning with food. Bright yellow urine is riboflavin and is harmless.",
    food: "better",
    fixedContribution: { thiamin: 50, riboflavin: 50, niacin: 50, "vitamin-b6": 50, folate: 400, "vitamin-b12": 50, biotin: 50, "pantothenic-acid": 50 },
    flags: ["b-vitamin"],
    citations: [ods("VitaminB6", "Vitamin B6", "UL and neuropathy risk from stacked sources")],
    buyKeys: [],
  },
  {
    slug: "pantothenic-acid",
    name: "Pantothenic Acid (B5)",
    category: "vitamin",
    summary: "Deficiency is so rare it has mostly been produced deliberately in experiments.",
    verdict: "No reason to supplement it alone. It is in food, in your multivitamin, and in every B-complex.",
    evidence: "weak",
    evidenceNote:
      "Pantothenic acid is ubiquitous in food — the name comes from the Greek for 'from everywhere'. Isolated deficiency is essentially unknown outside of starvation. High-dose use for acne rests on one small unblinded trial.",
    search: {
      title: "Pantothenic acid (B5): daily dose and calculator",
      description:
        "Adults need 5 mg of vitamin B5 a day, and most people get it from food. Type in what you take to see how it compares.",
    },
    dose: { low: 5, high: 10, unit: "mg", typical: 5 },
    timing: "anytime",
    timingNote: "No constraint.",
    food: "either",
    contributes: { "pantothenic-acid": 1 },
    flags: ["b-vitamin"],
    citations: [ods("PantothenicAcid", "Pantothenic Acid", "Requirement and deficiency rarity")],
    buyKeys: [],
  },
  {
    slug: "boron",
    name: "Boron",
    category: "mineral",
    summary: "A trace mineral with a testosterone claim built on very little.",
    verdict:
      "The hormonal claims come from a handful of tiny studies, several in fewer than a dozen men. Not dangerous below the 20 mg upper limit, not demonstrated either.",
    evidence: "weak",
    evidenceNote:
      "Boron influences calcium and magnesium metabolism and may affect sex hormone binding globulin, but the human literature is a scattering of small, short studies with inconsistent results. There is no established requirement.",
    search: {
      title: "How much boron is safe per day? Limit and calculator",
      description:
        "There is no official daily amount for boron, but there is an upper limit of 20 mg for adults. Type in what you take to check it.",
    },
    dose: { low: 3, high: 10, unit: "mg", typical: 3, note: "Upper limit is 20 mg/day" },
    timing: "with-meal",
    timingNote: "With food.",
    food: "better",
    flags: ["mineral"],
    citations: [{ label: "NIH ODS — Boron", url: "https://ods.od.nih.gov/factsheets/Boron-HealthProfessional/", supports: "Upper limit and absence of established requirement" }],
    buyKeys: [],
  },
  {
    slug: "manganese",
    name: "Manganese",
    category: "mineral",
    summary: "You already get enough, and the upper limit is closer than you think.",
    verdict:
      "Dietary deficiency is effectively unknown. Excess manganese is neurotoxic — it causes a parkinsonian syndrome in occupational exposure. Do not supplement it deliberately; just check it isn't stacking across your products.",
    evidence: "weak",
    evidenceNote:
      "Manganese is abundant in grains, nuts and tea. The 11 mg upper limit is based on neurological effects, and people with liver disease clear it poorly. Multivitamins commonly contain 2–5 mg, which is already at or above typical requirement.",
    search: {
      title: "How much manganese is too much? Limit and calculator",
      description:
        "Men need 2.3 mg of manganese a day and women need 1.8 mg. The upper limit is 11 mg. Type in what you take to see if it is too much.",
    },
    dose: { low: 1.8, high: 5, unit: "mg", typical: 2 },
    timing: "with-meal",
    timingNote: "With food. Keep away from iron and calcium, which compete with it.",
    food: "better",
    contributes: { manganese: 1 },
    flags: ["mineral"],
    citations: [ods("Manganese", "Manganese", "Upper limit and neurotoxicity")],
    buyKeys: [],
  },
  {
    slug: "silica",
    name: "Silica",
    aka: ["Silicon", "Horsetail extract"],
    category: "other",
    summary: "Sold for hair, skin and nails on almost no human evidence.",
    verdict:
      "One small trial in women with poor hair quality is the usual citation. Horsetail, the common plant source, also contains thiaminase, which degrades vitamin B1.",
    evidence: "weak",
    evidenceNote:
      "Silicon has a plausible role in connective tissue formation. Human supplementation trials are few, small, and mostly industry-funded. There is no established requirement and no deficiency state described in humans.",
    dose: { low: 5, high: 20, unit: "mg", typical: 10 },
    timing: "anytime",
    timingNote: "No constraint.",
    food: "either",
    flags: [],
    citations: [{ label: "NCCIH — Horsetail", url: "https://www.nccih.nih.gov/health/horsetail", supports: "Evidence and thiaminase content" }],
    buyKeys: [],
  },
  {
    slug: "krill-oil",
    name: "Krill Oil",
    category: "omega",
    summary: "Omega-3 in phospholipid form, at a fraction of the dose per capsule and several times the price.",
    verdict:
      "The phospholipid absorption argument is real but modest, and it does not survive the arithmetic: a krill capsule typically holds 60–120 mg of EPA and DHA against 500–1,000 mg in fish oil. You need several to match one. Avoid with shellfish allergy.",
    evidence: "limited",
    evidenceNote:
      "Krill oil delivers omega-3 bound to phospholipids rather than triglycerides, which some trials show is absorbed somewhat more efficiently per gram. No trial has shown krill oil produces better clinical outcomes than an equivalent EPA/DHA dose from fish oil, and cost per gram is far higher.",
    dose: { low: 500, high: 3000, unit: "mg", typical: 1000, note: "Of oil — check the EPA+DHA figure, which is much lower" },
    timing: "with-meal",
    timingNote: "With a meal containing fat.",
    food: "required",
    fatSoluble: true,
    flags: ["antiplatelet", "fat-soluble"],
    related: ["fish-oil", "algae-oil"],
    citations: [ods("Omega3FattyAcids", "Omega-3 Fatty Acids", "Forms and EPA/DHA content by source")],
    buyKeys: [],
  },
  {
    slug: "flaxseed-oil",
    name: "Flaxseed Oil",
    aka: ["Linseed oil", "ALA"],
    category: "omega",
    summary: "Plant omega-3 that your body converts to the useful kind at roughly five percent.",
    verdict:
      "Not a substitute for fish oil. ALA converts to EPA poorly and to DHA barely at all. If you are vegan and want omega-3, algae oil gives you DHA directly.",
    evidence: "limited",
    evidenceNote:
      "Conversion of ALA to EPA is estimated at 5–10%, and to DHA at under 1%, with women converting somewhat better than men. ALA has its own modest cardiovascular associations in cohort studies, but it is not interchangeable with marine omega-3. Flaxseed oil also oxidises quickly and should be refrigerated.",
    dose: { low: 1, high: 10, unit: "g", typical: 5 },
    timing: "with-meal",
    timingNote: "With food. Keep refrigerated — rancid oil is worse than no oil.",
    food: "required",
    fatSoluble: true,
    flags: ["antiplatelet-mild", "fat-soluble"],
    related: ["algae-oil", "fish-oil"],
    citations: [pubmed("16828546", "Conversion of ALA to long-chain omega-3 fatty acids", "Low conversion efficiency to EPA and DHA")],
    buyKeys: [],
  },
  {
    slug: "ginger",
    name: "Ginger",
    aka: ["Zingiber officinale"],
    category: "herb",
    summary: "Genuinely works for nausea. One of the few herbs that does what it says.",
    verdict:
      "Good evidence for pregnancy nausea, post-operative nausea and motion sickness, at doses around 1 g. The osteoarthritis claims are much weaker. Mild antiplatelet effect worth knowing if you stack it.",
    evidence: "moderate",
    evidenceNote:
      "Meta-analyses consistently support ginger for nausea and vomiting of pregnancy, where it is one of the few options with both evidence and a good safety record, and for post-operative nausea. Effects on pain and inflammation are smaller and less consistent.",
    dose: { low: 500, high: 2000, unit: "mg", typical: 1000, note: "Divided doses; 1 g/day is the pregnancy nausea dose" },
    timing: "split",
    timingNote: "Split across the day, with food to avoid heartburn.",
    food: "better",
    flags: ["antiplatelet-mild"],
    citations: [pubmed("24642205", "Ginger for nausea and vomiting of pregnancy — meta-analysis", "Significant symptom improvement")],
    buyKeys: [],
  },
  {
    slug: "peppermint-oil",
    name: "Peppermint Oil",
    category: "gut",
    summary: "One of the best-evidenced treatments for irritable bowel syndrome, if it is enteric-coated.",
    verdict:
      "Real evidence here, and it is recommended in IBS guidelines. The coating matters enormously: uncoated peppermint oil releases in the stomach, causes reflux, and never reaches the bowel where it works.",
    evidence: "moderate",
    evidenceNote:
      "Meta-analyses of randomised trials show enteric-coated peppermint oil significantly improves global IBS symptoms and abdominal pain versus placebo, with a number-needed-to-treat around three to four. It relaxes intestinal smooth muscle via calcium channel blockade. Heartburn is the main side effect and is largely a coating problem.",
    dose: { low: 180, high: 540, unit: "mg", typical: 360, note: "Enteric-coated, divided into 2–3 doses" },
    timing: "split",
    timingNote:
      "30–60 minutes before meals, and never with an antacid or PPI in the same hour — raising stomach pH can dissolve the enteric coating early.",
    food: "empty",
    flags: [],
    citations: [pubmed("30654773", "Peppermint oil for irritable bowel syndrome — meta-analysis (2019)", "Improved global symptoms and abdominal pain")],
    buyKeys: [],
  },
  {
    slug: "prebiotics",
    name: "Prebiotics",
    aka: ["Inulin", "FOS", "GOS"],
    category: "gut",
    summary: "Fibre that feeds gut bacteria. Also the reason you are bloated.",
    verdict:
      "Reasonable evidence for shifting the microbiome and modest benefit in constipation. Start much lower than the label says — inulin at full dose on day one produces memorable bloating, and it is a FODMAP, so it makes IBS worse in many people.",
    evidence: "limited",
    evidenceNote:
      "Inulin and galacto-oligosaccharides reliably increase bifidobacteria. Whether that translates to clinical benefit is less settled outside of constipation and some infant formula work. Fermentable fibres are high-FODMAP by definition, which is why they are specifically excluded on a low-FODMAP diet for IBS.",
    dose: { low: 2, high: 10, unit: "g", typical: 5, note: "Start at 2 g and build over weeks" },
    timing: "anytime",
    timingNote: "With food, building the dose slowly.",
    food: "better",
    flags: ["fibre"],
    citations: [pubmed("28165863", "Prebiotics and gut microbiota — review", "Bifidogenic effect and clinical evidence")],
    buyKeys: [],
  },
  {
    slug: "aloe-vera",
    name: "Aloe Vera (oral)",
    category: "gut",
    summary: "Fine on sunburn. Taken by mouth, the whole-leaf extract is a different and worse proposition.",
    verdict:
      "Topical aloe is harmless and mildly helpful. Oral whole-leaf aloe is a stimulant laxative, and the US National Toxicology Program found clear evidence of carcinogenic activity in rats. The IARC classifies whole-leaf extract as possibly carcinogenic to humans.",
    evidence: "weak",
    evidenceNote:
      "Aloe latex contains anthraquinones, which act as stimulant laxatives and were removed from US over-the-counter laxatives in 2002 for lack of safety data. The NTP two-year study found intestinal tumours in rats fed whole-leaf extract. Decolourised inner-leaf gel carries much less of this concern, but labelling rarely makes the distinction clear.",
    dose: { low: 50, high: 200, unit: "mg", typical: 100, note: "Decolourised inner leaf only; avoid whole-leaf and latex" },
    timing: "evening",
    timingNote: "Not recommended for routine use. Chronic laxative use depletes potassium.",
    food: "either",
    flags: ["absorption-blocker", "laxative"],
    citations: [
      { label: "NTP — Toxicology of Aloe vera whole leaf extract", url: "https://ntp.niehs.nih.gov/publications/reports/tr/500s/tr577", supports: "Clear evidence of carcinogenic activity in rats" },
      nccih("aloevera", "Aloe Vera", "Oral safety and laxative effects"),
    ],
    buyKeys: [],
  },
  {
    slug: "apple-cider-vinegar",
    name: "Apple Cider Vinegar",
    category: "other",
    summary: "A small, real effect on post-meal glucose, and a genuine risk to your teeth.",
    verdict:
      "The glucose effect exists and is modest. The weight loss claims are not supported. Acetic acid erodes dental enamel, and ACV tablets have caused oesophageal burns when they lodge on the way down.",
    evidence: "limited",
    evidenceNote:
      "Small crossover trials show vinegar before a carbohydrate meal lowers the post-meal glucose rise, probably by slowing gastric emptying. Weight loss trials are few and small, with differences around a kilogram. The enamel erosion is well documented and irreversible.",
    dose: { low: 5, high: 30, unit: "mL", typical: 15, note: "Always diluted in water. Never swigged neat" },
    timing: "with-meal",
    timingNote:
      "Before a carbohydrate meal if you are using it for glucose. Rinse with water afterwards and do not brush immediately — brushing softened enamel makes it worse.",
    food: "better",
    flags: ["glucose-lowering"],
    citations: [pubmed("14694010", "Vinegar improves insulin sensitivity to a high-carbohydrate meal", "Reduced postprandial glycaemia")],
    buyKeys: [],
  },
  {
    slug: "cbd-oil",
    name: "CBD Oil",
    aka: ["Cannabidiol"],
    category: "other",
    summary:
      "A genuine drug for rare epilepsies, sold as a supplement at doses far below what the trials used.",
    verdict:
      "Prescription CBD works for Dravet and Lennox-Gastaut syndromes at 10–20 mg/kg — roughly 700–1,400 mg a day for an adult. Retail products contain 10–50 mg. It also inhibits several drug-metabolising enzymes and raises liver enzymes, which is a lot of interaction risk for an unproven dose.",
    evidence: "limited",
    evidenceNote:
      "The epilepsy evidence is strong and led to FDA approval of Epidiolex. Evidence for anxiety, pain and sleep at consumer doses is thin and mostly uncontrolled. CBD inhibits CYP3A4 and CYP2C19 and raises clobazam and valproate levels, and transaminase elevations were common in the trials. Product testing repeatedly finds actual content diverging widely from the label.",
    dose: { low: 10, high: 50, unit: "mg", typical: 25, note: "Trial doses for epilepsy are 20–50x this" },
    timing: "anytime",
    timingNote: "With food containing fat, which substantially increases absorption.",
    food: "required",
    fatSoluble: true,
    flags: ["cyp-inhibitor", "hepatotoxic-risk", "sedative-mild", "fat-soluble"],
    citations: [
      pubmed("28538134", "Cannabidiol in Dravet syndrome (NEJM 2017)", "Seizure reduction at 20 mg/kg/day"),
      nccih("cannabis", "Cannabis and Cannabinoids", "Safety and interaction profile"),
    ],
    buyKeys: [],
  },
  {
    slug: "hemp-oil",
    name: "Hemp Seed Oil",
    category: "other",
    summary: "Cooking oil. Frequently confused with CBD oil, which it is not.",
    verdict:
      "Hemp seed oil contains essentially no cannabinoids. It is a reasonable source of ALA and linoleic acid, which is to say it is a salad dressing. If you bought it expecting CBD, you bought the wrong thing.",
    evidence: "weak",
    evidenceNote:
      "Pressed from hemp seeds, which contain negligible CBD or THC. Its nutritional profile is a favourable omega-6 to omega-3 ratio and nothing else of note. The persistent confusion with CBD oil is a labelling problem the industry has not been in a hurry to fix.",
    dose: { low: 1, high: 15, unit: "g", typical: 10 },
    timing: "with-meal",
    timingNote: "It is a food oil. Do not cook with it at high heat.",
    food: "either",
    fatSoluble: true,
    flags: ["fat-soluble"],
    citations: [nccih("cannabis", "Cannabis and Cannabinoids", "Distinction between hemp seed oil and CBD")],
    buyKeys: [],
  },
  {
    slug: "cla",
    name: "CLA",
    aka: ["Conjugated linoleic acid"],
    category: "other",
    summary: "Works in mice. In humans it shifts body composition slightly and worsens insulin sensitivity.",
    verdict:
      "Meta-analyses find under a kilogram of fat loss over months. Against that, trials have reported reduced insulin sensitivity, raised inflammatory markers and raised liver enzymes. A poor trade.",
    evidence: "weak",
    evidenceNote:
      "The dramatic effects in rodents did not transfer. Human trials show a small reduction in fat mass with no consistent change in total weight, and several report adverse metabolic effects — the trans-10,cis-12 isomer in particular has been linked to insulin resistance and hepatic steatosis.",
    dose: { low: 3, high: 6, unit: "g", typical: 3.4 },
    timing: "with-meal",
    timingNote: "With food, divided.",
    food: "required",
    fatSoluble: true,
    flags: ["fat-soluble", "hepatotoxic-risk", "glucose-raising"],
    citations: [pubmed("17490954", "CLA and body composition — meta-analysis of randomised trials", "Small fat mass reduction; metabolic concerns")],
    buyKeys: [],
  },
  {
    slug: "hmb",
    name: "HMB",
    aka: ["Beta-hydroxy beta-methylbutyrate"],
    category: "performance",
    summary: "Helps people who are losing muscle. Does little for people already training hard.",
    verdict:
      "Reasonable evidence for preserving muscle during bed rest, illness and ageing. In trained lifters the effect is close to nothing, which is the opposite of how it is marketed.",
    evidence: "limited",
    evidenceNote:
      "HMB is a leucine metabolite that appears to reduce muscle protein breakdown. Meta-analyses show benefit in untrained and older populations and in catabolic states, with trivial effects in resistance-trained people. Some of the most striking trained-athlete results came from a single research group and have not replicated.",
    dose: { low: 3, high: 3, unit: "g", typical: 3, note: "Free acid form absorbs faster than calcium-HMB" },
    timing: "split",
    timingNote: "Split across the day, with food.",
    food: "better",
    flags: ["performance"],
    citations: [pubmed("19387395", "HMB with resistance training — meta-analysis (2009)", "Small strength gains in untrained men; trivial in trained lifters")],
    buyKeys: [],
  },
  {
    slug: "l-glutamine",
    name: "L-Glutamine",
    category: "amino-acid",
    summary: "Essential in intensive care. Unnecessary in a protein shake.",
    verdict:
      "Glutamine matters clinically in burns, trauma and short bowel syndrome. In healthy people eating adequate protein, supplementation has not improved muscle, immunity or recovery.",
    evidence: "weak",
    evidenceNote:
      "Glutamine is conditionally essential — the body makes plenty unless severely stressed. Trials in athletes have found no effect on strength, body composition or infection rates. The gut-healing claims rest largely on clinical populations with damaged intestines, not on healthy people.",
    dose: { low: 5, high: 20, unit: "g", typical: 10 },
    timing: "anytime",
    timingNote: "No constraint.",
    food: "either",
    flags: [],
    citations: [pubmed("29784526", "Glutamine in athletes — meta-analysis (2019)", "No effect on performance, body composition, or immune function")],
    buyKeys: [],
  },
  {
    slug: "l-arginine",
    name: "L-Arginine",
    category: "amino-acid",
    summary: "Superseded by citrulline, which survives digestion better.",
    verdict:
      "Most oral arginine is destroyed by the liver before it reaches circulation. Citrulline bypasses that step and raises blood arginine more effectively. If you want the nitric oxide effect, take citrulline.",
    evidence: "limited",
    evidenceNote:
      "Arginine undergoes extensive first-pass metabolism by intestinal and hepatic arginase, so large oral doses raise plasma arginine inefficiently and cause GI upset. It modestly lowers blood pressure in some trials. A post-infarction trial was stopped early after more deaths in the arginine arm.",
    dose: { low: 3, high: 6, unit: "g", typical: 3 },
    timing: "empty-stomach",
    timingNote: "Fasted. GI upset is common at higher doses.",
    food: "empty",
    flags: ["vasodilator", "blood-pressure-lowering"],
    citations: [pubmed("16391217", "L-arginine after heart attack — VINTAGE MI (JAMA 2006)", "Enrolment stopped; six deaths with arginine, none with placebo")],
    buyKeys: [],
  },
  {
    slug: "phosphatidylserine",
    name: "Phosphatidylserine",
    category: "other",
    summary: "The good trials used a bovine source that is no longer sold.",
    verdict:
      "The cognitive benefit was found with bovine cortex-derived PS, withdrawn over BSE concerns. Today's soy-derived product is a different molecule in fatty acid composition, and it has not replicated those results well.",
    evidence: "limited",
    evidenceNote:
      "Trials in the 1990s found memory improvement in older adults with bovine-derived phosphatidylserine. Soy-derived PS, which replaced it, has produced weaker and less consistent results. The FDA permits only a qualified health claim, explicitly noting the evidence is limited and inconclusive.",
    dose: { low: 100, high: 300, unit: "mg", typical: 100 },
    timing: "with-meal",
    timingNote: "With food.",
    food: "better",
    fatSoluble: true,
    flags: ["fat-soluble"],
    citations: [pubmed("11842880", "Soy-derived phosphatidylserine and memory — randomised trial (2001)", "No cognitive benefit in older adults with memory complaints")],
    buyKeys: [],
  },
  {
    slug: "spirulina",
    name: "Spirulina",
    category: "other",
    summary: "Nutritious algae with a contamination problem that depends entirely on the producer.",
    verdict:
      "A decent protein and micronutrient source with small blood pressure and lipid effects. The real issue is sourcing: spirulina harvested from open ponds can be contaminated with microcystins, which are liver toxins. Buy tested product or skip it.",
    evidence: "limited",
    evidenceNote:
      "Meta-analyses show modest reductions in LDL and blood pressure. Spirulina itself does not produce microcystins, but the cyanobacteria that grow alongside it in uncontrolled ponds do, and contaminated product has been found repeatedly in market surveys. It also contains phenylalanine, which matters in phenylketonuria.",
    dose: { low: 1, high: 8, unit: "g", typical: 3 },
    timing: "anytime",
    timingNote: "No constraint.",
    food: "either",
    flags: ["immunomodulator"],
    citations: [pubmed("26433766", "Spirulina and blood lipids — meta-analysis (2016)", "Lower LDL cholesterol and triglycerides")],
    buyKeys: [],
  },
  {
    slug: "chlorella",
    name: "Chlorella",
    category: "other",
    summary: "Green algae sold on a detox story that has no clinical support.",
    verdict:
      "Reasonable nutrition, no demonstrated detoxification. The heavy metal binding claims come from animal work, and the irony is that chlorella itself concentrates heavy metals from its growing water. It also contains substantial iodine.",
    evidence: "weak",
    evidenceNote:
      "Small trials report modest lipid and blood pressure effects. The chelation claims are extrapolated from rodent studies of cadmium and methylmercury. Market surveys have found heavy metal content varying widely between products, and the iodine content can be high enough to matter in thyroid disease.",
    dose: { low: 2, high: 6, unit: "g", typical: 3 },
    timing: "anytime",
    timingNote: "No constraint. Take vitamin K content into account if you are on warfarin.",
    food: "either",
    flags: ["vitamin-k", "thyroid-active"],
    citations: [pubmed("29037431", "Chlorella and cardiovascular risk factors — meta-analysis (2018)", "Lower LDL and blood pressure; no change in triglycerides")],
    buyKeys: [],
  },
  {
    slug: "matcha",
    name: "Matcha",
    category: "other",
    summary: "Powdered whole green tea leaf. More caffeine and more catechins per cup than brewed.",
    verdict:
      "As a drink it is pleasant and fine. Because you consume the whole leaf, caffeine and EGCG intake is several times higher than brewed tea, which matters if you are also taking a green tea extract. Blocks iron absorption.",
    evidence: "limited",
    evidenceNote:
      "Matcha delivers the entire leaf rather than an infusion, so catechin and caffeine content per serving is substantially higher than steeped green tea. The l-theanine content gives it a smoother profile than coffee. Health claims largely borrow from the green tea literature.",
    dose: { low: 1, high: 4, unit: "g", typical: 2, note: "Roughly 60–70 mg caffeine per 2 g serving" },
    timing: "morning",
    timingNote: "Morning. Keep an hour clear of iron supplements.",
    food: "either",
    contributes: { caffeine: 35 },
    flags: ["stimulant", "iron-inhibitor", "calming"],
    citations: [pubmed("33375458", "Matcha composition and health effects — review (2020)", "Matcha as a concentrated source of catechins")],
    buyKeys: [],
  },
  {
    slug: "echinacea",
    name: "Echinacea",
    category: "herb",
    summary: "Tested extensively for colds. The better the trial, the smaller the effect.",
    verdict:
      "Cochrane found weak and inconsistent evidence, with no reliable prevention effect. Different species and plant parts behave differently, which is part of why the literature is a mess.",
    evidence: "weak",
    evidenceNote:
      "The Cochrane review of 24 trials concluded echinacea products have not shown consistent benefit for treating colds, with a possible weak preventive effect that did not reach significance across pooled results. Preparations vary enormously — E. purpurea versus E. angustifolia, root versus aerial parts, pressed juice versus extract.",
    dose: { low: 300, high: 900, unit: "mg", typical: 300 },
    timing: "split",
    timingNote: "Three times daily at symptom onset, for no more than a week or two.",
    food: "either",
    flags: ["immunomodulator"],
    citations: [pubmed("24554461", "Cochrane — Echinacea for preventing and treating the common cold", "Weak and inconsistent evidence")],
    buyKeys: [],
  },
  {
    slug: "reishi",
    name: "Reishi Mushroom",
    aka: ["Ganoderma lucidum"],
    category: "herb",
    summary: "Immune-modulating in the laboratory, barely tested in people, with liver injury reports.",
    verdict:
      "The Cochrane review of reishi for cancer found insufficient evidence to justify it as a treatment. Powdered reishi has been linked to fatal fulminant hepatitis in case reports. Not a casual daily supplement.",
    evidence: "weak",
    evidenceNote:
      "Reishi polysaccharides have immunomodulatory activity in vitro and in animals. Human trials are small and mostly conducted alongside conventional cancer treatment. Hepatotoxicity reports exist, notably with powdered preparations rather than hot-water extracts, and it may have mild antiplatelet activity.",
    dose: { low: 1, high: 3, unit: "g", typical: 1.5, note: "Hot-water extract rather than raw powder" },
    timing: "with-meal",
    timingNote: "With food.",
    food: "better",
    flags: ["immunomodulator", "hepatotoxic-risk", "antiplatelet-mild"],
    citations: [pubmed("27045603", "Cochrane — Ganoderma lucidum for cancer treatment", "Insufficient evidence to justify as first-line treatment")],
    buyKeys: [],
  },
  {
    slug: "cordyceps",
    name: "Cordyceps",
    category: "herb",
    summary: "Nearly every product is a fermented mycelium strain, not the mushroom in the marketing.",
    verdict:
      "Wild Cordyceps sinensis is one of the most expensive biological substances on earth. What you are buying is almost always CS-4, a cultured strain grown on grain. The exercise performance evidence is small and mixed.",
    evidence: "weak",
    evidenceNote:
      "Small trials report modest improvements in VO2 max and time to exhaustion, mostly in older or untrained participants, with several null results in trained athletes. Labelling rarely distinguishes fruiting body from mycelium-on-grain, and the latter is substantially starch.",
    dose: { low: 1, high: 3, unit: "g", typical: 1.5 },
    timing: "morning",
    timingNote: "Morning or pre-exercise.",
    food: "either",
    flags: ["immunomodulator"],
    citations: [pubmed("27408987", "Cordyceps militaris mushroom blend and exercise — small trial (2017)", "No gain after 1 week; some improvement after 3 weeks")],
    buyKeys: [],
  },
  {
    slug: "chaga",
    name: "Chaga Mushroom",
    aka: ["Inonotus obliquus"],
    category: "herb",
    summary: "Extremely high in oxalate, and it has put people on dialysis.",
    verdict:
      "There is a published case of irreversible kidney failure from chaga, and others of oxalate nephropathy. The human evidence for any benefit is essentially zero. This is the one on the list I would most firmly tell you to skip.",
    evidence: "weak",
    evidenceNote:
      "Chaga is among the richest known dietary sources of oxalate. A Japanese case report documented a woman who developed end-stage oxalate nephropathy after months of chaga powder; further cases have followed. Benefit claims rest on antioxidant assays and cell culture work with no clinical trials behind them.",
    dose: { low: 0, high: 0, unit: "g", typical: 0, note: "No dose established; kidney risk is dose-related" },
    timing: "anytime",
    timingNote: "Not recommended, particularly with any degree of kidney impairment or a history of kidney stones.",
    food: "either",
    flags: ["kidney-risk"],
    citations: [
      pubmed("23149251", "Chaga mushroom-induced oxalate nephropathy — case report (2014)", "Kidney failure in a Japanese patient after months of chaga powder"),
      pubmed("32419395", "Kidney failure after long-term chaga use — case report (2020)", "End-stage kidney disease with oxalate crystals"),
    ],
    buyKeys: [],
  },
  {
    slug: "maca",
    name: "Maca Root",
    aka: ["Lepidium meyenii"],
    category: "herb",
    summary: "Small trials suggest improved libido, without changing any hormone they measured.",
    verdict:
      "The libido signal is reasonably consistent across several small trials, and notably it occurs with no change in testosterone or oestrogen — so whatever it does, it is not hormonal in the way it is marketed.",
    evidence: "limited",
    evidenceNote:
      "A systematic review of four randomised trials found limited evidence for improved sexual desire in healthy men. Trials measuring sex hormones consistently find no change. Sample sizes are small, durations short, and several trials come from the same group in Peru.",
    dose: { low: 1.5, high: 3, unit: "g", typical: 3 },
    timing: "morning",
    timingNote: "Morning, with food.",
    food: "better",
    flags: [],
    citations: [pubmed("20691074", "Maca for improving sexual function — systematic review", "Limited evidence from four small trials")],
    buyKeys: [],
  },
  {
    slug: "horny-goat-weed",
    name: "Horny Goat Weed",
    aka: ["Epimedium", "Icariin"],
    category: "herb",
    summary: "Contains a weak PDE5 inhibitor, which is also what makes it risky with heart medication.",
    verdict:
      "Icariin acts on the same enzyme as sildenafil, far more weakly. That is enough mechanism to matter with nitrates and blood pressure drugs, and not enough evidence to justify taking it. Human trials are essentially absent.",
    evidence: "weak",
    evidenceNote:
      "Icariin inhibits phosphodiesterase type 5 in vitro at roughly one eightieth of the potency of sildenafil. There are no adequate human efficacy trials. Adulteration of 'natural' erectile dysfunction products with undeclared sildenafil analogues is common enough that the FDA maintains a running list of them.",
    dose: { low: 250, high: 1000, unit: "mg", typical: 500 },
    timing: "anytime",
    timingNote: "Not recommended with nitrates or blood pressure medication.",
    food: "either",
    flags: ["vasodilator", "blood-pressure-lowering", "hormonal"],
    citations: [pubmed("18778098", "Icariin and PDE5 — laboratory study (2008)", "Icariin was about 80 times weaker than sildenafil")],
    buyKeys: [],
  },
  {
    slug: "holy-basil",
    name: "Holy Basil",
    aka: ["Tulsi", "Ocimum sanctum"],
    category: "herb",
    summary: "An adaptogen with small trials, lowering blood glucose more reliably than it lowers stress.",
    verdict:
      "Mostly small, short, low-quality trials. The one consistent finding is reduced fasting glucose, which is also the interaction to watch if you take diabetes medication.",
    evidence: "weak",
    evidenceNote:
      "A systematic review of 24 studies found reported benefits across metabolic and psychological outcomes, but noted the trials were small, heterogeneous and at high risk of bias. The glucose-lowering effect is the most replicated finding. Mild antiplatelet activity has been reported.",
    dose: { low: 300, high: 2000, unit: "mg", typical: 500 },
    timing: "anytime",
    timingNote: "With food.",
    food: "better",
    flags: ["glucose-lowering", "antiplatelet-mild"],
    citations: [pubmed("28400848", "Clinical studies on Ocimum sanctum — systematic review", "Reported benefits across small, high-risk-of-bias trials")],
    buyKeys: [],
  },
  {
    slug: "fenugreek",
    name: "Fenugreek",
    category: "herb",
    summary: "Lowers blood glucose, raises bleeding risk, and makes you smell like maple syrup.",
    verdict:
      "Reasonable evidence for modest glucose reduction. Three things to know: it affects clotting, it compounds diabetes medication, and the maple syrup body odour is real and surprises people.",
    evidence: "limited",
    evidenceNote:
      "Meta-analyses find reductions in fasting glucose and HbA1c, probably through soluble fibre slowing carbohydrate absorption. The testosterone claims rest on a few small industry-funded trials. Fenugreek contains coumarin-like compounds and has been associated with raised bleeding risk, and it is in the same family as peanuts and chickpeas, so cross-reactivity occurs.",
    dose: { low: 500, high: 2000, unit: "mg", typical: 1000 },
    timing: "with-meal",
    timingNote: "With meals. Stop two weeks before surgery.",
    food: "required",
    flags: ["glucose-lowering", "antiplatelet-mild"],
    citations: [pubmed("24438170", "Fenugreek and blood sugar — meta-analysis (2014)", "Lower fasting glucose and HbA1c; mostly low-quality trials")],
    buyKeys: [],
  },
  {
    slug: "artichoke-extract",
    name: "Artichoke Extract",
    aka: ["Cynara scolymus"],
    category: "herb",
    summary: "Modest cholesterol reduction and reasonable evidence for functional dyspepsia.",
    verdict:
      "One of the quieter entries on this list with a real signal. Meta-analyses show small LDL reductions, and it has decent evidence for indigestion. Avoid with gallstones — it stimulates bile flow.",
    evidence: "limited",
    evidenceNote:
      "Pooled trials show total cholesterol reductions of roughly 15–20 mg/dL, smaller than any statin but consistent in direction. Separate trials support symptom relief in functional dyspepsia. Because cynarin is choleretic, it is contraindicated in bile duct obstruction.",
    dose: { low: 300, high: 1800, unit: "mg", typical: 600 },
    timing: "with-meal",
    timingNote: "With meals.",
    food: "required",
    flags: [],
    citations: [pubmed("28609140", "Artichoke extract and cholesterol — meta-analysis (2018)", "Total cholesterol down about 18 mg/dL, LDL about 15 mg/dL")],
    buyKeys: [],
  },
  {
    slug: "grape-seed-extract",
    name: "Grape Seed Extract",
    aka: ["OPC", "Proanthocyanidins"],
    category: "herb",
    summary: "A small, fairly consistent blood pressure effect and not much else.",
    verdict:
      "Meta-analyses find systolic reductions of a few mmHg. Everything else — the antioxidant and anti-ageing claims — is extrapolated from laboratory assays. Mild antiplatelet activity.",
    evidence: "limited",
    evidenceNote:
      "Pooled randomised trials show reductions of around 6 mmHg systolic, concentrated in younger participants and those with metabolic syndrome. Effects on lipids and inflammatory markers are inconsistent. Proanthocyanidins inhibit platelet aggregation in vitro.",
    dose: { low: 100, high: 800, unit: "mg", typical: 300 },
    timing: "with-meal",
    timingNote: "With food.",
    food: "better",
    flags: ["antiplatelet-mild", "blood-pressure-lowering"],
    citations: [pubmed("27537554", "Grape seed extract and blood pressure — meta-analysis (2016)", "Larger reductions in younger people and metabolic syndrome")],
    buyKeys: [],
  },
  {
    slug: "hyaluronic-acid",
    name: "Hyaluronic Acid (oral)",
    category: "joint",
    summary: "A very large molecule, taken by mouth, on the hope that some of it survives.",
    verdict:
      "Injected hyaluronic acid clearly does things. Swallowed, it is broken down by gut bacteria into fragments, and the trials showing skin hydration benefits are small and mostly manufacturer-funded.",
    evidence: "limited",
    evidenceNote:
      "Oral HA is depolymerised by the microbiome and absorbed as smaller fragments, some of which do reach the skin in animal tracing studies. Human trials report improvements in skin hydration and wrinkle depth over 8–12 weeks, with small samples and industry funding the norm. Knee osteoarthritis results are weaker than for injection.",
    dose: { low: 120, high: 240, unit: "mg", typical: 120 },
    timing: "anytime",
    timingNote: "No constraint.",
    food: "either",
    flags: [],
    citations: [pubmed("34203487", "Oral hyaluronan and skin — 12-week randomised trial (2021)", "Improved hydration and wrinkles in 40 adults")],
    buyKeys: [],
  },
  {
    slug: "bone-broth-protein",
    name: "Bone Broth Protein",
    category: "performance",
    summary: "Collagen with a better story and a documented lead problem.",
    verdict:
      "Nutritionally this is collagen — incomplete protein, missing tryptophan, not a substitute for whey or food. Bones accumulate lead, and testing of bone broth has found measurably elevated levels.",
    evidence: "weak",
    evidenceNote:
      "Bone broth is primarily gelatin, the denatured form of collagen, so it inherits collagen's amino acid profile and its limitations as a protein source. A 2013 analysis found lead concentrations in broth made from chicken bones significantly above the water used to prepare it, since lead deposits in bone over an animal's life.",
    dose: { low: 10, high: 20, unit: "g", typical: 15 },
    timing: "anytime",
    timingNote: "No constraint. Do not count it toward a protein target.",
    food: "either",
    flags: ["protein"],
    citations: [pubmed("23375414", "The risk of lead contamination in bone broth diets", "Elevated lead concentrations versus control water")],
    buyKeys: [],
  },
  {
    slug: "progesterone-cream",
    name: "Progesterone Cream",
    aka: ["Wild yam cream"],
    category: "other",
    summary: "Either an unregulated hormone or an inert plant extract, and the label rarely tells you which.",
    verdict:
      "Two different products share this shelf. Wild yam cream contains diosgenin, which the human body cannot convert to progesterone — it does nothing. Creams containing actual progesterone are hormones with no dose control. Neither is a good purchase.",
    evidence: "weak",
    evidenceNote:
      "Diosgenin is converted to progesterone industrially, not metabolically; humans lack the enzymes. Products containing real progesterone deliver variable absorption through skin, and unopposed progesterone use has implications for the endometrium that belong under medical supervision.",
    dose: { low: 0, high: 0, unit: "mg", typical: 0, note: "No supplement dose is established; this is a prescribing decision" },
    timing: "anytime",
    timingNote: "Not a self-prescribing decision.",
    food: "either",
    flags: ["hormonal"],
    citations: [nccih("wildyam", "Wild Yam", "Diosgenin is not converted to progesterone in the body")],
    buyKeys: [],
  },

  {
    slug: "glycine",
    name: "Glycine",
    category: "amino-acid",
    summary:
      "Three grams before bed improved subjective sleep in small trials, several of them from the company that makes it.",
    verdict:
      "A low-risk thing to try for sleep quality, with modest evidence and a visible conflict of interest in the main review. It is not a sedative, and it is not a reason to buy a sleep blend.",
    evidence: "limited",
    evidenceNote:
      "A randomised crossover trial found that 3 g of glycine before bed improved next-morning fatigue and clear-headedness in people who already slept poorly. A later review from researchers at Ajinomoto, which manufactures glycine, summarised that trial and a small polysomnography study reporting shorter sleep latency. The samples are small. No serious adverse effects were described at 3 g, and a separate note in that review mentioned no serious effects at much higher doses in other work.",
    sideEffects:
      "At the 3 g sleep dose, the published trials did not describe serious adverse effects. Higher doses can upset the stomach. It is not a licence to combine several sedating products.",
    dose: {
      low: 3,
      high: 3,
      unit: "g",
      typical: 3,
      note: "The before-bed dose used in the small sleep trials",
    },
    timing: "evening",
    timingNote: "About 30–60 minutes before bed in the trials. Not a daytime stimulant and not a sleeping pill.",
    food: "either",
    flags: [],
    related: ["magnesium-glycinate", "melatonin", "l-theanine"],
    reviewed: "2026-12-16",
    citations: [
      pubmed(
        "22293292",
        "Bannai and Kawai — glycine and sleep quality",
        "Review of small human trials of 3 g; authors affiliated with a glycine manufacturer",
      ),
      {
        label: "Inagawa et al. — glycine before bedtime and subjective sleep (2006)",
        url: "https://doi.org/10.1111/j.1479-8425.2006.00193.x",
        supports: "Randomised crossover, 3 g, better next-morning fatigue scores",
      },
    ],
    buyKeys: [],
  },
  {
    slug: "myo-inositol",
    name: "Myo-Inositol",
    aka: ["Inositol", "MI"],
    category: "other",
    summary:
      "Widely sold for PCOS. The evidence review written for the 2023 international guideline called it limited and inconclusive.",
    verdict:
      "Do not buy it as a PCOS treatment on your own. The best summary of the trials, written to inform the international guideline, found limited and inconclusive evidence. Discuss it with the clinician who is already managing the condition, if anyone is.",
    evidence: "limited",
    evidenceNote:
      "A systematic review and meta-analysis of 30 trials (2,230 women), prepared for the 2023 international evidence-based PCOS guideline, concluded that evidence for inositol in PCOS is limited and inconclusive. Some metabolic measures may improve, and D-chiro-inositol may help ovulation, but many other outcomes do not clearly change. Metformin may do better for waist-hip ratio and hirsutism. Myo-inositol likely causes fewer gastrointestinal effects than metformin. Trials most often used 2–4 g of myo-inositol a day, frequently with folic acid.",
    sideEffects:
      "Gastrointestinal upset can occur and, in the comparisons that exist, is usually milder than with metformin. That is not the same as the supplement working. Do not use it instead of prescribed PCOS care, and do not combine it with diabetes medication without the prescriber.",
    dose: {
      low: 2000,
      high: 4000,
      unit: "mg",
      typical: 4000,
      note: "The range most often used in PCOS trials, not an established treatment dose. Often given with folic acid in those trials.",
    },
    timing: "split",
    timingNote: "Trials often split the daily amount in two. Take it with food if it upsets your stomach.",
    food: "better",
    flags: [],
    related: ["berberine", "folate"],
    reviewed: "2026-12-16",
    citations: [
      pubmed(
        "38163998",
        "Inositol for PCOS — review for the 2023 international guideline",
        "30 trials; evidence limited and inconclusive",
      ),
    ],
    buyKeys: [],
    faqs: [
      {
        question: "Does myo-inositol treat PCOS?",
        answer:
          "Not in any way you should act on alone. The review written for the 2023 international PCOS guideline called the evidence limited and inconclusive. Some metabolic numbers move; many outcomes do not. It is a conversation with a clinician, not a basket add-on.",
      },
    ],
  },
  {
    slug: "taurine",
    name: "Taurine",
    category: "amino-acid",
    summary:
      "A 2024 meta-analysis found small drops in blood pressure, fasting glucose and triglycerides. It is not a longevity pill.",
    verdict:
      "The metabolic signal is real and small: about 4 mmHg off systolic pressure across a mixed set of trials. That is not a treatment for high blood pressure or diabetes, and animal research about lifespan is not a human result. Skip it if you are hoping to live longer. Mention it to a clinician if you already take blood-pressure or diabetes drugs and still want to try it.",
    evidence: "limited",
    evidenceNote:
      "A 2024 meta-analysis of 25 randomised trials (1,024 people) reported that taurine, at doses from 0.5 g to 6 g a day, lowered systolic blood pressure by about 4 mmHg and diastolic pressure by about 1.5 mmHg, with small reductions in fasting glucose and triglycerides. HDL did not change. The trials did not show a clear excess of adverse effects versus control. A smaller meta-analysis limited to people with diabetes did not find a blood-pressure effect. None of this is an outcome trial of heart attacks, strokes, or lifespan.",
    sideEffects:
      "The pooled trials did not show a clear excess of side effects compared with control, which is not long-term proof of safety. Because average blood pressure and glucose moved a little, people on medication for either should not add taurine to chase that change without a clinician.",
    dose: {
      low: 500,
      high: 3000,
      unit: "mg",
      typical: 1500,
      note: "Trial doses ranged from 0.5 g to 6 g a day. Not a treatment dose for blood pressure or diabetes.",
    },
    timing: "anytime",
    timingNote: "No timing constraint in the trials. Split larger amounts if they upset your stomach.",
    food: "either",
    flags: [],
    related: ["magnesium-glycinate", "fish-oil"],
    reviewed: "2026-12-16",
    citations: [
      pubmed(
        "38755142",
        "Taurine and metabolic syndrome — meta-analysis of 25 randomised trials",
        "About 4 mmHg systolic and small reductions in fasting glucose and triglycerides",
      ),
      pubmed(
        "35769396",
        "Taurine in diabetes — meta-analysis of 5 trials",
        "Lower HbA1c in a small set of trials; no clear blood-pressure effect in that analysis",
      ),
    ],
    buyKeys: [],
  },
  {
    slug: "saffron",
    name: "Saffron",
    aka: ["Crocus sativus", "affron"],
    category: "herb",
    summary:
      "Early depression trials at 30 mg a day looked strongly positive. Later reviews found publication bias, and clinician-rated scales have not clearly moved.",
    verdict:
      "Interesting, not settled, and not a reason to stop an antidepressant. The early effect sizes were implausibly large and mostly from one research community. A 2026 review of 34 trials found lower self-rated depression and anxiety scores and no significant effect on the Hamilton scales clinicians use.",
    evidence: "limited",
    evidenceNote:
      "A 2013 meta-analysis of five randomised trials, all using 30 mg a day for 6–8 weeks, reported a large effect against placebo and no clear difference from fluoxetine or imipramine. The authors asked for larger trials outside Iran before anyone drew a firm conclusion. A 2019 review of 23 studies, most of them also at 30 mg, again found large effects and clear publication bias. A 2026 GRADE review of 34 trials (1,769 adults) found lower Beck Depression Inventory and Beck Anxiety Inventory scores, no significant effect on the Hamilton depression or anxiety scales, high heterogeneity, and moderate certainty.",
    sideEffects:
      "The early trials were only 6–8 weeks long, so they cannot define long-term safety. Do not use saffron instead of prescribed treatment for depression, and tell a clinician if you already take an antidepressant. Stop and get medical help if mood worsens.",
    dose: {
      low: 30,
      high: 30,
      unit: "mg",
      typical: 30,
      note: "Of a standardised extract, the dose used in the early depression trials. Not a substitute for prescribed treatment.",
    },
    timing: "anytime",
    timingNote: "Trials generally used a daily extract. With food is reasonable.",
    food: "better",
    flags: [],
    related: ["st-johns-wort", "ashwagandha", "rhodiola"],
    reviewed: "2026-12-16",
    citations: [
      pubmed(
        "24299602",
        "Hausenblas — saffron and major depression, five-trial meta-analysis",
        "All trials used 30 mg/day; authors called for larger trials outside Iran",
      ),
      pubmed(
        "31135916",
        "Saffron for depression and anxiety — 23-study meta-analysis",
        "Large effects, with evidence of publication bias",
      ),
      pubmed(
        "41693488",
        "Saffron, depression and anxiety — GRADE review of 34 trials",
        "Self-rated scores fell; clinician-rated Hamilton scales did not",
      ),
    ],
    buyKeys: [],
  },
  {
    slug: "algae-oil",
    name: "Algae Oil",
    aka: ["Algal oil", "Vegan DHA"],
    category: "omega",
    summary:
      "The vegetarian source of preformed DHA. Read the milligrams. It is not a low-dose version of a prescription omega-3 trial.",
    verdict:
      "The right omega-3 if you do not eat fish and want DHA without relying on flax. A typical capsule is a few hundred milligrams of DHA, not the multi-gram EPA dose used for triglycerides. Compare EPA plus DHA on the label, including against fish oil, before you pay for it.",
    evidence: "limited",
    evidenceNote:
      "The NIH Office of Dietary Supplements lists algal oil alongside fish oil and krill oil as a supplement source of EPA and DHA. The body converts plant ALA from flax into DHA very poorly, so algae is the practical vegan source of preformed DHA. Outcome trials for heart disease and triglycerides are mostly fish oil or purified EPA, not algae capsules. The FDA recommends no more than 5 g a day of EPA and DHA combined from supplements, which ordinary algae products do not approach.",
    sideEffects:
      "Fish-oil side effects — reflux, a bad taste, loose stools — can occur with algae oil too. High-dose EPA and DHA can add to anticoagulants; a typical algae capsule is well below the doses where that shows up, and it is still worth telling a clinician if you take warfarin. The atrial-fibrillation signal in omega-3 trials comes from higher-dose fish oil and prescription EPA, not from 200–300 mg of algal DHA.",
    dose: {
      low: 200,
      high: 1000,
      unit: "mg",
      typical: 300,
      note: "Of DHA, or of DHA plus EPA if both are listed. Not the weight of the oil.",
    },
    timing: "with-meal",
    timingNote: "With a meal that contains fat, same as other marine omega-3s.",
    food: "required",
    fatSoluble: true,
    contributes: { "epa-dha": 1 },
    flags: ["antiplatelet", "fat-soluble"],
    related: ["fish-oil", "krill-oil", "flaxseed-oil"],
    reviewed: "2026-12-16",
    citations: [
      ods(
        "Omega3FattyAcids",
        "Omega-3 Fatty Acids",
        "Algal oil is a vegetarian source of EPA and DHA; bleeding risk and the 5 g ceiling",
      ),
      pubmed(
        "16828546",
        "Conversion of ALA to EPA and DHA",
        "Why flaxseed oil is not a substitute for preformed DHA",
      ),
    ],
    buyKeys: [],
  },
  {
    slug: "tongkat-ali",
    name: "Tongkat Ali",
    aka: ["Eurycoma longifolia", "Longjack", "Malaysian ginseng"],
    category: "herb",
    summary:
      "Small trials, mixed testosterone results, and a safety file that includes liver injury and contaminated products.",
    verdict:
      "Skip it if you want a reliable testosterone therapy. The human trials are small, often use one branded water extract, and do not all find a hormone change. Liver injury has been reported, and some products have failed heavy-metal limits.",
    evidence: "limited",
    evidenceNote:
      "A four-week trial in stressed adults reported lower salivary cortisol and higher salivary testosterone with 200 mg of a standardised water extract. A 12-week trial in healthy men found better quality-of-life scores and no testosterone difference versus placebo. A 2022 meta-analysis pooled a testosterone rise across five randomised trials and still called for more research. That is a limited file, not a proven endocrine treatment.",
    dose: {
      low: 200,
      high: 400,
      unit: "mg",
      typical: 200,
      note: "Standardised water extract; trials often used 200–300 mg a day",
    },
    timing: "morning",
    timingNote: "Morning, with food. Do not stack it with other hormone-active herbs.",
    food: "better",
    flags: ["hormonal", "hepatotoxic-risk"],
    reviewed: "2026-12-22",
    sideEffects:
      "Isolated liver-injury cases have been reported. Some tongkat ali products have contained mercury or other heavy metals above permitted limits. Avoid in pregnancy, breastfeeding, liver disease, and hormone-sensitive conditions.",
    related: ["ashwagandha", "maca", "fenugreek"],
    citations: [
      pubmed(
        "23705671",
        "Talbott — tongkat ali, stress hormones, and mood",
        "200 mg/day for 4 weeks; cortisol and mood signals",
      ),
      pubmed(
        "23243445",
        "Ismail — Eurycoma longifolia 12-week RCT in men",
        "Sexual and quality-of-life scores; testosterone unchanged versus placebo",
      ),
      pubmed(
        "36013514",
        "Eurycoma longifolia and testosterone — systematic review",
        "Pooled testosterone rise; authors call for more research",
      ),
      {
        label: "LiverTox — Tongkat Ali",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK609015/",
        supports: "Possible rare cause of clinically apparent liver injury",
      },
      pubmed(
        "16567029",
        "Mercury contamination in tongkat Ali hitam products",
        "26% of sampled products exceeded the Malaysian mercury limit",
      ),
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
