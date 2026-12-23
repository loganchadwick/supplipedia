import type { InteractionRule, Medication, MedicationRule } from "@/lib/types";

/**
 * Supplement-to-supplement rules.
 *
 * `a` and `b` each list supplement slugs or "flag:<name>" tokens. A rule fires
 * when the stack contains at least one member of `a` AND at least one member
 * of `b` (and they are not the same single item).
 */
export const INTERACTION_RULES: InteractionRule[] = [
  /* ---------------- avoid ---------------- */
  {
    id: "serotonergic-stack",
    a: ["flag:serotonergic"],
    b: ["flag:serotonergic"],
    severity: "avoid",
    title: "Two serotonin-raising supplements together",
    detail:
      "Combining supplements that each raise serotonin can cause serotonin syndrome — agitation, tremor, rapid heart rate, high temperature and, in severe cases, death. This is a predictable pharmacological effect rather than a theoretical one.",
    action:
      "Take one or the other, not both. If you also take any antidepressant, triptan, tramadol or linezolid, take neither without talking to a pharmacist.",
    citations: [
      {
        label: "NCCIH — St. John's Wort",
        url: "https://www.nccih.nih.gov/health/st-johns-wort",
        supports: "Serotonin syndrome risk with combined serotonergic agents",
      },
    ],
  },
  {
    id: "red-yeast-rice-statin-like",
    a: ["red-yeast-rice"],
    b: ["flag:hepatotoxic-risk"],
    severity: "avoid",
    title: "Red yeast rice with another liver-stressing supplement",
    detail:
      "Red yeast rice contains monacolin K, which is chemically identical to lovastatin and carries the same risk of liver enzyme elevation and muscle breakdown. Stacking it with another supplement associated with liver injury compounds that risk.",
    action:
      "Choose one. If you keep red yeast rice, have liver enzymes checked after 8–12 weeks.",
  },
  {
    id: "stimulant-stack",
    a: ["flag:stimulant"],
    b: ["flag:stimulant"],
    severity: "avoid",
    title: "Multiple stimulants stacked",
    detail:
      "Combining stimulants compounds the effect on heart rate and blood pressure in a way that is not simply additive. Yohimbine with caffeine in particular has produced hypertensive episodes and panic attacks in people with no prior history.",
    action:
      "Use one stimulant at a time, and start at the bottom of the dose range.",
  },

  /* ---------------- caution ---------------- */
  {
    id: "antiplatelet-stack",
    a: ["flag:antiplatelet"],
    b: ["flag:antiplatelet", "flag:antiplatelet-mild"],
    severity: "caution",
    title: "Several supplements that each affect platelets",
    detail:
      "Fish oil, vitamin E, ginkgo, garlic and curcumin all inhibit platelet aggregation to some degree. Individually the effect is small. Stacked three or four deep, bleeding time lengthens measurably, which matters before surgery, dental extraction, or alongside aspirin or an anticoagulant.",
    action:
      "Fine for most people, but stop all of them 7–10 days before any planned surgery or dental work, and tell your surgeon what you take.",
  },
  {
    id: "zinc-copper-depletion",
    a: ["zinc"],
    b: ["flag:multi"],
    severity: "caution",
    title: "Zinc from two sources",
    detail:
      "Your multivitamin already contains zinc. Combined with a standalone zinc supplement, daily intake can exceed the 40 mg upper limit, and sustained intake above that depletes copper — causing anaemia that does not respond to iron, and sometimes nerve damage.",
    action:
      "Check both labels and total them. If you are above 40 mg daily for more than a few weeks, add 1–2 mg of copper or drop the standalone zinc.",
  },
  {
    id: "sedative-stack",
    a: ["flag:sedative"],
    b: ["flag:sedative", "flag:sedative-mild"],
    severity: "caution",
    title: "Additive sedation",
    detail:
      "These act on overlapping pathways and their drowsiness adds up. The practical risk is next-morning impairment — driving, operating machinery — rather than anything acute.",
    action:
      "Start with one. If you combine them, do not drive until you know how the combination affects you, and do not add alcohol.",
  },
  {
    id: "glucose-lowering-stack",
    a: ["flag:glucose-lowering"],
    b: ["flag:glucose-lowering"],
    severity: "caution",
    title: "Two blood-glucose-lowering supplements",
    detail:
      "Berberine and alpha-lipoic acid both lower blood glucose by meaningful amounts. Together, and especially alongside diabetes medication, they can push blood sugar too low.",
    action:
      "If you take any diabetes medication, do not combine these without monitoring your blood glucose and telling your prescriber.",
  },
  {
    id: "thyroid-active-stack",
    a: ["flag:thyroid-active"],
    b: ["flag:thyroid-active"],
    severity: "caution",
    title: "Two supplements that act on the thyroid",
    detail:
      "Ashwagandha raises circulating thyroid hormone, and iodine affects thyroid output in both directions. Together they are an unpredictable combination, particularly with existing autoimmune thyroid disease.",
    action:
      "Avoid combining. If you have any thyroid condition, neither should be started without checking with your doctor.",
  },
  {
    id: "cyp-inhibitor-stack",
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
    id: "hepatotoxic-stack",
    a: ["flag:hepatotoxic-risk"],
    b: ["flag:hepatotoxic-risk"],
    severity: "caution",
    title: "Two supplements with liver injury reports",
    detail:
      "Supplement-associated liver injury is now one of the leading causes of acute liver failure referrals in the US, and ashwagandha and red yeast rice both appear in those case series.",
    action:
      "Avoid running both. Stop immediately and seek care if you notice yellowing of the eyes, dark urine, or unexplained fatigue and nausea.",
    citations: [
      {
        label: "LiverTox — NIH database of drug and supplement liver injury",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK548536/",
        supports: "Documented hepatotoxicity case reports",
      },
    ],
  },
  {
    id: "blood-pressure-lowering-stack",
    a: ["flag:blood-pressure-lowering"],
    b: ["flag:blood-pressure-lowering"],
    severity: "caution",
    title: "Additive blood pressure lowering",
    detail:
      "Garlic extract and dietary nitrate each lower systolic pressure by a few mmHg. Together, and on top of blood pressure medication, that can be enough to cause light-headedness on standing.",
    action:
      "Usually harmless, but stand up slowly for the first week and check your pressure if you take antihypertensives.",
  },
  {
    id: "vitamin-a-double",
    a: ["vitamin-a"],
    b: ["flag:multi", "fish-oil"],
    severity: "caution",
    title: "Preformed vitamin A from more than one source",
    detail:
      "Multivitamins and cod liver oil both contain preformed vitamin A, which accumulates in the liver. The 3,000 mcg upper limit is easy to exceed when two products contribute, and chronic excess causes liver damage and bone loss.",
    action:
      "Add up the retinol across all your products. If you are pregnant or might become pregnant, this matters a great deal more — high retinol intake in early pregnancy causes birth defects.",
  },
  {
    id: "coq10-statin-like",
    a: ["red-yeast-rice"],
    b: ["coq10"],
    severity: "synergy",
    title: "CoQ10 alongside red yeast rice",
    detail:
      "Statins and statin-like compounds lower circulating CoQ10 by inhibiting the same pathway that produces it. Taking CoQ10 alongside is a reasonable, low-risk counter.",
    action: "Keep both. Take the CoQ10 with a fatty meal.",
  },

  /* ---------------- timing ---------------- */
  {
    id: "green-tea-iron",
    a: ["flag:iron-inhibitor"],
    b: ["iron", "flag:contains-iron"],
    severity: "timing",
    title: "Green tea blocks iron absorption",
    detail:
      "Tea polyphenols bind non-heme iron in the gut and can cut absorption by more than half when taken in the same sitting. Concentrated extract does this more forcefully than brewed tea.",
    action:
      "Keep them at least an hour apart. If you are treating a diagnosed iron deficiency, take the iron fasted with vitamin C and the green tea extract with a different meal.",
  },
  {
    id: "hormonal-stack",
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
    a: ["flag:glucose-raising"],
    b: ["flag:glucose-lowering"],
    severity: "caution",
    title: "Two supplements pulling blood sugar in opposite directions",
    detail:
      "High-dose niacin raises blood glucose and worsens insulin resistance — one of the harms found in HPS2-THRIVE — and CLA has shown the same signal. Pairing either with berberine, alpha-lipoic acid or fenugreek means paying for two supplements that partly cancel.",
    action:
      "Drop the one raising it. The small amount of niacin in a B-complex is not the issue; standalone gram doses are.",
  },
  {
    id: "calcium-iron",
    a: ["calcium", "flag:contains-calcium"],
    b: ["iron", "flag:contains-iron"],
    severity: "timing",
    title: "Calcium blocks iron absorption",
    detail:
      "Calcium competes with iron for the same intestinal transporter, and a 300–600 mg calcium dose can cut iron absorption substantially when taken in the same meal.",
    action:
      "Separate them by at least 2 hours. Iron in the morning fasted with vitamin C, calcium with your evening meal.",
  },
  {
    id: "calcium-zinc",
    a: ["calcium", "flag:contains-calcium"],
    b: ["zinc"],
    severity: "timing",
    title: "Calcium reduces zinc absorption",
    detail:
      "High-dose calcium interferes with zinc uptake, particularly in the same dose.",
    action: "Separate by 2 hours.",
  },
  {
    id: "iron-zinc",
    a: ["iron"],
    b: ["zinc"],
    severity: "timing",
    title: "Iron and zinc compete",
    detail:
      "Taken together in supplemental doses on an empty stomach, iron and zinc reduce each other's absorption through shared transport.",
    action: "Separate by 2 hours. Iron fasted in the morning, zinc with your evening meal.",
  },
  {
    id: "fibre-blocks",
    a: ["flag:absorption-blocker"],
    b: [
      "iron",
      "zinc",
      "calcium",
      "magnesium-glycinate",
      "vitamin-d3",
      "coq10",
      "fish-oil",
      "flag:multi",
    ],
    severity: "timing",
    title: "Psyllium absorbs what you take with it",
    detail:
      "Bulk-forming fibre binds minerals and fat-soluble vitamins in the gut and carries them through undigested.",
    action:
      "Take psyllium at least 2 hours after, or 4 hours before, everything else — including medication.",
  },
  {
    id: "vitamin-c-iron-synergy",
    a: ["vitamin-c"],
    b: ["iron"],
    severity: "synergy",
    title: "Vitamin C boosts iron absorption",
    detail:
      "Ascorbic acid reduces ferric iron to the absorbable ferrous form and can increase non-heme iron uptake several-fold. This is useful rather than a problem.",
    action:
      "Take them together, fasted, if you are treating a diagnosed iron deficiency.",
  },
  {
    id: "d-magnesium-synergy",
    a: ["vitamin-d3"],
    b: ["magnesium-glycinate"],
    severity: "synergy",
    title: "Magnesium is needed to activate vitamin D",
    detail:
      "The enzymes that convert vitamin D to its active form are magnesium-dependent, so low magnesium status blunts the response to supplementation.",
    action: "Keep both. No separation needed.",
  },
  {
    id: "d-k2-synergy",
    a: ["vitamin-d3"],
    b: ["vitamin-k2"],
    severity: "synergy",
    title: "Vitamin K2 directs the calcium that vitamin D absorbs",
    detail:
      "Vitamin D increases calcium absorption; vitamin K2 activates the proteins that deposit it in bone rather than soft tissue. The pairing is mechanistically sensible.",
    action: "Take together with a fat-containing meal.",
  },
  {
    id: "caffeine-theanine-synergy",
    a: ["caffeine"],
    b: ["l-theanine"],
    severity: "synergy",
    title: "Theanine smooths caffeine",
    detail:
      "In controlled trials the combination improves attention-switching more than caffeine alone, while reducing the jitteriness and blood pressure rise.",
    action: "Take together, roughly 2:1 theanine to caffeine.",
  },
  {
    id: "caffeine-iron-timing",
    a: ["caffeine"],
    b: ["iron"],
    severity: "timing",
    title: "Coffee and tea block iron",
    detail:
      "Polyphenols in coffee and tea can cut non-heme iron absorption by more than half when consumed in the same hour.",
    action: "Keep iron an hour clear of coffee or tea in either direction.",
  },
  {
    id: "magnesium-zinc-timing",
    a: ["magnesium-glycinate"],
    b: ["zinc"],
    severity: "info",
    title: "Magnesium and zinc in the same dose",
    detail:
      "At the doses in ZMA-style products the competition is minor, but high-dose magnesium can modestly reduce zinc uptake.",
    action:
      "Not worth worrying about below 250 mg magnesium. Above that, separate them.",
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
