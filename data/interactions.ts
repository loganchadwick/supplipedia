import type { Citation, InteractionRule, Medication, MedicationRule } from "@/lib/types";

const pubmed = (id: string, label: string, supports: string): Citation => ({
  label,
  url: `https://pubmed.ncbi.nlm.nih.gov/${id}/`,
  supports,
});

const ods = (slug: string, name: string, supports: string): Citation => ({
  label: `NIH Office of Dietary Supplements: ${name}`,
  url: `https://ods.od.nih.gov/factsheets/${slug}-HealthProfessional/`,
  supports,
});

const nccih = (slug: string, name: string, supports: string): Citation => ({
  label: `NCCIH: ${name}`,
  url: `https://www.nccih.nih.gov/health/${slug}`,
  supports,
});

const medline = (id: string, name: string, supports: string): Citation => ({
  label: `MedlinePlus: ${name}`,
  url: `https://medlineplus.gov/druginfo/natural/${id}.html`,
  supports,
});

/** Supplements with published liver injury or raised liver enzyme reports. Kava has its own rule. */
const LIVER = [
  "ashwagandha",
  "green-tea-extract",
  "garcinia-cambogia",
  "curcumin",
  "black-cohosh",
  "red-yeast-rice",
  "niacin",
  "cbd-oil",
  "cla",
  "reishi",
  "tongkat-ali",
];

const GLUCOSE_LOWERING = [
  "berberine",
  "alpha-lipoic-acid",
  "chromium",
  "fenugreek",
  "apple-cider-vinegar",
];

const PRESSURE_LOWERING = ["garlic-extract", "beetroot-nitrate", "l-arginine"];

/**
 * Supplement-to-supplement rules. They drive both the public checker at
 * /supplement-interaction-checker and the Interactions section on entries.
 *
 * `a` and `b` each list supplement slugs or "flag:<name>" tokens. A rule
 * covers a pair when one member matches `a` and the other matches `b`.
 *
 * Every rule the checker uses needs a citation. Check each PubMed ID's title
 * against its label before adding it. Rules marked `entryOnly` are not pair
 * advice with a source behind it, so they stay out of the checker.
 *
 * Keep the chart in the "supplements-not-to-take-together" guide in agreement.
 */
export const INTERACTION_RULES: InteractionRule[] = [
  /* ---------------- avoid ---------------- */
  {
    id: "serotonergic-stack",
    a: ["5-htp", "st-johns-wort", "same"],
    b: ["5-htp", "st-johns-wort", "same"],
    severity: "avoid",
    title: "Two supplements that raise serotonin",
    detail:
      "5-HTP, St. John's wort, and SAMe all act on serotonin. Too much serotonin activity can cause serotonin syndrome, with agitation, tremor, a fast heartbeat, and fever. Severe cases can be fatal. MedlinePlus lists St. John's wort and SAMe as supplements that could cause serious side effects with 5-HTP.",
    action:
      "Take one, not two. Taking them at different times of day does not solve this.",
    citations: [
      medline("794", "5-HTP", "Lists SAMe and St. John's wort as serotonin-related interactions"),
      {
        label: "NCCIH: S-Adenosyl-L-Methionine (SAMe)",
        url: "https://www.nccih.nih.gov/health/sadenosyllmethionine-same-in-depth",
        supports: "Possible interaction with St. John's wort and other products that raise serotonin",
      },
      pubmed("7854515", "Serotonin syndrome (1995)", "Symptoms, and SAMe listed among the agents involved"),
    ],
  },
  {
    id: "yohimbine-stimulant",
    a: ["yohimbine"],
    b: ["caffeine", "matcha", "green-tea-extract"],
    severity: "avoid",
    title: "Yohimbine with caffeine",
    detail:
      "Yohimbine has been linked to a fast heartbeat, high blood pressure, irregular heart rhythm, and heart attacks on its own. Caffeine also raises heart rate and blood pressure, and the NIH warns that combining caffeine with other stimulants can make those effects stronger. Matcha and many green tea extracts contain caffeine too.",
    action:
      "Do not take them together. Check fat burners and pre-workouts, because some contain both.",
    citations: [
      nccih("yohimbe", "Yohimbe", "Heart and blood pressure problems linked to yohimbine"),
      ods("WeightLoss", "Weight loss supplements", "Caffeine with other stimulants can strengthen side effects; yohimbine safety concerns"),
    ],
  },
  {
    id: "kava-liver",
    a: ["kava"],
    b: LIVER,
    severity: "avoid",
    title: "Kava with another supplement linked to liver injury",
    detail:
      "Kava has been linked to rare cases of liver injury, and some were fatal. In one review, taking it alongside other supplements or drugs was a risk factor in most of the 14 cases studied. The other supplements in this group have also been linked to liver problems on their own.",
    action:
      "Do not combine them. Stop and see a doctor quickly if you notice yellow skin or eyes, dark urine, or unusual tiredness with nausea.",
    citations: [
      nccih("kava", "Kava", "Rare liver injury, including fatal cases"),
      pubmed("20720265", "Kava hepatotoxicity: a clinical review (2010)", "Use with other supplements or drugs was a risk factor in most cases"),
      medline("953", "Ashwagandha", "Lists kava, green tea extract, and garcinia as adding to the risk of liver harm"),
    ],
  },
  {
    id: "kava-sedative",
    a: ["kava"],
    b: ["melatonin", "valerian", "ashwagandha", "5-htp"],
    severity: "avoid",
    title: "Kava with another supplement that can make you sleepy",
    detail:
      "NCCIH says kava should not be used together with other substances that have sedative effects. MedlinePlus warns that combining kava with other sleepy supplements could cause too much sleepiness or slowed breathing.",
    action: "Take one, not both, and do not add alcohol.",
    citations: [
      nccih("kava", "Kava", "Should not be used with other sedating substances"),
      medline("940", "Melatonin", "Kava and valerian may add to sleepiness"),
      medline("953", "Ashwagandha", "Kava, melatonin, and valerian may add to sleepiness"),
    ],
  },

  /* ---------------- caution ---------------- */
  {
    id: "hepatotoxic-stack",
    a: LIVER,
    b: LIVER,
    severity: "caution",
    title: "Two supplements linked to liver problems",
    detail:
      "Each of these has been linked to liver injury or raised liver enzymes in published reports. It is uncommon with any one of them, and for niacin it is a problem of high doses. Most of these pairs have never been studied together, so nobody can say how much the risk adds up.",
    action:
      "Choose one, especially if you drink regularly or have had liver problems. Stop and see a doctor quickly if you notice yellow skin or eyes, dark urine, or unusual tiredness with nausea.",
    citations: [
      medline("953", "Ashwagandha", "Taking it with other supplements that can harm the liver may raise the risk"),
      pubmed("31991029", "Ashwagandha liver injury: Iceland and US cases (2020)", "Five cases of liver injury"),
      pubmed("32140423", "USP review of green tea extract and the liver (2020)", "Liver injury reports with green tea extract"),
      pubmed("34400337", "Garcinia cambogia liver injury, alone or with green tea (2022)", "22 cases in a US liver injury network"),
      pubmed("36252717", "Turmeric liver injury: ten US cases (2023)", "Ten cases, one fatal"),
      pubmed("25093128", "Black cohosh and liver toxicity (2014)", "A case report; the authors note that other reviews found a weak link"),
      pubmed("28093797", "Red yeast rice adverse reactions in Italy (2017)", "Liver injury and muscle reactions"),
      ods("Niacin", "Niacin", "Liver damage at high doses"),
      pubmed("40622698", "CBD and liver enzymes in healthy adults (2025)", "Randomized trial of liver enzyme elevations"),
      pubmed("22345346", "Fulminant hepatitis with CLA (2012)", "Case report"),
      pubmed("17621752", "Fatal hepatitis with reishi powder (2007)", "Case report"),
      pubmed("38646387", "Tongkat ali liver injury (2024)", "Case report"),
    ],
  },
  {
    id: "sedative-stack",
    a: ["melatonin", "valerian", "ashwagandha", "5-htp"],
    b: ["melatonin", "valerian", "ashwagandha", "5-htp"],
    severity: "caution",
    title: "Two supplements that can make you sleepy",
    detail:
      "Each of these can cause sleepiness, and the effect can add up. The most likely problem is feeling groggy the next morning, when you need to drive.",
    action:
      "Use one, not several. If you do combine them, do not drive until you know how it affects you, and do not add alcohol.",
    citations: [
      nccih("valerian", "Valerian", "Should not be taken with alcohol or sedatives"),
      medline("940", "Melatonin", "Valerian and other sleepy supplements may add to sleepiness"),
      medline("953", "Ashwagandha", "Melatonin and valerian may add to sleepiness"),
      medline("794", "5-HTP", "Melatonin and valerian may add to sleepiness"),
    ],
  },
  {
    id: "caffeine-double",
    a: ["caffeine", "matcha", "green-tea-extract"],
    b: ["caffeine", "matcha", "green-tea-extract"],
    severity: "caution",
    title: "Caffeine from two products",
    detail:
      "Matcha and many green tea extracts contain caffeine, so taking either with a caffeine product means a bigger total dose. The FDA cites 400 mg a day as an amount that is not generally linked to negative effects in most adults. Coffee, tea, and energy drinks count toward it.",
    action:
      "Add up the caffeine on every label and what you drink. Stay under 400 mg a day, or lower if caffeine makes you jittery or keeps you awake.",
    citations: [
      {
        label: "FDA: How much caffeine is too much?",
        url: "https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much",
        supports: "400 mg a day for most adults, and symptoms of too much",
      },
    ],
  },
  {
    id: "garcinia-serotonin",
    a: ["garcinia-cambogia"],
    b: ["5-htp", "st-johns-wort", "same"],
    severity: "caution",
    title: "Garcinia with a supplement that raises serotonin",
    detail:
      "Garcinia may act on serotonin. A 2014 case report described serotonin toxicity in someone taking it, and the NIH describes three cases of mania possibly caused by this effect. Nobody has studied these pairs directly.",
    action: "Skip the garcinia. The weight loss evidence for it is weak anyway.",
    citations: [
      pubmed("24699886", "Serotonin toxicity associated with garcinia (2014)", "Case report"),
      ods("WeightLoss", "Weight loss supplements", "Garcinia, serotonin activity, and mania cases"),
    ],
  },
  {
    id: "antiplatelet-stack",
    a: ["garlic-extract", "ginkgo", "vitamin-e"],
    b: ["garlic-extract", "ginkgo", "vitamin-e", "fish-oil", "krill-oil", "algae-oil", "curcumin", "ginger"],
    severity: "caution",
    title: "Two supplements that may affect bleeding",
    detail:
      "Garlic, ginkgo, and vitamin E have each been linked to bleeding in some reports or trials. The evidence for the others is weaker, and large trials of fish oil at normal doses found no extra bleeding. There are too few studies of combinations to know whether the effect adds up.",
    action:
      "This matters most before surgery or dental work. Tell your surgeon about all of them, and ask when to stop. Avoid the combination if you have a bleeding disorder.",
    citations: [
      nccih("garlic", "Garlic", "May increase the risk of bleeding"),
      pubmed("36304597", "Dietary supplements and bleeding: a review (2022)", "Garlic linked to surgical bleeding; ginkgo and ginger evidence conflicts; fish oil not linked"),
      pubmed("21051774", "Vitamin E and stroke: a meta-analysis (2010)", "Small increase in bleeding strokes"),
      pubmed("38742535", "Omega-3 and bleeding: a meta-analysis (2024)", "No overall increase; a small increase with high-dose purified EPA"),
      pubmed("22300597", "Anticoagulant activity of select supplements (2012)", "Too few controlled studies of combinations"),
    ],
  },
  {
    id: "zinc-copper-depletion",
    a: ["zinc"],
    b: ["copper"],
    severity: "caution",
    title: "High-dose zinc blocks copper",
    detail:
      "Zinc at 50 mg or more a day for weeks can block copper absorption, and a lack of copper can cause anemia. At lower zinc doses, taking both is not a known problem.",
    action:
      "Keep zinc at or below 40 mg a day in total. Taking them at different times is not a proven fix for a high zinc dose.",
    citations: [
      ods("Zinc", "Zinc", "50 mg or more for weeks can inhibit copper absorption; 40 mg upper limit"),
      pubmed("2094240", "Excessive zinc ingestion and anemia (1990)", "Anemia from zinc-induced copper deficiency, reversed after stopping"),
    ],
  },
  {
    id: "multi-overlap",
    a: ["multivitamin"],
    b: ["zinc", "iron", "vitamin-a", "vitamin-d3", "selenium", "iodine", "copper", "niacin", "vitamin-b6", "folate"],
    severity: "caution",
    title: "The same nutrient from two bottles",
    detail:
      "Your multivitamin probably already contains this. The NIH notes that people who take single vitamins and minerals on top of a multivitamin are more likely to go over the safe limit.",
    action:
      "Add up both labels. Daily adult upper limits: zinc 40 mg, iron 45 mg, preformed vitamin A 3,000 mcg, vitamin D 4,000 IU, selenium 400 mcg, iodine 1,100 mcg, copper 10 mg, niacin 35 mg, vitamin B6 100 mg, folic acid 1,000 mcg.",
    citations: [
      ods("MVMS", "Multivitamins", "Excess intake is more likely when single supplements are added"),
      ods("Zinc", "Zinc", "40 mg upper limit"),
      ods("VitaminA", "Vitamin A", "3,000 mcg upper limit for preformed vitamin A"),
    ],
  },
  {
    id: "b-complex-overlap",
    a: ["b-complex"],
    b: ["vitamin-b6", "niacin", "folate", "multivitamin"],
    severity: "caution",
    title: "The same B vitamins from two bottles",
    detail:
      "A B-complex already contains these, often in large amounts. Too much B6 over time can damage nerves, and high-dose niacin can cause flushing and liver damage.",
    action:
      "Add up both labels. The adult upper limits are 100 mg a day for B6, 35 mg for niacin, and 1,000 mcg for folic acid.",
    citations: [
      ods("VitaminB6", "Vitamin B6", "100 mg upper limit and nerve damage"),
      ods("Niacin", "Niacin", "35 mg upper limit and effects of high doses"),
      ods("Folate", "Folate", "1,000 mcg upper limit for folic acid"),
    ],
  },
  {
    id: "vitamin-a-double",
    a: ["vitamin-a"],
    b: ["fish-oil"],
    severity: "caution",
    title: "Vitamin A with cod liver oil",
    detail:
      "Cod liver oil contains preformed vitamin A. Regular fish oil usually does not. Preformed vitamin A builds up in the liver, and too much can damage it. High intakes in pregnancy can cause birth defects.",
    action:
      "If your fish oil is cod liver oil, add up the vitamin A and stay under 3,000 mcg a day in total. If it is regular fish oil with no vitamin A on the label, this does not apply.",
    citations: [
      ods("VitaminA", "Vitamin A", "3,000 mcg upper limit, liver effects, and birth defects"),
    ],
  },
  {
    id: "vitamin-e-k",
    a: ["vitamin-e"],
    b: ["vitamin-k2"],
    severity: "caution",
    title: "High-dose vitamin E may work against vitamin K",
    detail:
      "In two 12-week trials, 1,000 IU of vitamin E a day worsened one blood marker of vitamin K status. Other markers did not change, and nobody knows whether it affects health.",
    action:
      "Avoid high-dose vitamin E if you take K2 for a reason. The small amount in a multivitamin was not what was tested.",
    citations: [
      pubmed("15213041", "Vitamin E and vitamin K status (2004)", "1,000 IU a day raised PIVKA-II, a marker of low vitamin K"),
    ],
  },
  {
    id: "glucose-lowering-stack",
    a: GLUCOSE_LOWERING,
    b: GLUCOSE_LOWERING,
    severity: "caution",
    title: "Two supplements that may lower blood sugar",
    detail:
      "Each of these has lowered some measure of blood sugar in pooled trials, mostly in people with type 2 diabetes. Combinations have barely been studied.",
    action:
      "If you have diabetes or get low blood sugar, do not combine them without medical advice. If you do not, start one at a time and watch for shakiness or dizziness.",
    citations: [
      pubmed("36467075", "Berberine and blood sugar: a meta-analysis (2022)", "Lower fasting glucose and HbA1c in type 2 diabetes"),
      pubmed("33199187", "Alpha-lipoic acid and blood sugar: a meta-analysis (2021)", "Effects on glucose markers in adults"),
      pubmed("32730903", "Chromium and blood sugar: a meta-analysis (2020)", "Lower glucose and HbA1c in type 2 diabetes"),
      pubmed("36837450", "Fenugreek and blood sugar: a meta-analysis (2023)", "Lower HbA1c; no clear change in fasting glucose"),
      pubmed("34187442", "Apple cider vinegar and blood sugar: a meta-analysis (2021)", "Lower fasting glucose and HbA1c"),
    ],
  },
  {
    id: "thyroid-active-stack",
    a: ["ashwagandha"],
    b: ["iodine"],
    severity: "caution",
    title: "Two supplements that affect the thyroid",
    detail:
      "Ashwagandha raised thyroid hormone levels in a small trial, and a few cases of an overactive thyroid have been reported. Your thyroid uses iodine to make its hormones, and too much can cause thyroid problems. The pair has not been studied together.",
    action:
      "Avoid the combination if you have any thyroid condition. Otherwise, do not take iodine on top of ashwagandha unless you know you are low in it.",
    citations: [
      ods("Ashwagandha", "Ashwagandha", "Raised thyroid hormones; thyrotoxicosis case reports"),
      pubmed("28829155", "Ashwagandha in subclinical hypothyroidism (2018)", "Raised T3 and T4 over eight weeks"),
      ods("Iodine", "Iodine", "Too much iodine can cause thyroid problems"),
    ],
  },
  {
    id: "blood-pressure-lowering-stack",
    a: PRESSURE_LOWERING,
    b: PRESSURE_LOWERING,
    severity: "caution",
    title: "Two supplements that lower blood pressure",
    detail:
      "In pooled trials, each of these lowered systolic pressure by about 4 to 5 points on average. Nobody has shown how much they lower it together.",
    action:
      "This is unlikely to matter if your blood pressure is normal or high. If yours runs low, or you feel dizzy when you stand up, take one at most.",
    citations: [
      pubmed("18554422", "Garlic and blood pressure: a meta-analysis (2008)", "About 4.6 mm Hg lower systolic pressure"),
      pubmed("23596162", "Nitrate and beetroot juice: a meta-analysis (2013)", "About 4.4 mm Hg lower systolic pressure"),
      pubmed("22137067", "L-arginine and blood pressure: a meta-analysis (2011)", "About 5.4 mm Hg lower systolic pressure"),
    ],
  },

  /* ---------------- timing ---------------- */
  {
    id: "calcium-iron",
    a: ["calcium"],
    b: ["iron", "multivitamin"],
    severity: "timing",
    title: "Calcium reduces iron absorption",
    detail:
      "In a study of 61 people, every calcium supplement tested reduced iron absorption when the two were taken with food. The NIH describes the long-term effect as unsettled. Many multivitamins contain iron too, and the same applies to them.",
    action:
      "Take them at different meals. No study has set an exact number of hours.",
    citations: [
      pubmed("1984334", "Calcium supplementation: effect on iron absorption (1991)", "Reduced absorption of supplemental iron taken with food"),
      ods("Iron", "Iron", "Calcium might reduce iron absorption; not definitively established"),
    ],
  },
  {
    id: "calcium-zinc",
    a: ["calcium"],
    b: ["zinc"],
    severity: "timing",
    title: "Calcium reduces zinc absorption",
    detail:
      "In a 1997 study, a 600 mg calcium supplement cut the zinc absorbed from a meal by half.",
    action: "Take them at different meals.",
    citations: [
      pubmed("9174476", "High calcium intakes and zinc absorption (1997)", "600 mg of calcium reduced zinc absorption from a meal by 50 percent"),
    ],
  },
  {
    id: "iron-zinc",
    a: ["iron"],
    b: ["zinc"],
    severity: "timing",
    title: "Iron can reduce zinc absorption",
    detail:
      "The NIH says 25 mg or more of iron taken at the same time as zinc can reduce how much zinc you absorb. In one study the effect appeared on an empty stomach and disappeared when the same doses were taken with a meal.",
    action: "Take them at different meals if your iron dose is 25 mg or more.",
    citations: [
      ods("Zinc", "Zinc", "Iron at 25 mg or more can reduce zinc absorption"),
      pubmed("3973750", "Oral iron and zinc absorption (1985)", "The effect was seen in water when fasting, and not with a meal"),
    ],
  },
  {
    id: "green-tea-iron",
    a: ["iron"],
    b: ["green-tea-extract", "matcha", "caffeine"],
    severity: "timing",
    title: "Tea and coffee block iron",
    detail:
      "Plant compounds called polyphenols in tea and coffee cut iron absorption from a meal by more than half in one study. Green tea extract and matcha contain them too. Caffeine is not the cause, so a plain caffeine tablet is not a known problem.",
    action:
      "Take iron at a different time from tea, coffee, matcha, or green tea extract.",
    citations: [
      pubmed("10999016", "Tea, coffee, and iron absorption (1999)", "Polyphenol-rich drinks cut iron absorption in a dose-dependent way"),
    ],
  },
  {
    id: "curcumin-iron",
    a: ["curcumin"],
    b: ["iron"],
    severity: "timing",
    title: "High-dose turmeric may block iron",
    detail:
      "Curcumin binds iron in the gut. A 2019 case report described a man who became iron deficient while taking six turmeric extract capsules a day, and who recovered after he stopped. That is one person, so the size of the risk is unknown.",
    action:
      "Take them at different times. If you take iron because you are deficient, consider stopping the turmeric until your levels recover.",
    citations: [
      pubmed("30899609", "Iron deficiency anemia due to high-dose turmeric (2019)", "Single case report"),
    ],
  },
  {
    id: "magnesium-iron",
    a: ["magnesium-glycinate"],
    b: ["iron"],
    severity: "timing",
    title: "High-dose magnesium may block iron",
    detail:
      "In lab studies, magnesium laxatives such as magnesium oxide interfere with iron. A 2019 case report described a woman whose iron tablets did not work while she was overusing magnesium laxatives. Normal supplement doses have not been shown to cause this.",
    action: "Take them at different meals, especially if your magnesium is oxide or a laxative.",
    citations: [
      pubmed("31384293", "Iron deficiency anemia induced by magnesium overuse (2019)", "Single case report of laxative overuse"),
    ],
  },
  {
    id: "fibre-blocks",
    a: ["psyllium"],
    b: ["iron", "zinc", "calcium", "magnesium-glycinate", "multivitamin"],
    severity: "timing",
    title: "Psyllium can hold on to minerals",
    detail:
      "MedlinePlus says psyllium can reduce iron absorption. For calcium, magnesium, and zinc, the effect has been shown in rats, so it is less certain in people.",
    action: "Take minerals one hour before psyllium or four hours after it.",
    citations: [
      medline("866", "Blond psyllium", "Take iron one hour before or four hours after psyllium"),
      pubmed("15322358", "Psyllium and mineral absorption in rats (2004)", "Lower calcium, magnesium, and zinc absorption; an animal study"),
    ],
  },

  /* ---------------- fine together ---------------- */
  {
    id: "vitamin-c-iron-synergy",
    a: ["vitamin-c"],
    b: ["iron"],
    severity: "synergy",
    title: "Vitamin C helps you absorb iron",
    detail:
      "Vitamin C increases absorption of the type of iron found in plants and most supplements.",
    action: "You can take them at the same time.",
    citations: [ods("Iron", "Iron", "Vitamin C enhances absorption of nonheme iron")],
  },
  {
    id: "vitamin-c-b12",
    a: ["vitamin-c"],
    b: ["vitamin-b12"],
    severity: "synergy",
    title: "Vitamin C does not block B12",
    detail: "In a 1982 study, 1 g of vitamin C did not reduce B12 absorption.",
    action: "You can take them at the same time.",
    citations: [
      pubmed("7112085", "Megadose vitamin C and B12 absorption (1982)", "1 g of vitamin C did not reduce B12 absorption"),
    ],
  },
  {
    id: "vitamin-c-zinc",
    a: ["vitamin-c"],
    b: ["zinc"],
    severity: "synergy",
    title: "Vitamin C and zinc have been tested together",
    detail:
      "A 2021 trial gave adults with COVID-19 both for 10 days. The combination did not shorten the illness, and the trial was not designed to test whether they affect each other's absorption.",
    action: "You can take them at the same time. Keep zinc at or below 40 mg a day.",
    citations: [
      pubmed("33576820", "High-dose zinc and vitamin C in COVID-19 (2021)", "Randomized trial that included a combined group"),
      ods("Zinc", "Zinc", "40 mg upper limit"),
    ],
  },
  {
    id: "d-magnesium-synergy",
    a: ["vitamin-d3"],
    b: ["magnesium-glycinate"],
    severity: "synergy",
    title: "Vitamin D and magnesium work together",
    detail:
      "Your body uses magnesium to process vitamin D. In a 12-week trial, people taking both had a bigger rise in vitamin D levels than people taking vitamin D alone.",
    action: "You can take them at the same time, with a meal.",
    citations: [
      pubmed("35576873", "Combined magnesium and vitamin D trial (2022)", "Larger rise in vitamin D with both"),
      pubmed("30541089", "Magnesium and vitamin D metabolism trial (2018)", "Magnesium affected vitamin D levels"),
    ],
  },
  {
    id: "d-calcium",
    a: ["vitamin-d3"],
    b: ["calcium"],
    severity: "synergy",
    title: "Vitamin D helps you absorb calcium",
    detail: "This is why the two are often sold in one tablet.",
    action:
      "You can take them at the same time. Take no more than 500 mg of calcium at once, because you absorb smaller doses better.",
    citations: [ods("Calcium", "Calcium", "Vitamin D and absorption; 500 mg per dose")],
  },
  {
    id: "d-k2-synergy",
    a: ["vitamin-d3"],
    b: ["vitamin-k2"],
    severity: "synergy",
    title: "Vitamin D and K2 are often paired",
    detail:
      "A small 2020 trial gave people with type 2 diabetes both together. The popular claim that you need K2 whenever you take vitamin D has not been proven.",
    action: "You can take them at the same time, with a meal that contains fat.",
    citations: [
      pubmed("32831908", "Vitamins D3 and K2 in type 2 diabetes (2020)", "Randomized trial that included a combined group"),
    ],
  },
  {
    id: "d-fish-oil",
    a: ["vitamin-d3"],
    b: ["fish-oil"],
    severity: "synergy",
    title: "Vitamin D and fish oil were tested together for years",
    detail:
      "The VITAL trial followed almost 26,000 adults for about five years, and a quarter of them were assigned to both. It reported no excess bleeding or other serious side effects from fish oil.",
    action: "You can take them at the same time, with a meal.",
    citations: [
      pubmed("30415637", "VITAL trial: omega-3 (2019)", "Two-by-two design with vitamin D; no excess serious side effects"),
    ],
  },
  {
    id: "magnesium-zinc-timing",
    a: ["magnesium-glycinate"],
    b: ["zinc"],
    severity: "synergy",
    title: "Magnesium and zinc are fine at normal doses",
    detail:
      "Zinc reduced magnesium absorption in a study that used 142 mg of zinc a day, which is more than three times the adult upper limit.",
    action: "You can take them at the same time. Keep zinc at or below 40 mg a day.",
    citations: [
      pubmed("7836627", "Zinc and magnesium balance (1994)", "142 mg a day of zinc reduced magnesium absorption"),
      ods("Zinc", "Zinc", "40 mg upper limit"),
    ],
  },
  {
    id: "melatonin-magnesium",
    a: ["melatonin"],
    b: ["magnesium-glycinate"],
    severity: "synergy",
    title: "Melatonin and magnesium have been tested together",
    detail:
      "A trial of 43 older adults with insomnia gave half of them 5 mg of melatonin with 225 mg of magnesium and some zinc each night. They slept better than the placebo group.",
    action: "You can take them at the same time, before bed.",
    citations: [
      pubmed("21226679", "Melatonin, magnesium, and zinc for insomnia (2011)", "Better sleep scores than placebo"),
    ],
  },
  {
    id: "magnesium-b6",
    a: ["magnesium-glycinate"],
    b: ["vitamin-b6"],
    severity: "synergy",
    title: "Magnesium and B6 have been tested together",
    detail:
      "An eight-week trial gave stressed adults 300 mg of magnesium with 30 mg of B6. Side effects were no more common than with magnesium alone.",
    action: "You can take them at the same time. Keep B6 well under 100 mg a day.",
    citations: [
      pubmed("30562392", "Magnesium with vitamin B6 for stress (2018)", "Randomized comparison with magnesium alone"),
      ods("VitaminB6", "Vitamin B6", "100 mg upper limit"),
    ],
  },
  {
    id: "caffeine-theanine-synergy",
    a: ["caffeine"],
    b: ["l-theanine"],
    severity: "synergy",
    title: "Caffeine and L-theanine work well together",
    detail:
      "In a trial of 27 people, 50 mg of caffeine with 100 mg of L-theanine improved speed and accuracy on an attention task.",
    action: "You can take them at the same time.",
    citations: [
      pubmed("18681988", "L-theanine and caffeine on attention and mood (2008)", "Better attention-switching with the combination"),
    ],
  },
  {
    id: "creatine-caffeine",
    a: ["creatine"],
    b: ["caffeine"],
    severity: "info",
    title: "Caffeine might reduce the benefit of creatine",
    detail:
      "A 1996 study of nine men found that caffeine cancelled the strength benefit of creatine, even though creatine still built up in the muscle. It was very small and tested large daily doses, so it does not settle the question.",
    action:
      "You can take both. If you want to be careful, take your creatine at a different time from a large dose of caffeine.",
    citations: [
      pubmed("8929583", "Caffeine and creatine loading (1996)", "Nine men; creatine's strength benefit was lost with caffeine"),
    ],
  },
  {
    id: "creatine-beta-alanine",
    a: ["creatine"],
    b: ["beta-alanine"],
    severity: "synergy",
    title: "Creatine and beta-alanine can be combined",
    detail:
      "A 2025 review of seven trials found that the pair helped with short, intense exercise more than either one alone. It did not add to maximum strength.",
    action: "You can take them at the same time.",
    citations: [
      pubmed("40647180", "Creatine with beta-alanine: a systematic review (2025)", "Seven randomized trials"),
    ],
  },
  {
    id: "creatine-whey",
    a: ["creatine"],
    b: ["whey-protein"],
    severity: "synergy",
    title: "Creatine and whey can be combined",
    detail:
      "An 11-week training study gave both to one group of lifters, who gained strength and muscle size compared with a group that took only carbohydrate.",
    action: "You can mix them in the same shake.",
    citations: [
      pubmed("17277594", "Whey, creatine, and resistance training (2007)", "Randomized trial that included a combined group"),
    ],
  },
  {
    id: "coq10-statin-like",
    a: ["red-yeast-rice"],
    b: ["coq10"],
    severity: "synergy",
    title: "CoQ10 with red yeast rice",
    detail:
      "Red yeast rice contains the same compound as the drug lovastatin. A 2018 analysis of 12 trials found that CoQ10 eased muscle symptoms in people taking statins. It has not been tested the same way with red yeast rice.",
    action:
      "You can take both. CoQ10 does not make red yeast rice safe, so stop and see a doctor if you have muscle pain or weakness.",
    citations: [
      pubmed("30371340", "CoQ10 and statin muscle symptoms: a meta-analysis (2018)", "Eased muscle pain and weakness in statin users"),
      pubmed("28093797", "Red yeast rice adverse reactions in Italy (2017)", "Contains the same compound as lovastatin"),
    ],
  },
  {
    id: "selenium-coq10",
    a: ["selenium"],
    b: ["coq10"],
    severity: "synergy",
    title: "Selenium and CoQ10 have been tested together",
    detail:
      "A five-year Swedish trial gave 443 adults aged 70 to 88 both or a placebo. Fewer people in the combined group died of heart disease.",
    action: "You can take both. Keep selenium under 400 mcg a day in total.",
    citations: [
      pubmed("22626835", "Selenium with CoQ10 in older adults (2013)", "Five-year randomized trial"),
      ods("Selenium", "Selenium", "400 mcg upper limit"),
    ],
  },
  {
    id: "glucosamine-chondroitin",
    a: ["glucosamine"],
    b: ["chondroitin"],
    severity: "synergy",
    title: "Glucosamine and chondroitin are fine together",
    detail:
      "A 24-week trial gave the pair to one group of people with knee arthritis. Side effects were mild and similar across the groups. Overall, the pair did not reduce pain better than placebo.",
    action: "You can take them at the same time, though they may not help.",
    citations: [
      pubmed("16495392", "GAIT trial: glucosamine and chondroitin (2006)", "Mild side effects spread evenly; no overall pain benefit"),
    ],
  },

  /* ---------------- entry pages only ---------------- */
  {
    id: "cyp-inhibitor-stack",
    entryOnly: true,
    a: ["flag:cyp-inhibitor"],
    b: ["flag:cyp-inhibitor"],
    severity: "caution",
    title: "Two supplements that slow drug metabolism",
    detail:
      "Curcumin with piperine and berberine both inhibit the CYP enzymes that clear a long list of medications. The result is higher blood levels of those medications than prescribed.",
    action:
      "Low risk if you take no prescription medication. If you do, have a pharmacist check the specific combination.",
  },
  {
    id: "hormonal-stack",
    entryOnly: true,
    a: ["flag:hormonal"],
    b: ["flag:hormonal"],
    severity: "caution",
    title: "Two supplements acting on hormones",
    detail:
      "DHEA converts into testosterone and oestrogen; black cohosh and saw palmetto also act on hormonal pathways. Stacking them makes the net effect unpredictable, and none of them is inert.",
    action:
      "Take one at most. Anyone with a hormone-sensitive condition — including breast, ovarian or prostate cancer — should not take these without medical advice.",
  },
  {
    id: "glucose-opposing",
    entryOnly: true,
    a: ["flag:glucose-raising"],
    b: ["flag:glucose-lowering"],
    severity: "caution",
    title: "Two supplements pulling blood sugar in opposite directions",
    detail:
      "High-dose niacin raises blood glucose and worsens insulin resistance — one of the harms found in HPS2-THRIVE — and CLA has shown the same signal. Pairing either with berberine, alpha-lipoic acid or fenugreek means paying for two supplements that partly cancel.",
    action:
      "Drop the one raising it. The small amount of niacin in a B-complex is not the issue; standalone gram doses are.",
  },
];

/* ------------------------------------------------------------------ */
/* Medications                                                          */
/* ------------------------------------------------------------------ */

export const MEDICATIONS: Medication[] = [
  { slug: "warfarin", name: "Warfarin", aka: ["Coumadin", "Jantoven"], note: "Anticoagulant" },
  { slug: "doac", name: "Apixaban / rivaroxaban / dabigatran", aka: ["Eliquis", "Xarelto", "Pradaxa", "DOAC"], note: "Anticoagulant" },
  { slug: "aspirin", name: "Aspirin (daily low dose)", note: "Antiplatelet" },
  { slug: "ssri", name: "SSRI or SNRI antidepressant", aka: ["Sertraline", "Fluoxetine", "Escitalopram", "Venlafaxine", "Duloxetine", "Zoloft", "Prozac", "Lexapro"], note: "Antidepressant" },
  { slug: "maoi", name: "MAO inhibitor", aka: ["Phenelzine", "Tranylcypromine", "Selegiline"], note: "Antidepressant" },
  { slug: "triptan", name: "Triptan for migraine", aka: ["Sumatriptan", "Imitrex", "Rizatriptan"], note: "Migraine" },
  { slug: "tramadol", name: "Tramadol", note: "Opioid analgesic" },
  { slug: "levothyroxine", name: "Levothyroxine", aka: ["Synthroid", "Thyroxine", "T4"], note: "Thyroid replacement" },
  { slug: "statin", name: "Statin", aka: ["Atorvastatin", "Simvastatin", "Rosuvastatin", "Lipitor", "Crestor"], note: "Cholesterol" },
  { slug: "metformin", name: "Metformin", aka: ["Glucophage"], note: "Diabetes" },
  { slug: "insulin-sulfonylurea", name: "Insulin or sulfonylurea", aka: ["Gliclazide", "Glipizide", "Glimepiride"], note: "Diabetes" },
  { slug: "ace-arb", name: "ACE inhibitor or ARB", aka: ["Lisinopril", "Ramipril", "Losartan", "Valsartan"], note: "Blood pressure" },
  { slug: "potassium-sparing-diuretic", name: "Potassium-sparing diuretic", aka: ["Spironolactone", "Amiloride", "Eplerenone"], note: "Blood pressure / heart failure" },
  { slug: "antihypertensive", name: "Other blood pressure medication", aka: ["Amlodipine", "Bisoprolol", "Atenolol", "Beta blocker"], note: "Blood pressure" },
  { slug: "levodopa", name: "Levodopa", aka: ["Sinemet", "Madopar", "Co-careldopa"], note: "Parkinson's" },
  { slug: "quinolone-tetracycline", name: "Quinolone or tetracycline antibiotic", aka: ["Ciprofloxacin", "Levofloxacin", "Doxycycline", "Minocycline"], note: "Antibiotic" },
  { slug: "oral-contraceptive", name: "Oral contraceptive", aka: ["The pill", "Combined pill"], note: "Contraception" },
  { slug: "immunosuppressant", name: "Immunosuppressant", aka: ["Ciclosporin", "Tacrolimus", "Azathioprine", "Methotrexate"], note: "Transplant / autoimmune" },
  { slug: "antiretroviral", name: "HIV antiretroviral", aka: ["Protease inhibitor", "Saquinavir", "Ritonavir"], note: "HIV" },
  { slug: "anticonvulsant", name: "Anticonvulsant", aka: ["Phenytoin", "Carbamazepine", "Valproate", "Lamotrigine"], note: "Epilepsy" },
  { slug: "ppi", name: "Proton pump inhibitor", aka: ["Omeprazole", "Lansoprazole", "Esomeprazole", "Pantoprazole"], note: "Acid reflux" },
  { slug: "benzo-z-drug", name: "Benzodiazepine or Z-drug", aka: ["Diazepam", "Lorazepam", "Zopiclone", "Zolpidem", "Ambien"], note: "Sedative" },
  { slug: "nitroglycerin", name: "Nitroglycerin / nitrates", aka: ["GTN", "Isosorbide"], note: "Angina" },
];

export const MEDICATION_RULES: MedicationRule[] = [
  {
    id: "warfarin-vitamin-k",
    medication: "warfarin",
    conflicts: ["flag:vitamin-k"],
    severity: "avoid",
    title: "Vitamin K directly opposes warfarin",
    detail:
      "Warfarin works by blocking vitamin K recycling. Supplemental vitamin K counteracts it and will lower your INR, reducing protection against clots.",
    action:
      "Do not start vitamin K while on warfarin. Consistency matters more than avoidance — if you already take it, do not stop abruptly either; tell your anticoagulation clinic.",
  },
  {
    id: "warfarin-antiplatelet",
    medication: "warfarin",
    conflicts: ["flag:antiplatelet", "flag:antiplatelet-mild"],
    severity: "caution",
    title: "Added bleeding risk on warfarin",
    detail:
      "Fish oil, vitamin E, ginkgo, garlic and curcumin each affect platelets or clotting. On top of warfarin, that raises bleeding risk beyond what your INR reflects, because INR does not measure platelet function.",
    action:
      "Tell your anticoagulation clinic about every one of these. Do not start or stop them without telling them, since dose adjustments may be needed.",
  },
  {
    id: "warfarin-glucosamine",
    medication: "warfarin",
    conflicts: ["glucosamine", "coq10"],
    severity: "caution",
    title: "Reported INR changes on warfarin",
    detail:
      "Glucosamine has been linked to raised INR in case reports and pharmacovigilance data. CoQ10 structurally resembles vitamin K and has been reported to reduce INR.",
    action: "Mention these to your clinic and check your INR more often if you start one.",
  },
  {
    id: "doac-antiplatelet",
    medication: "doac",
    conflicts: ["flag:antiplatelet", "flag:antiplatelet-mild"],
    severity: "caution",
    title: "Added bleeding risk on a DOAC",
    detail:
      "There is no INR to monitor with these drugs, so added antiplatelet effect from supplements is invisible until a bleed happens.",
    action:
      "Keep the total number of platelet-affecting supplements low, and stop them 7–10 days before any procedure.",
  },
  {
    id: "aspirin-antiplatelet",
    medication: "aspirin",
    conflicts: ["flag:antiplatelet", "flag:antiplatelet-mild"],
    severity: "caution",
    title: "Antiplatelet effects add to aspirin",
    detail:
      "Aspirin already irreversibly inhibits platelets for their whole lifespan. Supplements that affect platelet aggregation add to that.",
    action: "Usually tolerable, but stop supplements before surgery and watch for easy bruising or nosebleeds.",
  },
  {
    id: "ssri-serotonergic",
    medication: "ssri",
    conflicts: ["flag:serotonergic"],
    severity: "avoid",
    title: "Serotonin syndrome risk with an antidepressant",
    detail:
      "5-HTP and St John's Wort both raise serotonin. Added to an SSRI or SNRI, this can cause serotonin syndrome, which can be life-threatening. St John's Wort also induces the enzymes that clear many antidepressants, which can cause withdrawal.",
    action: "Do not take these alongside your antidepressant. Speak to your prescriber before starting anything serotonergic.",
  },
  {
    id: "maoi-serotonergic",
    medication: "maoi",
    conflicts: ["flag:serotonergic", "flag:monoamine-active", "flag:stimulant"],
    severity: "avoid",
    title: "Dangerous combination with an MAO inhibitor",
    detail:
      "MAOIs block the breakdown of monoamines. Supplements that raise serotonin or noradrenaline can produce hypertensive crisis or serotonin syndrome, both medical emergencies.",
    action: "Do not combine. This is one of the few supplement interactions that can kill quickly.",
  },
  {
    id: "triptan-serotonergic",
    medication: "triptan",
    conflicts: ["flag:serotonergic"],
    severity: "avoid",
    title: "Serotonergic supplement with a triptan",
    detail: "Triptans are serotonin receptor agonists; adding a serotonin precursor raises the risk of serotonin syndrome.",
    action: "Avoid the combination.",
  },
  {
    id: "tramadol-serotonergic",
    medication: "tramadol",
    conflicts: ["flag:serotonergic"],
    severity: "avoid",
    title: "Serotonergic supplement with tramadol",
    detail:
      "Tramadol inhibits serotonin reuptake as well as acting on opioid receptors, and also lowers the seizure threshold.",
    action: "Avoid the combination.",
  },
  {
    id: "levothyroxine-minerals",
    medication: "levothyroxine",
    conflicts: ["calcium", "iron", "magnesium-glycinate", "flag:multi", "flag:contains-iron", "flag:contains-calcium"],
    severity: "timing",
    title: "Minerals bind levothyroxine in the gut",
    detail:
      "Calcium, iron and magnesium form insoluble complexes with levothyroxine and can reduce its absorption enough to change your thyroid blood tests and your symptoms.",
    action:
      "Take levothyroxine on an empty stomach and keep all mineral supplements at least 4 hours away. Most people take the thyroid tablet on waking and the minerals with dinner.",
  },
  {
    id: "levothyroxine-thyroid-active",
    medication: "levothyroxine",
    conflicts: ["flag:thyroid-active"],
    severity: "caution",
    title: "Supplement that alters thyroid function",
    detail:
      "Ashwagandha raises T3 and T4 and has caused thyrotoxicosis in case reports. Iodine can swing thyroid function in either direction. On replacement therapy, either can destabilise your dose.",
    action: "Avoid, or have thyroid function retested 6–8 weeks after starting.",
  },
  {
    id: "statin-red-yeast-rice",
    medication: "statin",
    conflicts: ["red-yeast-rice"],
    severity: "avoid",
    title: "Red yeast rice is a statin",
    detail:
      "Monacolin K is lovastatin. Taking red yeast rice alongside a prescription statin is taking two statins, raising the risk of muscle breakdown and liver injury — with no control over the extra dose, since one US study found product content varying more than sixtyfold.",
    action: "Stop the red yeast rice. If you want a higher statin dose, ask your prescriber.",
  },
  {
    id: "statin-niacin",
    medication: "statin",
    conflicts: ["flag:multi"],
    severity: "info",
    title: "Niacin in your multivitamin is not a problem",
    detail:
      "High-dose niacin (1–2 g) alongside a statin raises myopathy risk, but the 20 mg or so in a multivitamin is nowhere near that. Worth knowing only so you do not add a separate high-dose niacin product.",
    action: "No action needed unless you take standalone niacin above 500 mg.",
  },
  {
    id: "statin-coq10",
    medication: "statin",
    conflicts: ["coq10"],
    severity: "synergy",
    title: "CoQ10 alongside a statin",
    detail:
      "Statins measurably lower circulating CoQ10. Whether replacing it helps with muscle aches is genuinely unsettled, but the risk is close to zero.",
    action: "Reasonable to try for statin-associated muscle symptoms. Take with a fatty meal.",
  },
  {
    id: "metformin-b12",
    medication: "metformin",
    conflicts: ["vitamin-b12"],
    severity: "synergy",
    title: "B12 is a good idea on metformin",
    detail:
      "Long-term metformin reduces B12 absorption, and the resulting deficiency can be mistaken for diabetic neuropathy because it causes the same numbness and tingling.",
    action: "Keep the B12. Ask for a B12 level if you have any numbness or tingling.",
  },
  {
    id: "metformin-glucose-lowering",
    medication: "metformin",
    conflicts: ["flag:glucose-lowering"],
    severity: "caution",
    title: "Supplement adds to your diabetes medication",
    detail:
      "Berberine lowers glucose comparably to metformin itself, and alpha-lipoic acid improves insulin sensitivity. Stacked with metformin, blood sugar can drop further than intended.",
    action:
      "Monitor your blood glucose if you start one, and tell your prescriber — your medication dose may need reducing.",
  },
  {
    id: "diabetes-niacin",
    medication: "metformin",
    conflicts: ["niacin", "flag:glucose-raising"],
    severity: "caution",
    title: "Niacin raises blood glucose",
    detail:
      "High-dose niacin worsens insulin resistance and raised the incidence of diabetes complications in HPS2-THRIVE. On diabetes medication it works directly against what you are treating.",
    action:
      "Avoid gram-dose niacin. Tell your prescriber if you take it, and monitor your glucose if you stop.",
  },
  {
    id: "insulin-glucose-lowering",
    medication: "insulin-sulfonylurea",
    conflicts: ["flag:glucose-lowering"],
    severity: "avoid",
    title: "Hypoglycaemia risk with insulin or a sulfonylurea",
    detail:
      "Unlike metformin, insulin and sulfonylureas can drive blood sugar dangerously low on their own. Adding a glucose-lowering supplement meaningfully raises the risk of a serious hypo.",
    action: "Do not start these without your prescriber adjusting your medication and a plan for monitoring.",
  },
  {
    id: "ace-arb-potassium",
    medication: "ace-arb",
    conflicts: ["potassium"],
    severity: "avoid",
    title: "Potassium with an ACE inhibitor or ARB",
    detail:
      "These drugs raise potassium by design. Adding supplemental potassium can cause hyperkalaemia, which causes dangerous heart rhythm disturbances and often has no warning symptoms.",
    action: "Do not take potassium supplements or potassium-based salt substitutes on these drugs without a blood test.",
  },
  {
    id: "diuretic-potassium",
    medication: "potassium-sparing-diuretic",
    conflicts: ["potassium"],
    severity: "avoid",
    title: "Potassium with a potassium-sparing diuretic",
    detail:
      "Spironolactone and amiloride retain potassium. Supplementing on top is a well-recognised cause of life-threatening hyperkalaemia.",
    action: "Do not combine.",
  },
  {
    id: "antihypertensive-bp-lowering",
    medication: "antihypertensive",
    conflicts: ["flag:blood-pressure-lowering"],
    severity: "caution",
    title: "Added blood pressure lowering",
    detail:
      "Garlic, beetroot nitrate and magnesium each lower blood pressure modestly. On medication, the combination can cause dizziness on standing.",
    action: "Monitor at home for a couple of weeks after starting, and stand up slowly.",
  },
  {
    id: "antihypertensive-stimulant",
    medication: "antihypertensive",
    conflicts: ["flag:blood-pressure-raising", "flag:stimulant"],
    severity: "caution",
    title: "Stimulant working against your blood pressure medication",
    detail:
      "Yohimbine raises blood pressure and heart rate directly, working against the drug you are taking to lower them.",
    action: "Avoid yohimbine. Keep caffeine moderate and consistent.",
  },
  {
    id: "levodopa-b6",
    medication: "levodopa",
    conflicts: ["vitamin-b6", "flag:multi"],
    severity: "caution",
    title: "Vitamin B6 can reduce levodopa's effect",
    detail:
      "B6 accelerates the breakdown of levodopa outside the brain. Modern combination products with carbidopa largely prevent this, but the interaction still matters at high B6 doses.",
    action:
      "Avoid standalone high-dose B6. A multivitamin is usually fine if your levodopa includes carbidopa or benserazide — check with your pharmacist.",
  },
  {
    id: "antibiotic-minerals",
    medication: "quinolone-tetracycline",
    conflicts: ["calcium", "iron", "zinc", "magnesium-glycinate", "flag:multi", "flag:contains-iron", "flag:contains-calcium"],
    severity: "timing",
    title: "Minerals stop these antibiotics working",
    detail:
      "Calcium, iron, zinc and magnesium chelate quinolone and tetracycline antibiotics in the gut, which can reduce absorption enough to cause treatment failure.",
    action:
      "Take the antibiotic 2 hours before or 4–6 hours after any mineral supplement, for the whole course. This is the single most commonly missed timing interaction.",
  },
  {
    id: "contraceptive-sjw",
    medication: "oral-contraceptive",
    conflicts: ["st-johns-wort"],
    severity: "avoid",
    title: "St John's Wort can cause contraceptive failure",
    detail:
      "It induces CYP3A4, speeding up clearance of the hormones in the pill. Breakthrough bleeding and unplanned pregnancies are documented.",
    action: "Do not combine. Use additional contraception for at least 28 days after stopping St John's Wort.",
  },
  {
    id: "immunosuppressant-sjw",
    medication: "immunosuppressant",
    conflicts: ["st-johns-wort"],
    severity: "avoid",
    title: "St John's Wort can cause transplant rejection",
    detail:
      "It cuts ciclosporin and tacrolimus blood levels substantially. Acute rejection episodes in transplant recipients have been reported and are the reason this interaction is in every pharmacology textbook.",
    action: "Do not take St John's Wort. Tell your transplant team about every supplement you take.",
  },
  {
    id: "immunosuppressant-live",
    medication: "immunosuppressant",
    conflicts: ["flag:live-organism", "flag:immunomodulator"],
    severity: "caution",
    title: "Live organisms and immune-active herbs while immunosuppressed",
    detail:
      "Probiotic bacteraemia and fungaemia have been reported in immunocompromised patients. Immune-stimulating herbs may also work against the drug's purpose.",
    action: "Clear these with your specialist team before taking them.",
  },
  {
    id: "antiretroviral-sjw",
    medication: "antiretroviral",
    conflicts: ["st-johns-wort", "garlic-extract"],
    severity: "avoid",
    title: "Risk of HIV treatment failure",
    detail:
      "St John's Wort substantially reduces protease inhibitor levels, and garlic supplements cut saquinavir levels by about half in a clinical study. Subtherapeutic levels allow resistance to develop.",
    action: "Do not take either. Check every supplement with your HIV pharmacist.",
  },
  {
    id: "anticonvulsant-cbd",
    medication: "anticonvulsant",
    conflicts: ["cbd-oil"],
    severity: "avoid",
    title: "CBD raises anticonvulsant blood levels",
    detail:
      "CBD inhibits CYP3A4 and CYP2C19 and markedly raises levels of clobazam's active metabolite, with valproate co-administration also associated with raised liver enzymes. These were among the main adverse findings in the trials that got CBD approved as a drug.",
    action:
      "Do not add CBD to anticonvulsant therapy without your neurologist. Dose adjustment and liver monitoring are part of how it is used clinically.",
  },
  {
    id: "anticonvulsant-ginkgo",
    medication: "anticonvulsant",
    conflicts: ["ginkgo", "st-johns-wort"],
    severity: "caution",
    title: "Seizure control may be affected",
    detail:
      "Ginkgo seed contains ginkgotoxin and has been associated with seizures; St John's Wort induces the enzymes that clear phenytoin and carbamazepine, lowering their levels.",
    action: "Avoid both. Breakthrough seizures are too high a price.",
  },
  {
    id: "ppi-calcium-form",
    medication: "ppi",
    conflicts: ["calcium"],
    severity: "info",
    title: "Use calcium citrate on a PPI",
    detail:
      "Calcium carbonate needs stomach acid to dissolve. On an acid-suppressing drug, much of it goes through unabsorbed.",
    action: "Switch to calcium citrate, which does not require acid.",
  },
  {
    id: "ppi-b12",
    medication: "ppi",
    conflicts: ["vitamin-b12"],
    severity: "synergy",
    title: "B12 is worth taking on long-term acid suppression",
    detail:
      "Stomach acid is needed to release B12 from food protein. Long-term PPI use is associated with B12 deficiency.",
    action: "Keep the B12 — supplemental B12 does not need acid to be absorbed.",
  },
  {
    id: "benzo-sedative",
    medication: "benzo-z-drug",
    conflicts: ["flag:sedative", "flag:sedative-mild"],
    severity: "caution",
    title: "Additive sedation with a prescription sedative",
    detail:
      "Valerian, melatonin and ashwagandha add to the drowsiness of benzodiazepines and Z-drugs, with next-day impairment the main practical risk.",
    action: "Do not drive the next morning until you know how the combination affects you. Avoid alcohol entirely.",
  },
  {
    id: "nitrate-nac",
    medication: "nitroglycerin",
    conflicts: ["nac"],
    severity: "caution",
    title: "NAC potentiates nitrate effects",
    detail:
      "NAC increases nitroglycerin's vasodilating effect, which can cause severe headache and a drop in blood pressure.",
    action: "Mention it to your cardiologist before starting NAC.",
  },
];
