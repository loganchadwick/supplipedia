import type { Citation, Guide } from "@/lib/types";

const REVIEWED = "2026-12-16";

const ods = (slug: string, name: string, supports: string): Citation => ({
  label: `NIH Office of Dietary Supplements — ${name}`,
  url: `https://ods.od.nih.gov/factsheets/${slug}-HealthProfessional/`,
  supports,
});

const pubmed = (id: string, label: string, supports: string): Citation => ({
  label,
  url: `https://pubmed.ncbi.nlm.nih.gov/${id}/`,
  supports,
});

export const GUIDES: Guide[] = [
  {
    slug: "which-magnesium",
    title: "Which magnesium should you take?",
    metaTitle: "Which magnesium form to take",
    description:
      "Glycinate and citrate are reasonable choices. Oxide is poorly absorbed. Threonate costs more than the human evidence supports. The adult supplemental upper limit is 350 mg.",
    summary:
      "For most people who actually need supplemental magnesium, glycinate or citrate is a reasonable choice. Oxide is poorly absorbed and acts mainly as a laxative. L-threonate costs more on thinner human evidence. The label number that matters is elemental magnesium, and the adult upper limit from supplements is 350 mg a day.",
    verdict:
      "Buy glycinate if you want the gentler option, or citrate if you want the cheaper one and can tolerate a looser stool. Do not buy oxide expecting it to correct a low intake. Do not pay a premium for threonate until human outcome trials catch up with the marketing.",
    evidence: "moderate",
    reviewed: REVIEWED,
    sections: [
      {
        heading: "What the form actually changes",
        paragraphs: [
          "Magnesium supplements are not interchangeable. The NIH Office of Dietary Supplements says forms that dissolve well are absorbed more completely, and that aspartate, citrate, lactate and chloride tend to be more bioavailable than oxide and sulfate. The Supplement Facts panel should list elemental magnesium, not the weight of the whole compound.",
          "A small study of US products found fractional absorption of magnesium oxide of about 4 percent, with chloride, lactate and aspartate higher and similar to each other. That study did not test glycinate. Separate trials found citrate more bioavailable than oxide, and one 60-day trial found both citrate and an amino-acid chelate better absorbed than oxide, which itself looked like placebo.",
        ],
      },
      {
        heading: "Glycinate, citrate, oxide, threonate",
        paragraphs: [
          "[Magnesium glycinate](/supplements/magnesium-glycinate) is the sensible default on this site because it is well tolerated, not because a head-to-head trial has crowned it the best-absorbed salt. Citrate is a fair cheaper option and is more likely to loosen stools. Oxide is an antacid and a laxative. If magnesium “did nothing except send you to the bathroom,” oxide is the usual reason.",
          "L-threonate is sold for the brain at a much higher price. It is not on the ODS list of forms shown to be better absorbed than oxide, and there is not a comparable set of human trials showing it improves memory more than cheaper salts. Malate is popular for fatigue on thin evidence. Either is fine as magnesium; neither has earned the premium.",
        ],
      },
      {
        heading: "How much, and who should bother",
        paragraphs: [
          "The adult tolerable upper intake level for magnesium from supplements and medicines is 350 mg a day. It was set because of diarrhoea, not because 351 mg is toxic. Food magnesium does not count toward that ceiling, which is why the recommended intake from all sources can sit above the supplemental limit. The range discussed on the glycinate entry is 100–400 mg of elemental magnesium.",
          "A large share of adults eat less magnesium than the estimated requirement, and supplementation lowers blood pressure by about 2 mmHg on average. That is a modest effect, not a reason for everyone to take a pill. People with kidney disease should not add magnesium without a clinician. Separate it from thyroid medication and from tetracycline or quinolone antibiotics.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is magnesium glycinate better than citrate?",
        answer:
          "Glycinate is usually easier on the stomach. Citrate is well absorbed, cheaper, and more likely to loosen stools. Neither has a trial showing it prevents disease better than the other. Pick on tolerance and price.",
      },
      {
        question: "Why is magnesium oxide a poor choice?",
        answer:
          "It is poorly absorbed. In one study of commercial US products, fractional absorption was about 4 percent. It works as a laxative and an antacid, which is not the same as correcting a low magnesium intake.",
      },
      {
        question: "Is magnesium threonate worth the price?",
        answer:
          "Not on current human evidence. It is marketed for cognition. The absorption advantage ODS describes is for citrate, chloride, lactate and aspartate versus oxide, not for threonate.",
      },
      {
        question: "What is the upper limit for magnesium supplements?",
        answer:
          "350 mg a day of elemental magnesium from supplements and medicines for adults, because higher intakes cause diarrhoea. Magnesium in food is not part of that limit.",
      },
    ],
    citations: [
      ods("Magnesium", "Magnesium", "Forms, elemental magnesium on the label, 350 mg supplemental upper limit"),
      pubmed("11794633", "Firoz and Graber — bioavailability of US magnesium preparations", "Oxide about 4% fractional absorption; glycinate was not tested"),
      pubmed("2407766", "Lindberg — magnesium citrate versus oxide", "Citrate more bioavailable than oxide"),
      pubmed("14596323", "Walker — citrate and amino-acid chelate versus oxide", "Oxide no better than placebo over 60 days in that trial"),
      pubmed("27402922", "Magnesium and blood pressure — meta-analysis (Hypertension 2016)", "About 2 mmHg lower systolic and diastolic pressure"),
    ],
    relatedSupplements: ["magnesium-glycinate", "vitamin-d3", "calcium", "zinc"],
    relatedGuides: ["best-supplements-for-sleep", "vitamin-d-and-k2", "electrolytes-when-you-need-them"],
  },
  {
    slug: "fish-oil-vs-krill-vs-algae",
    title: "Fish oil vs krill oil vs algae oil",
    metaTitle: "Fish oil vs krill oil vs algae oil",
    description:
      "Compare EPA and DHA, not the weight of the oil. Fish oil is the practical default, algae oil if you do not eat fish, and krill oil rarely wins on dose or outcomes.",
    summary:
      "Choose on the milligrams of EPA plus DHA, not the size of the capsule. Fish oil is the practical default if you want a known dose. Algae oil is the vegetarian source of preformed DHA. Krill oil is omega-3 in phospholipid form, usually less EPA and DHA per capsule, with no trial showing better clinical outcomes at an equivalent dose.",
    verdict:
      "If you eat fatty fish, you may not need any of these. If you supplement, buy fish oil and read the EPA+DHA line. Choose algae oil if you do not eat fish. Buy krill oil only if you have compared that line and still want it — and skip it if you have a shellfish allergy.",
    evidence: "moderate",
    reviewed: REVIEWED,
    sections: [
      {
        heading: "The number that matters",
        paragraphs: [
          "Fish oil, krill oil, cod liver oil and algal oil are all omega-3 supplements. The NIH Office of Dietary Supplements lists all four. What they deliver is EPA and DHA, and products vary widely. Alpha-linolenic acid from [flaxseed oil](/supplements/flaxseed-oil) is not a substitute: conversion to EPA is poor and conversion to DHA is worse.",
          "A concentrated [fish oil](/supplements/fish-oil) capsule often supplies several hundred milligrams of EPA plus DHA. Krill capsules usually supply less. Compare the EPA and DHA milligrams on the two labels. Total oil weight is the wrong comparison.",
        ],
      },
      {
        heading: "Fish oil",
        paragraphs: [
          "Triglyceride lowering at 2–4 g of EPA plus DHA is the effect that has held up. General cardiovascular prevention at about 1 g a day has not, in large trials including VITAL. Prescription-strength purified EPA looked beneficial in REDUCE-IT and not in STRENGTH, and the REDUCE-IT placebo has been heavily criticised. High doses also raise the risk of atrial fibrillation.",
          "The US Food and Drug Administration recommends no more than 5 g a day of EPA and DHA combined from supplements. High doses can add to the effect of warfarin and other anticoagulants. Take the capsule with a meal.",
        ],
      },
      {
        heading: "Krill oil and algae oil",
        paragraphs: [
          "[Krill oil](/supplements/krill-oil) carries EPA and DHA on phospholipids, and some trials find that form absorbed a bit more efficiently per gram. No trial has shown better clinical outcomes than the same EPA and DHA dose from fish oil, and you may need several capsules to match one fish-oil capsule. Krill is a shellfish. Skip it if you are allergic.",
          "[Algae oil](/supplements/algae-oil) is the vegetarian source of preformed DHA, and some products include EPA. It is the right bottle if you do not eat fish. It does not inherit a private set of outcome trials: the heart-disease evidence is mostly fish or prescription EPA. A typical algae capsule is a DHA supplement, not a 4 g triglyceride drug.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is krill oil better absorbed than fish oil?",
        answer:
          "Per gram of EPA and DHA, phospholipid krill oil may be absorbed somewhat more efficiently. That does not make a low-dose krill capsule better than a fish-oil capsule that contains several times as much EPA and DHA. Outcomes have not been shown to differ at an equivalent dose.",
      },
      {
        question: "Is algae oil as good as fish oil?",
        answer:
          "It is a real source of preformed DHA, which flaxseed oil is not. Most algae products provide less EPA than concentrated fish oil. Use it to get DHA if you do not eat fish, and read the milligrams.",
      },
      {
        question: "Does fish oil prevent heart attacks?",
        answer:
          "Not as a general preventive at typical supplement doses. Large trials in people without a specific triglyceride problem have mostly been null. It does lower triglycerides at 2–4 g of EPA plus DHA, and higher doses raise atrial fibrillation risk.",
      },
      {
        question: "Can I take omega-3 with a blood thinner?",
        answer:
          "Ask the prescriber first. The NIH notes that high-dose omega-3s may cause bleeding problems with warfarin and other anticoagulants. This applies to fish, krill and algae sources of EPA and DHA.",
      },
    ],
    citations: [
      ods("Omega3FattyAcids", "Omega-3 Fatty Acids", "Fish, krill, cod liver and algal oil; bleeding and the 5 g FDA ceiling"),
      pubmed("30415629", "VITAL trial — vitamin D and omega-3", "No primary cardiovascular benefit at 1 g in a general population"),
      pubmed("30415628", "REDUCE-IT", "Benefit with 4 g purified EPA; placebo has been criticised"),
      pubmed("34612056", "Omega-3 and atrial fibrillation — meta-analysis (Circulation 2021)", "Risk rose with dose"),
      pubmed("16828546", "Conversion of ALA to EPA and DHA", "Plant omega-3 converts poorly"),
    ],
    relatedSupplements: ["fish-oil", "krill-oil", "algae-oil", "flaxseed-oil"],
    relatedGuides: ["best-supplements-for-joint-pain"],
  },
  {
    slug: "best-supplements-for-sleep",
    title: "Best supplements for sleep",
    metaTitle: "Best supplements for sleep",
    description:
      "Melatonin shifts the clock and is a weak sleeping pill. Magnesium and glycine are modest. Valerian is inconsistent. Do not stack sedatives or treat 5-HTP as a sleep aid.",
    summary:
      "For jet lag or a delayed body clock, a low dose of melatonin (about 0.5–1 mg), timed properly, is the supplement with a real job. For ordinary insomnia it is mediocre, and the American Academy of Sleep Medicine suggests not using it as a treatment in adults. Magnesium is reasonable if your intake is low. Glycine has small trials at 3 g. Valerian is inconsistent.",
    verdict:
      "Fix the clock problem with a small dose of melatonin, or try magnesium or glycine if you want something milder. Do not buy a 10 mg melatonin gummy, and do not stack sedatives. None of these treats insomnia disorder. If sleep is badly broken, the evidence-based help is CBT-I and a clinician, not a blend.",
    evidence: "moderate",
    reviewed: REVIEWED,
    sections: [
      {
        heading: "Melatonin",
        paragraphs: [
          "[Melatonin](/supplements/melatonin) is a timing signal, not a sedative. The phase-shifting effect flattens above about 0.5 mg. Products sold at 5–10 mg do not move the clock further; they hang around the next morning. A meta-analysis found about a 7-minute reduction in sleep latency for primary sleep disorders. Jet lag is the clearer use.",
          "The American Academy of Sleep Medicine suggests that clinicians not use melatonin for sleep-onset or sleep-maintenance insomnia in adults. That recommendation is weak and was based on 2 mg trials in adults over 55. It is a different question from jet lag or delayed sleep phase. This page is about adults. See [how much melatonin to take](/guides/how-much-melatonin).",
        ],
      },
      {
        heading: "Magnesium and glycine",
        paragraphs: [
          "[Magnesium](/supplements/magnesium-glycinate) supplementation has modest effects on sleep latency in some older adults, and a lot of people eat less than the estimated requirement. The form matters for tolerance more than for a special sleep mechanism. [Glycinate versus citrate versus oxide](/guides/which-magnesium) is the practical choice. It is not a sleeping pill.",
          "[Glycine](/supplements/glycine) at 3 g before bed improved subjective sleep in small trials, including one with polysomnography. The review describing those trials comes from researchers at a company that manufactures glycine. The dose is simple and the risk looks low. The evidence is not large.",
        ],
      },
      {
        heading: "What to skip",
        paragraphs: [
          "[Valerian](/supplements/valerian) has inconsistent trials and no reliable objective improvement on polysomnography. [L-theanine](/supplements/l-theanine) takes the edge off caffeine in small studies; it is not a treatment for insomnia. [Ashwagandha](/supplements/ashwagandha) has some sleep and stress data and a liver-injury file — it is not a first sleep supplement.",
          "Do not add [5-HTP](/supplements/5-htp) for sleep if you take an antidepressant, a triptan, tramadol, or St John’s wort. Do not stack several “calming” products with alcohol, benzodiazepines or Z-drugs. [Kava](/supplements/kava) is a poor sleep idea because of liver injury.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the best supplement for sleep?",
        answer:
          "There isn’t a single best one. Melatonin is the one with a specific job: shifting the clock, especially for jet lag, at about 0.5–1 mg. For ordinary insomnia the effect is small, and a clinical guideline suggests not using it as treatment in adults. Magnesium or glycine are milder things to try.",
      },
      {
        question: "Does magnesium help you sleep?",
        answer:
          "Modestly, in some studies, particularly where intake is low. It is not a sedative. Glycinate is the form most people tolerate; oxide is a laxative.",
      },
      {
        question: "Is valerian worth taking for sleep?",
        answer:
          "The evidence is poor. Trials are small, preparations differ, and objective sleep studies have not shown a consistent change. If it seems to help and you are not on other sedatives, the risk is low. Do not stack it.",
      },
      {
        question: "Are sleep gummies with 10 mg of melatonin a good idea?",
        answer:
          "No. That is far above the dose that shifts the body clock, and it is more likely to cause next-day grogginess. Many gummies also mix in ingredients you do not need.",
      },
    ],
    citations: [
      pubmed("27998379", "AASM guideline on drugs for chronic insomnia in adults", "Weak suggestion against melatonin for adult insomnia"),
      pubmed("23691095", "Meta-analysis of melatonin for primary sleep disorders", "About 7 minutes off sleep latency"),
      { label: "NCCIH — Melatonin: What You Need To Know", url: "https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know", supports: "Dosing, jet lag, safety" },
      pubmed("22293292", "Bannai and Kawai — glycine and sleep quality", "Small trials of 3 g; authors affiliated with a glycine manufacturer"),
      { label: "NCCIH — Valerian", url: "https://www.nccih.nih.gov/health/valerian", supports: "Inconsistent sleep evidence" },
      ods("Magnesium", "Magnesium", "Common shortfall in dietary intake"),
    ],
    relatedSupplements: ["melatonin", "magnesium-glycinate", "glycine", "valerian", "l-theanine", "5-htp"],
    relatedGuides: ["how-much-melatonin", "which-magnesium", "ashwagandha-vs-rhodiola"],
  },
  {
    slug: "best-supplements-for-joint-pain",
    title: "Best supplements for joint pain",
    metaTitle: "Best supplements for joint pain",
    description:
      "Glucosamine failed its largest independent trial. Curcumin has some osteoarthritis pain data if it is actually absorbed. Collagen’s results are funding-sensitive. None replaces treatment.",
    summary:
      "No supplement on this site has strong evidence as a treatment for osteoarthritis pain. The largest independent glucosamine trial found no benefit overall. Curcumin has some pain data, but only in forms that are actually absorbed. Collagen’s positive skin and joint trials are mostly small and industry-funded, and the skin signal disappears in better studies.",
    verdict:
      "Do not spend money on glucosamine expecting the large NIH trial to be wrong. A bioavailability-enhanced curcumin is the least-bad trial-backed option for knee pain, with drug-interaction caveats. Collagen is optional and easy to overpay for. None of this replaces exercise, weight loss when relevant, or prescribed care.",
    evidence: "limited",
    reviewed: REVIEWED,
    sections: [
      {
        heading: "Glucosamine and chondroitin",
        paragraphs: [
          "The NIH-funded GAIT trial assigned 1,583 people with knee osteoarthritis to [glucosamine](/supplements/glucosamine), chondroitin, both, celecoxib, or placebo. Glucosamine and chondroitin did not beat placebo overall. An exploratory look at the moderate-to-severe subgroup favoured the combination; that was not the primary result.",
          "Manufacturer-funded trials of glucosamine sulfate look better than independent ones. Glucosamine has also been linked to a higher INR in people on warfarin. [Chondroitin](/supplements/chondroitin) does not rescue the combination.",
        ],
      },
      {
        heading: "Curcumin and collagen",
        paragraphs: [
          "[Curcumin](/supplements/curcumin) from ordinary turmeric is barely absorbed. Trials of enhanced formulations have found osteoarthritis pain reductions, in some studies similar to ibuprofen. Piperine raises curcumin absorption and can raise the levels of other drugs. That is a real interaction, not a footnote.",
          "[Collagen peptides](/supplements/collagen-peptides) are digested into amino acids and small peptides. Meta-analyses report small skin changes that are concentrated in industry-funded and lower-quality trials; a 2025 analysis found no effect in the independent or high-quality subsets. Joint evidence is weaker than the skin claims. See [does collagen work](/guides/does-collagen-work).",
        ],
      },
      {
        heading: "Omega-3, and what this is not",
        paragraphs: [
          "The NIH fact sheet on omega-3s says some trials in rheumatoid arthritis found that supplements used with standard treatment may reduce the need for pain medication. It also says it is unclear whether they reduce joint pain, swelling or stiffness. Rheumatoid arthritis is not osteoarthritis. [Fish oil](/supplements/fish-oil)’s reliable effect is triglyceride lowering.",
          "A supplement is not a substitute for load management, strength work, or a diagnosis. Knee pain has several causes. Anyone on warfarin, with inflammatory arthritis, or heading for surgery should talk to a clinician before adding glucosamine, high-dose omega-3, or a curcumin product that contains piperine.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does glucosamine work for knee pain?",
        answer:
          "The largest independent trial, GAIT, found it no better than placebo overall for knee osteoarthritis. A possible signal in more severe pain was exploratory. Industry-funded sulfate trials look more positive.",
      },
      {
        question: "Is turmeric good for joints?",
        answer:
          "Plain turmeric powder is barely absorbed, so it is a spice, not a joint treatment. Enhanced curcumin extracts have osteoarthritis pain data. Piperine, used to boost absorption, also boosts the absorption of many drugs.",
      },
      {
        question: "Does collagen help joint pain?",
        answer:
          "The joint evidence is weaker than the advertising. Skin trials are small and mostly industry-funded, and a 2025 meta-analysis found no skin benefit in independent or high-quality studies. It is an incomplete protein.",
      },
      {
        question: "What supplement should I take for arthritis?",
        answer:
          "None has strong evidence as a treatment. Curcumin, in an absorbed form, has the most relevant pain data among common options, with interaction caveats. Inflammatory arthritis needs medical care, not a shelf product.",
      },
    ],
    citations: [
      pubmed("16495392", "GAIT trial (NEJM 2006)", "Glucosamine and chondroitin no better than placebo overall"),
      pubmed("27533649", "Curcumin for knee osteoarthritis — meta-analysis", "Pain reduction with the products studied"),
      pubmed("33742704", "Collagen peptides and skin ageing — meta-analysis", "Small effects, mostly manufacturer-funded trials"),
      pubmed("40324552", "Collagen supplements and skin ageing, by funding and quality", "No effect in independent or high-quality trials"),
      ods("Omega3FattyAcids", "Omega-3 Fatty Acids", "Rheumatoid arthritis evidence is limited and is not osteoarthritis"),
      { label: "NCCIH — Turmeric", url: "https://www.nccih.nih.gov/health/turmeric", supports: "Poor absorption of plain curcumin" },
    ],
    relatedSupplements: ["glucosamine", "chondroitin", "curcumin", "collagen-peptides", "fish-oil", "msm"],
    relatedGuides: ["does-collagen-work", "fish-oil-vs-krill-vs-algae"],
  },
  {
    slug: "does-creatine-cause-hair-loss",
    title: "Does creatine cause hair loss?",
    metaTitle: "Does creatine cause hair loss?",
    description:
      "The hair-loss claim comes from one small 2009 study that measured DHT, not hair. A 2025 trial that measured hair found no difference from placebo.",
    summary:
      "The evidence does not show that creatine causes hair loss. The claim comes from a 2009 study in 20 rugby players that reported higher DHT and did not measure hair. A 2025 randomised trial of 5 g a day for 12 weeks measured DHT and hair follicles and found no difference from placebo.",
    verdict:
      "Do not skip creatine because of hair loss. The rumour is ahead of the evidence. Creatine monohydrate remains the sports supplement with the clearest efficacy and safety record. If you are already losing hair, that has causes creatine has not been shown to be.",
    evidence: "strong",
    reviewed: REVIEWED,
    sections: [
      {
        heading: "Where the claim comes from",
        paragraphs: [
          "In 2009, van der Merwe and colleagues gave college-aged rugby players creatine or placebo: 25 g a day for 7 days, then 5 g for 14 days. Testosterone did not change. DHT rose by 56 percent after the loading week and was still 40 percent above baseline after maintenance. The DHT-to-testosterone ratio rose as well. Twenty men volunteered; hair was not an outcome.",
          "That is a small, short hormone study during a competitive season. It has not been replicated as a hair-loss finding. A later review of creatine misconceptions noted that the DHT values stayed inside normal clinical limits and that baseline DHT was already lower in the creatine group, which inflates the apparent change.",
        ],
      },
      {
        heading: "What happened when someone measured hair",
        paragraphs: [
          "A 2025 double-blind trial randomised resistance-trained men to 5 g of creatine monohydrate or 5 g of maltodextrin for 12 weeks. Thirty-eight finished. There was no group difference in total testosterone, free testosterone, DHT, the DHT-to-testosterone ratio, or hair measures (density, follicular units, cumulative thickness).",
          "It is one trial, in young men, at the usual 5 g dose, for 12 weeks. It does not prove creatine can never affect hair in every person. It is the first study that actually looked at hair, and it did not find an effect. The 2009 paper did not look.",
        ],
      },
      {
        heading: "What creatine does do",
        paragraphs: [
          "[Creatine monohydrate](/supplements/creatine) increases phosphocreatine and improves repeated high-intensity efforts. The ISSN position stand found no compelling evidence that short- or long-term use (including up to 30 g a day for five years in the literature they reviewed) harms otherwise healthy people. It raises serum creatinine, which is a lab marker, not kidney damage by itself.",
          "Other forms — HCl, buffered, nitrate — have not beaten monohydrate in the trials that matter. The hair question does not change the buying advice: monohydrate, about 5 g a day, no loading required.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does creatine increase DHT?",
        answer:
          "One 2009 study in rugby players reported a rise in DHT after loading and maintenance. Hair was not measured. A 2025 trial of 5 g a day for 12 weeks found no DHT difference versus placebo. The 2009 result has not been established as a general effect.",
      },
      {
        question: "Will creatine make me bald?",
        answer:
          "Nothing in the human evidence shows that. The only trial that measured hair follicles found no difference from placebo over 12 weeks. Male-pattern hair loss has other causes.",
      },
      {
        question: "Should I stop creatine if my hair is thinning?",
        answer:
          "There is no good evidence creatine is the reason. Stopping it will give up a supplement that actually improves high-intensity training. A clinician can look at real causes of hair loss. This page cannot.",
      },
      {
        question: "Does the loading dose change the hair risk?",
        answer:
          "The 2009 DHT finding used a 25 g loading week. The 2025 hair trial used 5 g a day without making hair worse. Loading is unnecessary anyway: 5 g a day saturates muscle stores in about four weeks.",
      },
    ],
    citations: [
      pubmed("19741313", "van der Merwe — creatine and DHT in rugby players", "DHT rose in a small study; hair was not measured"),
      pubmed("40265319", "12-week randomised trial of creatine and hair", "No difference versus placebo in DHT or hair-follicle measures"),
      pubmed("28615996", "ISSN position stand on creatine", "Efficacy and safety in healthy people"),
      pubmed("42035842", "Creatine and kidney function — meta-analysis of randomised trials (2026)", "Creatinine rises slightly; no significant change in eGFR or urea"),
    ],
    relatedSupplements: ["creatine"],
    relatedGuides: ["creatine-for-women"],
  },
  {
    slug: "vitamin-d-and-k2",
    title: "Vitamin D and K2: should you take both?",
    metaTitle: "Vitamin D and K2 together",
    description:
      "Taking vitamin D with K2 is a reasonable idea, not a proven upgrade. No large trial shows the pair prevents fractures or arterial calcium better than vitamin D alone. Skip K if you take warfarin.",
    summary:
      "Taking vitamin K2 with vitamin D is mechanistically sensible and low-risk for most adults, and it is not a proven upgrade. Vitamin D corrects deficiency. K2 activates proteins that handle calcium. No large outcome trial shows the combination prevents fractures or artery calcification better than vitamin D alone. Do not add vitamin K if you take warfarin unless the prescriber is managing it.",
    verdict:
      "If you already take vitamin D and want K2 with it, that is reasonable, especially with a meal that contains fat. Do not expect the pair to prevent heart disease or fractures beyond correcting a low vitamin D level. If you take warfarin, vitamin K is a drug interaction, not a wellness add-on.",
    evidence: "moderate",
    reviewed: REVIEWED,
    sections: [
      {
        heading: "What each one actually does",
        paragraphs: [
          "[Vitamin D3](/supplements/vitamin-d3) reliably raises a low 25(OH)D and supports bone when someone is deficient. In people who are not deficient, large trials have not shown that extra vitamin D prevents cancer or cardiovascular events. VITAL randomised nearly 26,000 adults to 2,000 IU a day and did not reduce those primary outcomes.",
          "[Vitamin K2](/supplements/vitamin-k2) activates osteocalcin and matrix Gla protein, the proteins involved in putting calcium into bone and keeping it out of vessel walls. Japanese trials of high-dose MK-4 reported fewer fractures. Western trials of MK-7 are smaller. A three-year MK-7 trial found less bone loss in postmenopausal women. That is not the same as proof that a D-plus-K2 capsule beats vitamin D.",
        ],
      },
      {
        heading: "The combination",
        paragraphs: [
          "The pairing is taught because vitamin D increases calcium absorption and vitamin K activates the proteins that use that calcium. The mechanism is coherent. This reference does not cite a large trial in which the combination beat vitamin D alone for fractures or arterial calcification, because that is not the evidence these entries rest on.",
          "Both are fat-soluble. Take them with a meal that contains fat. [Magnesium](/supplements/magnesium-glycinate) is also required for the enzymes that activate vitamin D, so a low magnesium intake blunts the response to a vitamin D pill. That is a reason to fix magnesium intake, not a reason to buy a three-ingredient proprietary blend at a markup.",
        ],
      },
      {
        heading: "Who should not add vitamin K",
        paragraphs: [
          "Warfarin works by opposing vitamin K. Adding K1 or K2 can move the INR and cause a clot or a bleed depending on the direction. The NIH fact sheet is explicit that vitamin K interacts with warfarin. Do not start or stop it on your own if you take warfarin. Direct-acting anticoagulants are a different question; still ask.",
          "People with kidney disease, a history of kidney stones, or a 25(OH)D already well above the reference range should not keep adding vitamin D “for the K2.” Test the level if you can. Above sufficiency, more vitamin D has not been shown to help.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should vitamin D always be taken with K2?",
        answer:
          "No. Vitamin D does its deficiency-correcting job without K2. Adding K2 is a reasonable optional pairing for people who are not on warfarin. It is not required, and it is not proven to prevent arteries from calcifying.",
      },
      {
        question: "Does vitamin K2 keep calcium out of arteries?",
        answer:
          "It activates the protein that is supposed to do that. Human outcome evidence, especially for the MK-7 doses on supplement labels, is weaker than the mechanism. Do not treat a K2 capsule as heart-disease prevention.",
      },
      {
        question: "Can I take vitamin D and K2 with warfarin?",
        answer:
          "Do not add vitamin K unless the clinician who manages your warfarin agrees and is checking the INR. Vitamin D is a separate decision and still worth mentioning to them.",
      },
      {
        question: "When should I take vitamin D and K2?",
        answer:
          "Together, with the meal that contains the most fat. Taken on an empty stomach, less of a fat-soluble vitamin is absorbed.",
      },
    ],
    citations: [
      ods("VitaminD", "Vitamin D", "Deficiency, the 4,000 IU upper limit, and what supplementation does not do"),
      ods("VitaminK", "Vitamin K", "Forms and the warfarin interaction"),
      pubmed("30415629", "VITAL trial (NEJM 2019)", "Vitamin D did not reduce cancer or cardiovascular events in replete adults"),
      pubmed("23525894", "Three-year MK-7 supplementation and bone", "Less bone loss in postmenopausal women; not a D-versus-D-plus-K trial"),
    ],
    relatedSupplements: ["vitamin-d3", "vitamin-k2", "magnesium-glycinate", "calcium"],
    relatedGuides: ["which-magnesium"],
  },
  {
    slug: "ashwagandha-vs-rhodiola",
    title: "Ashwagandha vs rhodiola",
    metaTitle: "Ashwagandha vs rhodiola",
    description:
      "Ashwagandha has more stress and sleep data, and a real liver-injury signal. Rhodiola’s fatigue trials are smaller and more biased. Neither treats anxiety or depression.",
    summary:
      "Ashwagandha has the stronger evidence for stress and sleep scores, and the clearer safety problem: published liver-injury cases and warnings from regulators. Rhodiola’s fatigue trials are small and often at high risk of bias. Neither is a treatment for an anxiety disorder or depression.",
    verdict:
      "If you want one of them for everyday stress, ashwagandha is the one with more trials, and you should skip it if you have liver disease, take other liver-stressing products, or take thyroid hormone. Rhodiola is the weaker file. Do not use either in place of care for a mental health condition.",
    evidence: "limited",
    reviewed: REVIEWED,
    sections: [
      {
        heading: "Ashwagandha",
        paragraphs: [
          "[Ashwagandha](/supplements/ashwagandha) trials report lower perceived stress and, in several studies, lower cortisol. The trials are short, the scales are subjective, and many are industry-funded. A systematic review found a reduction in stress and anxiety scores. That is a real signal with soft endpoints.",
          "The safety file is not soft. Case series have documented liver injury. NCCIH and several European regulators have warned. It can also raise thyroid hormone, which matters if you take levothyroxine or have a thyroid disorder. Stop it if you feel unwell, and do not combine it with other products that stress the liver. The usual studied dose of standardised root extract is about 300–600 mg a day.",
        ],
      },
      {
        heading: "Rhodiola",
        paragraphs: [
          "[Rhodiola](/supplements/rhodiola) is sold for fatigue and stress. A systematic review called the physical and mental fatigue results contradictory and found bias or reporting problems in every trial. That is the whole story: plausible, not established.",
          "It is mildly stimulating. Take it in the morning, not at night. It has monoamine effects, so the caution is with stimulants and with MAOI antidepressants. The usual extract is standardised to about 3 percent rosavins and 1 percent salidroside, around 200–600 mg a day.",
        ],
      },
      {
        heading: "How to choose, and when to choose neither",
        paragraphs: [
          "Choose ashwagandha if the goal is stress or sleep scores and you have no liver or thyroid reason to avoid it. Choose rhodiola only if you want something more activating and you accept a thinner evidence file. Do not take both to “cover adaptogens.” That stacks sedation-ish and stimulant-ish herbs without a trial of the pair.",
          "Neither replaces treatment for generalised anxiety, depression, or insomnia disorder. [St John’s wort](/supplements/st-johns-wort) has better depression evidence and a worse drug-interaction file. If sleep is the actual problem, start with [melatonin dose and timing](/guides/how-much-melatonin) or the [sleep supplement comparison](/guides/best-supplements-for-sleep), not an adaptogen.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which is better, ashwagandha or rhodiola?",
        answer:
          "Ashwagandha has more randomised evidence for stress and sleep scores. Rhodiola’s fatigue evidence is smaller and more biased. Ashwagandha also has documented liver injury, which rhodiola’s file does not match. “Better” depends on whether that safety caveat rules it out for you.",
      },
      {
        question: "Can ashwagandha damage the liver?",
        answer:
          "Case series and regulator warnings say yes, it can, in some people. The risk is not a reason to panic about a single cup of tea and it is a reason not to take a daily extract if you already have liver disease or take other hepatotoxic products. Stop if you feel unwell.",
      },
      {
        question: "Can I take rhodiola for anxiety?",
        answer:
          "The trials are about fatigue and stress, they are small, and reviewers keep flagging bias. It is not an anxiety treatment. Morning dosing is right if you try it; late dosing can disrupt sleep.",
      },
      {
        question: "Is it safe to take ashwagandha and rhodiola together?",
        answer:
          "There is no good reason to. You would be combining a sedating, thyroid-active, occasionally hepatotoxic herb with a stimulating one, without a trial of the combination. Pick one, or pick neither.",
      },
    ],
    citations: [
      { label: "NCCIH — Ashwagandha", url: "https://www.nccih.nih.gov/health/ashwagandha", supports: "Evidence summary and liver safety warning" },
      pubmed("36017529", "Ashwagandha for anxiety and stress — meta-analysis (2022)", "Lower anxiety and stress scores; low certainty"),
      pubmed("31991029", "Ashwagandha-induced liver injury — case series (2020)", "Five cases with jaundice, 2 to 12 weeks after starting"),
      pubmed("22643043", "Rhodiola rosea for physical and mental fatigue — systematic review (2012)", "Contradictory results; high or unclear risk of bias"),
    ],
    relatedSupplements: ["ashwagandha", "rhodiola", "l-theanine", "st-johns-wort"],
    relatedGuides: ["best-supplements-for-sleep", "tongkat-ali"],
  },
  {
    slug: "berberine-for-blood-sugar",
    title: "Does berberine lower blood sugar?",
    metaTitle: "Does berberine lower blood sugar?",
    description:
      "Meta-analyses report lower fasting glucose. The trials are mostly small and uneven, and berberine interacts with many drugs. It is not a substitute for diabetes treatment.",
    summary:
      "Yes, meta-analyses report that berberine lowers fasting glucose. A 2024 review of 50 studies found about a 0.6 mmol/L reduction when it was used alone. Trial quality is uneven, stomach upset is common, and it inhibits drug-metabolising enzymes. It is not a substitute for prescribed diabetes treatment and should not be stacked with diabetes drugs unless a clinician is supervising.",
    verdict:
      "The glucose effect is real enough to take seriously, which is exactly why casual use is a bad idea. It behaves like a drug: interactions, side effects, and no business being sold as “nature’s Ozempic.” Do not stop metformin, insulin, or any other prescribed medicine because of berberine.",
    evidence: "moderate",
    reviewed: REVIEWED,
    sections: [
      {
        heading: "What the trials show",
        paragraphs: [
          "An earlier meta-analysis of mostly Chinese trials reported glycaemic effects in the range of metformin monotherapy, and was honest about variable trial quality. A 2024 systematic review of 50 studies (about 4,150 people) found that berberine alone lowered fasting plasma glucose by about 0.59 mmol/L, with reductions in post-meal glucose and some lipids. Combined with diabetes drugs, the glucose and HbA1c changes were larger.",
          "Those are average changes in trials, many of them short. They are not a promise for the capsule in a shop, and they are not a licence to treat type 2 diabetes without medical care. [Berberine](/supplements/berberine) is poorly absorbed. The doses in trials are usually about 0.9–1.5 g a day, split, because a single large dose upsets the stomach.",
        ],
      },
      {
        heading: "Interactions and who should not improvise",
        paragraphs: [
          "Berberine inhibits CYP3A4 and CYP2D6 and interacts with P-glycoprotein, so it can raise the levels of a long list of medicines. It also lowers glucose, so adding it to insulin, sulfonylureas or other diabetes drugs can push blood sugar too low. Gastrointestinal side effects are common.",
          "Do not use it in place of prescribed treatment. Do not add it to diabetes medication unless the prescriber knows and is watching. Anyone pregnant, anyone with a complicated drug list, and anyone whose glucose is already managed should treat this as a clinician conversation. [Myo-inositol](/supplements/myo-inositol), sometimes sold beside it for metabolic health, has a different and weaker evidence file and is not a substitute either.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does berberine lower blood sugar?",
        answer:
          "Meta-analyses say yes, on average. A 2024 review found about a 0.6 mmol/L drop in fasting glucose when berberine was used alone. The trials are uneven in quality. That is a drug-like effect, not a wellness extra.",
      },
      {
        question: "Is berberine as good as metformin?",
        answer:
          "One meta-analysis described glycaemic effects comparable to metformin monotherapy, in trials of variable quality. That is not a reason to swap a prescribed drug for a supplement. Do not stop metformin on the basis of this page.",
      },
      {
        question: "Is berberine “nature’s Ozempic”?",
        answer:
          "No. GLP-1 medicines and berberine are not the same intervention, and the nickname is marketing. Berberine’s data are about glucose and lipids in imperfect trials, plus a busy interaction list.",
      },
      {
        question: "Can I take berberine with diabetes medication?",
        answer:
          "Only if the prescriber is part of the decision. Both lower glucose, and berberine can also change the levels of other drugs through CYP3A4 and CYP2D6. Unsupervised stacking is how people get into trouble.",
      },
    ],
    citations: [
      pubmed("25498346", "Berberine for type 2 diabetes — meta-analysis", "Glycaemic effects reported as comparable to metformin; trial quality variable"),
      pubmed("39640489", "Berberine alone or combined for type 2 diabetes — meta-analysis of 50 studies", "About 0.59 mmol/L lower fasting glucose when used alone"),
    ],
    relatedSupplements: ["berberine", "myo-inositol", "chromium"],
    relatedGuides: [],
  },
  {
    slug: "how-much-melatonin",
    title: "How much melatonin should you take?",
    metaTitle: "How much melatonin should you take?",
    description:
      "For shifting the body clock, 0.5–1 mg is enough, taken hours before target bedtime. 5–10 mg products are more than the trials need and more likely to cause grogginess. This is about adults.",
    summary:
      "For adults trying to shift the body clock, 0.5–1 mg is the dose this reference uses, taken several hours before the current sleep time — not 5 or 10 mg at lights-out. Larger doses do not shift the clock further. For chronic insomnia, the American Academy of Sleep Medicine suggests not using melatonin as a treatment.",
    verdict:
      "Buy the smallest dose you can find, often 0.5 or 1 mg, and take it early enough to matter. Throw out the idea that 10 mg works better. If the problem is ordinary insomnia rather than jet lag or a delayed clock, expect minutes, not a new sleep life.",
    evidence: "moderate",
    reviewed: REVIEWED,
    sections: [
      {
        heading: "The dose",
        paragraphs: [
          "[Melatonin](/supplements/melatonin) is the hormone that signals night. The phase-shifting response saturates around 0.3–0.5 mg, close to what the body releases. The range used on this site is 0.3–3 mg, with 0.5 mg as the typical choice. Shelf products of 5–10 mg produce levels far above that and are still elevated in the morning.",
          "More is not a stronger signal. It is a longer tail. Next-day grogginess is the predictable result of the large products. This page is about adults. It does not give a dose for children.",
        ],
      },
      {
        heading: "The timing, and what it is for",
        paragraphs: [
          "To move sleep earlier, take it several hours before your current sleep onset, not at the moment you want to be unconscious. For jet lag, take it at the target bedtime in the new time zone. Taken at lights-out, it is being used as a sedative, which it mostly is not.",
          "A meta-analysis of primary sleep disorders found about a 7-minute reduction in the time it takes to fall asleep. That is the size of the effect for ordinary sleep trouble. Jet lag and delayed sleep phase are where the clock-shifting job is actually useful.",
        ],
      },
      {
        heading: "What guidelines say about insomnia",
        paragraphs: [
          "The American Academy of Sleep Medicine’s 2017 guideline suggests that clinicians not use melatonin for sleep-onset or sleep-maintenance insomnia in adults, compared with no treatment. The suggestion is weak. The trials behind it used 2 mg in adults older than 55, and the task force judged the benefit not clinically significant.",
          "That does not ban melatonin, and it does not erase the jet-lag use. It does mean a nightly high-dose gummy is not guideline-backed treatment for chronic insomnia. Cognitive behavioural therapy for insomnia is the treatment with the better evidence. Do not combine melatonin casually with alcohol, benzodiazepines, Z-drugs or other sedating supplements. The wider comparison is on the [sleep supplements page](/guides/best-supplements-for-sleep).",
        ],
      },
    ],
    faqs: [
      {
        question: "How much melatonin should an adult take?",
        answer:
          "About 0.5–1 mg for shifting the clock. The usual range on this site is 0.3–3 mg. Products of 5–10 mg are above the dose that moves the clock and are more likely to cause grogginess the next day.",
      },
      {
        question: "When should I take melatonin?",
        answer:
          "For a clock that needs to move earlier, several hours before you currently fall asleep. For jet lag, at the bedtime you want in the new zone. At lights-out it is mostly too late to do the job it is good at.",
      },
      {
        question: "Does melatonin help insomnia?",
        answer:
          "A little. Sleep-latency meta-analysis shows about 7 minutes. A sleep-medicine guideline suggests not using it as treatment for chronic insomnia in adults. It is more useful for jet lag and delayed sleep phase.",
      },
      {
        question: "Is 10 mg of melatonin safe?",
        answer:
          "It is a large dose relative to what the body makes and relative to the dose that shifts the clock. The usual problem is next-day grogginess, not an acute poisoning story. There is no benefit to that dose for phase shifting. This is not a children’s dose either; this page does not cover children.",
      },
    ],
    citations: [
      pubmed("27998379", "AASM guideline — pharmacologic treatment of chronic insomnia", "Weak suggestion against melatonin for adult insomnia; based on 2 mg trials"),
      pubmed("23691095", "Meta-analysis of melatonin for primary sleep disorders", "About 7 minutes off sleep latency"),
      { label: "NCCIH — Melatonin: What You Need To Know", url: "https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know", supports: "Dosing, jet lag and safety" },
    ],
    relatedSupplements: ["melatonin", "magnesium-glycinate", "glycine", "valerian"],
    relatedGuides: ["best-supplements-for-sleep"],
  },
  {
    slug: "does-collagen-work",
    title: "Does collagen work for skin and joints?",
    metaTitle: "Does collagen work?",
    description:
      "Collagen is digested like other protein. Industry-funded trials report small skin benefits that disappear in independent and high-quality studies. Joint evidence is weaker.",
    summary:
      "Collagen peptides are digested into amino acids and small peptides, like other protein, except the protein is incomplete. Industry-funded trials report small gains in skin hydration and elasticity. A 2025 meta-analysis found those gains were absent in trials that were not industry-funded and in the high-quality trials. Joint evidence is weaker than the skin advertising.",
    verdict:
      "Do not buy collagen to erase wrinkles. The positive skin trials do not survive a split by funding and study quality. It will not count as a full protein serving. If you want protein, eat protein that contains the essential amino acids. If you want joint pain treated, collagen is not the intervention with the best evidence.",
    evidence: "limited",
    reviewed: REVIEWED,
    sections: [
      {
        heading: "What happens when you swallow it",
        paragraphs: [
          "[Collagen peptides](/supplements/collagen-peptides) are hydrolysed collagen. Digestion breaks them into amino acids and di- and tripeptides. The hopeful mechanism is that a few peptides, such as prolyl-hydroxyproline, survive and signal fibroblasts. That is plausible. It is not the same as “the collagen goes to your skin.”",
          "Collagen is low in essential amino acids and contains no tryptophan. It is not a substitute for whey, soy, or a meal. Do not count a collagen scoop toward a protein target.",
        ],
      },
      {
        heading: "Skin",
        paragraphs: [
          "A meta-analysis of collagen peptides and skin ageing reported small improvements in hydration and elasticity. Most of the trials were funded by the companies that sell the ingredient. That pattern is common on this shelf, and it is a reason to look at who paid.",
          "A 2025 meta-analysis of 23 randomised trials (1,474 people) found improvements when every trial was pooled, and no effect on hydration, elasticity or wrinkles in the studies that did not receive pharmaceutical-company funding. High-quality studies also showed no significant effect. The authors’ conclusion was that there is no clinical evidence to support collagen supplements for preventing or treating skin ageing.",
        ],
      },
      {
        heading: "Joints",
        paragraphs: [
          "Joint trials are smaller and less consistent than even the industry-funded skin trials. Collagen is not glucosamine, and glucosamine already failed its largest independent osteoarthritis trial. See [supplements for joint pain](/guides/best-supplements-for-joint-pain).",
          "Doses in the skin trials are often 2.5–10 g a day, sometimes with vitamin C. Taking more does not fix a funding problem. Hydrolysed collagen, bone broth and “beauty powders” are the same incomplete protein with different stories. Bone broth has a separate lead issue, covered on the [bone broth](/supplements/bone-broth-protein) entry.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does collagen work for skin?",
        answer:
          "Industry-funded trials say there is a small gain in hydration and elasticity. A 2025 meta-analysis found no effect in independent trials or in high-quality trials. That is not a product to buy for wrinkles.",
      },
      {
        question: "Does collagen help joints?",
        answer:
          "The joint evidence is weaker than the skin evidence, and the skin evidence already depends on who funded the trial. It is not a treatment for osteoarthritis.",
      },
      {
        question: "Is collagen a good protein supplement?",
        answer:
          "No. It lacks tryptophan and is low in essential amino acids. It should not be counted toward a daily protein target.",
      },
      {
        question: "How much collagen do the trials use?",
        answer:
          "Skin trials often use about 2.5–10 g a day. The dose is not the reason the independent trials fail to find an effect.",
      },
    ],
    citations: [
      pubmed("33742704", "Collagen peptides and skin ageing — meta-analysis", "Small improvements; most trials manufacturer-funded"),
      pubmed("40324552", "Collagen supplements for skin ageing, split by funding and quality", "No effect in independent or high-quality trials; 23 RCTs, 1,474 people"),
      pubmed("16495392", "GAIT trial", "Context: the best-known joint supplement also failed a large independent test"),
    ],
    relatedSupplements: ["collagen-peptides", "glucosamine", "curcumin", "bone-broth-protein", "vitamin-c"],
    relatedGuides: ["best-supplements-for-joint-pain"],
  },
  {
    slug: "creatine-for-women",
    title: "Creatine for women",
    metaTitle: "Creatine for women",
    description:
      "Women can use the same 3–5 g of creatine monohydrate. Early scale weight is usually water, not fat. Strength evidence is solid; cognition and menopause data are still emerging.",
    summary:
      "Creatine monohydrate at 3–5 g a day is the same evidence-based dose for women as for men. The first kilos on the scale are usually water drawn into muscle, not fat. Strength and training quality improve when creatine is paired with resistance work. Cognitive and perimenopause findings are promising and still thinner than the sports literature. It is not a steroid, and it does not masculinise women.",
    verdict:
      "If you lift, or you are losing strength with age, 3–5 g of creatine monohydrate a day is a reasonable, cheap trial. Skip the loading week if your stomach complains. Do not buy a “women’s creatine” blend for a different molecule. Talk to a clinician first if you are pregnant, breastfeeding, or have kidney disease.",
    evidence: "moderate",
    reviewed: "2026-12-22",
    sections: [
      {
        heading: "Dose, form, and the loading question",
        paragraphs: [
          "[Creatine monohydrate](/supplements/creatine) is the form used in essentially every positive trial. The International Society of Sports Nutrition position stand treats 3–5 g a day as the practical maintenance dose. A loading week of about 20 g a day, split across the day, fills muscle stores faster. It is optional. Daily 3–5 g reaches the same end state in about four weeks, with less stomach upset.",
          "Women were under-represented in the early creatine literature, which is why the question still gets asked as if the molecule were male. A 2021 review of creatine across the female lifespan notes that women typically have lower endogenous creatine stores than men, and that the same monohydrate dose used in mixed or male trials is the dose studied in women. There is no separate “female creatine.” HCl, buffered, and gummy products cost more and have not beaten monohydrate.",
        ],
      },
      {
        heading: "Bloating, the scale, and body composition",
        paragraphs: [
          "Creatine is osmotically active. Early supplementation can pull water into muscle, and the ISSN review describes a short-term fluid gain on the order of half a litre to a litre, tracking the early bump on the scale. A 2003 trial that included women found higher total body water after loading and maintenance, without a shift in how that water was split between the inside and outside of cells. That is not subcutaneous bloating in the diet-culture sense, and it is not fat gain.",
          "Longer training studies are mixed on whether total body water stays elevated once muscle mass itself has changed. The practical point is the same: a 1 kg jump in the first fortnight is a poor reason to stop. Waist measurement, how clothes fit, and strength in the gym are better readouts than the scale. If you need a weigh-in for a sport, know that creatine can move that number without changing body fat.",
        ],
      },
      {
        heading: "Strength, ageing, cognition, and safety",
        paragraphs: [
          "The clearest benefit is the same as in men: more phosphocreatine, a few more high-quality repetitions, and, over weeks of resistance training, more strength and lean mass. A meta-analysis of creatine plus resistance training in adults with a mean age of 50 or older found greater gains in lean tissue and in chest-press and leg-press strength than training alone. That file includes women. Low daily doses around 1 g have not done the same job in postmenopausal trials; the studied range is still 3–5 g, sometimes higher in research protocols.",
          "Brain and menopause claims are a step behind the gym claims. A systematic review of creatine and cognition in healthy people found possible gains in short-term memory and reasoning, with conflicting results on other domains and little change in young adults. Perimenopause and menopause reviews treat creatine as a plausible support for muscle, and possibly bone when it is combined with lifting, not as a hormone therapy. Safety in healthy people is well described: creatine raises serum creatinine, a lab marker, without the kidney-function trials showing harm. Pregnancy and breastfeeding data are too thin for a casual yes. The hair-loss rumour is addressed separately in [does creatine cause hair loss](/guides/does-creatine-cause-hair-loss).",
        ],
      },
    ],
    faqs: [
      {
        question: "How much creatine should a woman take?",
        answer:
          "3–5 g of creatine monohydrate a day. Loading is optional. There is no evidence-based women’s dose that differs from the dose used in the trials.",
      },
      {
        question: "Does creatine make women bulky or bloated?",
        answer:
          "It does not masculinise women. Early scale weight is often water held in muscle. Visible “bulk” from creatine alone is not what the trials show; strength and lean mass change when creatine is paired with resistance training.",
      },
      {
        question: "Does creatine help in perimenopause or menopause?",
        answer:
          "The better evidence is for muscle and strength when creatine is combined with resistance training in older adults, including women. Bone and cognition findings are emerging, not settled. Creatine is not a substitute for menopause care.",
      },
      {
        question: "Is creatine safe for women?",
        answer:
          "In healthy adults the safety record is strong, including trials that enrolled women. It raises serum creatinine without the kidney studies showing damage in healthy people. Avoid self-prescribing in pregnancy, breastfeeding, or kidney disease.",
      },
    ],
    citations: [
      pubmed("28615996", "ISSN position stand: creatine supplementation", "3–5 g maintenance dose; short-term fluid retention; safety in healthy people"),
      pubmed("33800439", "Smith-Ryan — creatine supplementation in women’s health", "Female stores, dosing, strength, and lifespan context"),
      pubmed("33557850", "Creatine misconceptions — ISSN review", "Water retention is mainly an early effect; monohydrate remains the reference form"),
      pubmed("12937471", "Powers — creatine, body water, and fluid distribution", "Total body water rose; intracellular/extracellular split did not; women were included"),
      pubmed("29138605", "Chilibeck — creatine and resistance training in older adults", "Greater lean mass and strength versus training alone"),
      pubmed("29704637", "Avgerinos — creatine and cognition in healthy people", "Possible short-term memory and reasoning effects; other domains mixed"),
      pubmed("42035842", "Creatine and kidney function — meta-analysis of randomised trials (2026)", "Creatinine rises slightly; no significant change in eGFR or urea"),
    ],
    relatedSupplements: ["creatine", "whey-protein"],
    relatedGuides: ["does-creatine-cause-hair-loss"],
  },
  {
    slug: "iron-forms-compared",
    title: "Iron forms compared",
    metaTitle: "Ferrous sulfate vs bisglycinate vs heme iron",
    description:
      "Test ferritin before you supplement. Ferrous sulfate is the cheap trial standard. Bisglycinate is easier on the gut. Heme iron polypeptide has not clearly beaten sulfate. Alternate-day dosing absorbs more of each dose.",
    summary:
      "Do not start iron because you are tired. Serum ferritin, read with the rest of an iron panel, is the usual first test, and inflammation can make ferritin look falsely reassuring. If a clinician has diagnosed iron deficiency, ferrous sulfate is the cheap, well-studied salt. Ferrous bisglycinate is a reasonable choice when sulfate upsets the gut. Heme iron polypeptide costs more and has not clearly outperformed ferrous salts in treatment trials. Alternate-day dosing absorbs more of each dose than daily dosing, because a dose raises hepcidin for about a day.",
    verdict:
      "Get the blood test first. If you need iron, pick the form you will actually keep taking: sulfate if you tolerate it, bisglycinate if you do not. Take it away from coffee, tea, calcium, and zinc, and consider a source of vitamin C. Do not invent a daily high-dose regimen without a diagnosis — iron overload is real, and children can be poisoned by adult tablets.",
    evidence: "strong",
    reviewed: "2026-12-22",
    sections: [
      {
        heading: "Test before you swallow anything",
        paragraphs: [
          "The NIH Office of Dietary Supplements notes that haemoglobin and haematocrit are common screens and are neither sensitive nor specific. Serum ferritin is the most efficient first look at iron stores. ODS cites a ferritin below 30 mcg/L as suggesting iron deficiency and below 10 mcg/L as suggesting iron-deficiency anaemia, with the caveat that inflammation can raise ferritin. A proper work-up often adds transferrin saturation and a clinical history: heavy periods, pregnancy, blood donation, gut disease, or a vegetarian diet.",
          "[Iron](/supplements/iron) is stored, not excreted in any useful way. People with hereditary haemochromatosis can overload. Men and postmenopausal women are not the usual iron-supplement customers. Fatigue has many causes. A bottle of iron is the wrong first move.",
        ],
      },
      {
        heading: "Sulfate, bisglycinate, and heme iron",
        paragraphs: [
          "Supplemental iron is labelled as elemental iron, not as the weight of the salt. Ferrous sulfate is about 20 percent elemental iron and is the form used in most treatment trials. It works. It also commonly causes nausea, constipation, and black stools. Ferrous bisglycinate is an amino-acid chelate. In a pregnancy trial, 25 mg of iron as bisglycinate prevented iron deficiency about as well as 50 mg as sulfate, with fewer gastrointestinal complaints. A later comparison of low-dose prophylactic salts again found bisglycinate the gentlest of the three tested.",
          "Heme iron in meat is better absorbed than nonheme iron, and diet still matters. Supplemental heme iron polypeptide is a different product. ODS lists it among forms that might cause fewer gut effects. A 2024 meta-analysis of heme versus nonheme supplements found the evidence very uncertain, with a possible reduction in side effects and no reliable win on iron-status markers in most groups. After gastric bypass, one small trial found ferrous sulfate corrected iron deficiency and heme iron polypeptide did not. Paying more for heme is not the default.",
        ],
      },
      {
        heading: "Alternate-day dosing, vitamin C, and timing",
        paragraphs: [
          "A dose of oral iron raises hepcidin, the hormone that blocks iron absorption, for about 24 hours. In iron-depleted women, 60 mg of iron as ferrous sulfate on alternate days produced higher fractional and total absorption than the same dose every day. A later study in women with iron-deficiency anaemia found the same pattern: absorption the day after a dose was substantially lower than absorption after a day off. Guidelines have not all caught up. If daily iron is what your clinician prescribed, follow that plan. If you are choosing a schedule with advice, alternate days are the better-absorption option.",
          "Take iron away from coffee, tea, calcium, zinc, and high-phytate meals. [Vitamin C](/supplements/vitamin-c) keeps nonheme iron in a more absorbable form; classic meal studies show a clear bump when ascorbic acid is present. Over a whole mixed diet the effect is smaller than in single-meal experiments, so vitamin C is a helper, not a substitute for treating deficiency. Keep iron four hours from levothyroxine. The adult upper level is 45 mg a day from food and supplements combined, set for gut effects; prescribed treatment doses are higher and belong with a diagnosis and follow-up bloods.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should I take iron if I feel tired?",
        answer:
          "Not without a blood test. Ferritin and an iron panel tell you whether iron is the problem. Unnecessary iron stores up, and fatigue has many other causes.",
      },
      {
        question: "Is ferrous bisglycinate better than ferrous sulfate?",
        answer:
          "Sulfate is the cheap, proven salt. Bisglycinate is often easier on the stomach and can work at a lower elemental dose in prevention trials. “Better” usually means the one you can tolerate for long enough to refill stores.",
      },
      {
        question: "Is heme iron better than ferrous sulfate?",
        answer:
          "Heme iron from food is well absorbed. Supplemental heme iron polypeptide is expensive, and treatment trials have not shown it clearly beats ferrous sulfate. It is an option if salts fail, not the first bottle.",
      },
      {
        question: "Should iron be taken every day or every other day?",
        answer:
          "Alternate-day dosing absorbs more of each dose because hepcidin stays up for about a day after iron. Daily dosing is still widely prescribed. Ask the clinician who ordered the iron, and do not change a pregnancy or anaemia plan on your own.",
      },
    ],
    citations: [
      ods("Iron", "Iron", "Ferritin, heme versus nonheme iron, forms, GI effects, 45 mg upper level"),
      pubmed("29032957", "Stoffel — consecutive versus alternate-day iron in iron-depleted women", "Alternate-day 60 mg improved fractional and total absorption"),
      pubmed("31413088", "Alternate-day iron in women with iron-deficiency anaemia", "Fractional absorption 40–50% higher after a day off"),
      pubmed("24152889", "Ferrous bisglycinate versus sulfate in pregnancy", "25 mg bisglycinate comparable to 50 mg sulfate; fewer GI complaints"),
      pubmed("3700141", "Hallberg — ascorbic acid and nonheme iron absorption", "Vitamin C enhances nonheme iron absorption from meals"),
      pubmed("11124756", "Cook and Reddy — vitamin C and iron absorption from a complete diet", "The meal effect is smaller across a whole diet"),
      pubmed("39708071", "Heme versus non-heme iron supplements — meta-analysis", "Very low certainty; possible fewer side effects, no reliable status win"),
      pubmed("28779269", "Ferrous sulfate versus heme iron polypeptide after gastric bypass", "Sulfate corrected iron deficiency; heme polypeptide did not"),
    ],
    relatedSupplements: ["iron", "vitamin-c", "calcium", "zinc"],
    relatedGuides: [],
  },
  {
    slug: "zinc-for-colds",
    title: "Zinc for colds",
    metaTitle: "Zinc lozenges for colds",
    description:
      "Zinc lozenges started soon after symptoms begin may shorten a cold. Swallowed daily pills are a different use. Stay within the 40 mg upper limit for chronic use, and avoid intranasal zinc.",
    summary:
      "If you try zinc for a cold, use acetate or gluconate lozenges, start soon after symptoms begin, and stop when the cold ends. A 2024 Cochrane review found zinc may shorten an ongoing cold, with low certainty, and found little or no preventive effect. Swallowed zinc tablets are not the same intervention as a lozenge dissolved in the mouth. The adult upper limit for zinc is 40 mg a day; chronic intakes above that deplete copper. Do not put zinc up the nose: intranasal products have been linked to lasting loss of smell.",
    verdict:
      "A short course of zinc acetate or gluconate lozenges at the first sign of a cold is a reasonable experiment if you can tolerate the taste. Do not take high-dose zinc every day through the winter. Do not use zinc nasal sprays or gels. If you already take a daily zinc supplement, count it toward the 40 mg ceiling.",
    evidence: "moderate",
    reviewed: "2026-12-22",
    sections: [
      {
        heading: "Lozenges versus swallowed pills",
        paragraphs: [
          "The NIH Office of Dietary Supplements summarises the cold literature this way: zinc in lozenge or syrup form, started shortly after a cold begins, appears to shorten duration and does not reliably change severity. The proposed local action is ionic zinc in the mouth and throat, which is why a lozenge that dissolves slowly is the product used in the better-known trials. A swallowed tablet that never lingers in the oropharynx is a different exposure.",
          "[Zinc](/supplements/zinc) acetate and zinc gluconate are the salts in those lozenge trials. A 2017 meta-analysis limited to placebo-controlled lozenge trials above 75 mg of zinc a day found colds about a third shorter, with acetate and gluconate performing similarly. Lozenges that also contain citric acid or other binders that lock zinc away are a known reason some products fail. Read the inactive ingredients, not just the milligrams.",
        ],
      },
      {
        heading: "How large the effect actually is",
        paragraphs: [
          "The 2024 Cochrane review of zinc for prevention and treatment of the common cold included 34 trials and 8,526 people. For prevention, zinc made little or no difference. For treatment, colds lasted on average about two days less, with low certainty, and non-serious side effects such as bad taste and nausea were more common. ODS also cites that review. An earlier Cochrane review of zinc for colds was withdrawn in 2015 after errors were identified; it is not a source to lean on.",
          "Start early. ODS describes benefit when zinc is taken shortly after symptoms begin; the existing zinc entry on this site uses within 24 hours, which matches how the lozenge trials were run. Zinc does not replace rest, fluids, or medical care for breathing difficulty, chest pain, or a high fever that is not behaving like a cold. It is also not a daily immune vitamin. People who are zinc-deficient are a separate clinical problem.",
        ],
      },
      {
        heading: "The 40 mg ceiling, copper, and the nose",
        paragraphs: [
          "The adult Tolerable Upper Intake Level for zinc from food and supplements is 40 mg a day. ODS set that ceiling because of copper. Intakes of 50 mg or more for weeks can block copper absorption, lower HDL cholesterol, and impair immune function. Acquired copper deficiency can look like anaemia that does not respond to iron, low white cells, or a spinal-cord syndrome. Cold-lozenge doses are high on purpose and are meant to last days, not months. Do not run a 75–100 mg lozenge regimen as a winter habit. See [copper](/supplements/copper) for what deficiency looks like.",
          "Intranasal zinc is a different product and a different risk. By 2009 the US Food and Drug Administration had more than 130 reports of anosmia — loss of smell, sometimes lasting — linked to certain zinc nasal gels and swabs, and it warned people not to use them. FDA later noted that oral zinc tablets and lozenges had not been implicated in those anosmia reports. If a product is sprayed or swabbed into the nose, skip it. Separate oral zinc from iron, calcium, and tetracycline or quinolone antibiotics, as described on the zinc entry.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do zinc lozenges shorten a cold?",
        answer:
          "They may. Cochrane’s 2024 review found about a two-day reduction in duration, with low certainty, and more taste and nausea complaints. Start soon after symptoms begin, and use a lozenge, not a swallowed tablet.",
      },
      {
        question: "Should I take zinc every day to prevent colds?",
        answer:
          "The prevention evidence is weak: Cochrane found little or no reduction in the risk of catching a cold. Daily high-dose zinc also runs into the 40 mg upper limit and copper depletion.",
      },
      {
        question: "What is the upper limit for zinc?",
        answer:
          "40 mg a day for adults, from food and supplements combined. Short cold-lozenge courses use higher daily amounts for a few days. That is not a licence for chronic high-dose zinc.",
      },
      {
        question: "Is zinc nasal spray safe for colds?",
        answer:
          "No. Intranasal zinc has been linked to long-lasting or permanent loss of smell. Use oral lozenges if you use zinc at all, and stop if you lose your sense of smell for any reason and seek care.",
      },
    ],
    citations: [
      ods("Zinc", "Zinc", "UL of 40 mg, copper interaction, cold lozenges, nasal products"),
      pubmed("38719213", "Cochrane 2024 — zinc for prevention and treatment of the common cold", "Little preventive effect; duration may shorten; more non-serious adverse events"),
      pubmed("28515951", "Hemilä — zinc acetate versus gluconate lozenges", "About one-third shorter colds at >75 mg/day in lozenge trials"),
      {
        label: "FDA — homeopathic drug products guidance, including intranasal zinc anosmia reports",
        url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/homeopathic-drug-products-guidance-fda-staff-and-industry",
        supports: "By 2009 FDA had more than 130 anosmia reports linked to Zicam intranasal zinc",
      },
      ods("Copper", "Copper", "Zinc-induced copper deficiency"),
    ],
    relatedSupplements: ["zinc", "copper", "vitamin-c"],
    relatedGuides: [],
  },
  {
    slug: "electrolytes-when-you-need-them",
    title: "Electrolytes: when you actually need them",
    metaTitle: "When you actually need electrolytes",
    description:
      "Plain water is enough for ordinary days. Sodium, potassium, and magnesium matter more with heavy sweat, long endurance work, heat, vomiting, or diarrhoea. High-sodium packets are a poor default if you have high blood pressure or kidney disease.",
    summary:
      "For a normal day and a workout under about an hour, plain water and meals cover electrolyte needs. Sodium is the electrolyte you lose in sweat in meaningful amounts. Potassium and magnesium matter more as diet gaps and, for potassium, as losses in diarrhoea. Endurance sessions, heavy sweat, heat, and illness are the situations where a sodium-containing drink earns its place. High-sodium packets can push daily sodium well above the 2,300 mg chronic-disease reduction target, which is the wrong direction if you have high blood pressure or kidney disease.",
    verdict:
      "Drink water unless you are sweating heavily for a long time, training in heat, or losing fluid through vomiting or diarrhoea. If you buy an electrolyte mix, read the sodium milligrams first. Do not use high-sodium sports packets as a daily wellness drink. Get potassium from food. People with kidney disease, or who take ACE inhibitors, ARBs, or potassium-sparing diuretics, should not improvise electrolyte supplements.",
    evidence: "moderate",
    reviewed: "2026-12-22",
    sections: [
      {
        heading: "What sodium, potassium, and magnesium actually do",
        paragraphs: [
          "Sodium is the main electrolyte in sweat and the main regulator of extracellular fluid, including plasma volume. The American College of Sports Medicine position stand on exercise and fluid replacement puts average sweat sodium around 35 mmol per litre, with a wide range, and notes that sweat potassium, calcium, and magnesium losses are much smaller. Potassium sits mostly inside cells and is abundant in fruit, vegetables, and dairy. The NIH Office of Dietary Supplements notes that most US adults fall short of potassium intake, and that higher potassium intake is linked to lower blood pressure — from food, not from high-dose pills.",
          "[Magnesium](/supplements/magnesium-glycinate) is a different problem. The gap is usually diet, not a Tuesday spin class. The adult upper limit for magnesium from supplements is 350 mg a day because of diarrhoea. An electrolyte powder that also dumps magnesium oxide into the bottle is not a clever two-for-one. See [which magnesium to take](/guides/which-magnesium) if the actual question is a magnesium supplement.",
        ],
      },
      {
        heading: "When water is enough, and when it is not",
        paragraphs: [
          "ACSM’s practical line is to start exercise hydrated, drink to limit body-mass loss from sweat to less than about 2 percent, and replace remaining losses afterwards. For activity that is not prolonged, water plus a normal meal is enough. Sodium-containing drinks become more useful as sessions stretch, especially past an hour, in heat, or when sweat losses are large. Sweat rate and sweat sodium vary widely by person and sport; football and endurance athletes sit at the high end of measured sodium loss.",
          "Illness is the other clear case. WHO recommends oral rehydration salts — clean water, glucose, and salts including sodium and potassium — for diarrhoea, because stool losses take water and electrolytes with them. A sports drink is not the same formula as WHO ORS, and severe dehydration needs medical care. Vomiting, high fever, and inability to keep fluid down are not occasions for a flavoured sodium packet from a gym bag.",
        ],
      },
      {
        heading: "Reading a high-sodium packet, and who should not",
        paragraphs: [
          "The National Academies set a chronic disease risk reduction intake for sodium at 2,300 mg a day for adults: intakes above that are the ones to reduce. Many “electrolyte” sticks are built for salty sweaters and list several hundred to 1,000 mg of sodium per serving. One packet can be a large fraction of a day’s sodium before breakfast. That can make sense after two hours in the heat. It is a poor daily habit for someone whose blood pressure is already high, or whose clinician has asked them to limit sodium.",
          "[Potassium](/supplements/potassium) supplements in the US are typically capped at 99 mg per tablet because larger pharmaceutical doses have caused gut injury, and because high potassium can cause dangerous heart rhythms when kidneys cannot clear it. ODS warns that potassium salt substitutes and high-potassium products are a problem in kidney disease. ACE inhibitors, ARBs, and potassium-sparing diuretics raise the same issue. Magnesium is unsafe to add freely in kidney disease as well. If any of that applies, electrolyte products are a medication question, not a wellness aisle question.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need electrolytes if I just drink water?",
        answer:
          "On an ordinary day, yes, water and meals are enough. Electrolyte drinks earn their keep with prolonged sweat, heat, endurance work, or fluid losses from illness.",
      },
      {
        question: "Which electrolyte matters most in sweat?",
        answer:
          "Sodium. Sweat potassium and magnesium losses are much smaller. That is why rehydration advice focuses on fluid plus sodium, not on megadose magnesium powders.",
      },
      {
        question: "Are high-sodium electrolyte packets healthy?",
        answer:
          "They are a tool for heavy sweat losses. They are not a health drink. Check the sodium milligrams against the 2,300 mg daily reduction target, especially if you have high blood pressure.",
      },
      {
        question: "Who should be careful with electrolyte supplements?",
        answer:
          "People with kidney disease, heart failure, or high blood pressure, and anyone taking ACE inhibitors, ARBs, or potassium-sparing diuretics. Potassium and magnesium can accumulate when kidneys cannot clear them.",
      },
    ],
    citations: [
      pubmed("17277604", "ACSM position stand — exercise and fluid replacement", "Sweat sodium, sodium-containing drinks, and avoiding over-drinking"),
      pubmed("31230518", "Baker — sweat rate and sweat sodium norms by sport", "Endurance and football show the largest sweat sodium losses"),
      ods("Potassium", "Potassium", "Food versus supplements, 99 mg tablet convention, kidney and drug cautions"),
      ods("Magnesium", "Magnesium", "Supplemental upper limit of 350 mg; kidney caution"),
      {
        label: "National Academies — Dietary Reference Intakes for sodium and potassium",
        url: "https://nap.nationalacademies.org/catalog/25353/dietary-reference-intakes-for-sodium-and-potassium",
        supports: "Adult sodium CDRR of 2,300 mg/day",
      },
      {
        label: "WHO — Diarrhoeal disease",
        url: "https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease",
        supports: "Oral rehydration salts replace water and electrolytes lost in diarrhoea",
      },
    ],
    relatedSupplements: ["magnesium-glycinate", "potassium"],
    relatedGuides: ["which-magnesium"],
  },
  {
    slug: "tongkat-ali",
    title: "Tongkat Ali: what the trials actually show",
    metaTitle: "Tongkat Ali evidence and safety",
    description:
      "Small trials of standardised Eurycoma longifolia extract report stress, mood, or testosterone signals. Marketing claims run ahead of that file. Liver injury and heavy-metal contamination are real caveats.",
    summary:
      "Tongkat ali (Eurycoma longifolia) is a Southeast Asian root sold for testosterone, libido, and stress. The human trials are small, short, and often use one branded water extract. Some studies report lower cortisol or higher testosterone; others, including a 12-week trial in healthy men, found no testosterone change versus placebo. That is not a proven testosterone therapy. Standardisation, liver injury reports, and heavy-metal contamination of some products are the safety issues that matter more than the marketing.",
    verdict:
      "Do not buy tongkat ali expecting a reliable rise in testosterone or a treatment for low libido, infertility, or depression. If you still want to try it, use a labelled water extract with a known milligram dose, stop if you feel unwell, and skip it in pregnancy, breastfeeding, hormone-sensitive conditions, or liver disease. Get a product with third-party testing if you can: some tongkat ali preparations have failed heavy-metal limits.",
    evidence: "limited",
    reviewed: "2026-12-22",
    sections: [
      {
        heading: "Stress, cortisol, and the small human trials",
        paragraphs: [
          "[Tongkat ali](/supplements/tongkat-ali) is the root of Eurycoma longifolia. A 2013 placebo-controlled trial gave 200 mg a day of a standardised hot-water extract to 63 moderately stressed adults for four weeks. The extract group reported less tension, anger, and confusion, with lower salivary cortisol and higher salivary testosterone. That is one short trial, with industry-linked authorship, measuring hormones in saliva. It is a signal, not a treatment guideline for anxiety or burnout.",
          "Ashwagandha has a larger stress literature and its own liver warning; see [ashwagandha versus rhodiola](/guides/ashwagandha-vs-rhodiola). Tongkat ali should not be stacked on ashwagandha “for cortisol.” There is no trial of that combination, and both botanicals already carry safety caveats.",
        ],
      },
      {
        heading: "Testosterone claims versus what was measured",
        paragraphs: [
          "A 2012 randomised trial in 109 men aged 30–55 used 300 mg a day of a freeze-dried water extract for 12 weeks. Quality-of-life and some sexual-function scores improved. Total and free testosterone did not differ from placebo. That result is inconvenient for the “testosterone booster” label, and it is part of the actual file.",
          "A 2022 systematic review pooled five randomised trials and reported higher total testosterone with Eurycoma longifolia, with a stronger signal in men classed as hypogonadal. The authors still said more research is needed before clinical use. A 2023 review of purported testosterone boosters rated Eurycoma as possibly effective, which is a low bar. Extracts, doses, and assays differ. A rise in a lab number, when it happens, is not the same as treating diagnosed hypogonadism, which is a medical diagnosis.",
        ],
      },
      {
        heading: "Standardisation, liver injury, metals, and who should avoid it",
        paragraphs: [
          "Trials that found anything used characterised water extracts, often 100–300 mg a day of a branded powder, not mystery root powder. A label that does not say the extract ratio or the daily milligrams is a guess. “200:1” on a tub is not a clinical dose.",
          "NIH LiverTox lists tongkat ali as a possible rare cause of clinically apparent liver injury, with the caveat that some cases involved bodybuilding products and possible unacknowledged steroid use. A 2024 case report described acute liver injury after tongkat ali. Stop the product and seek care for jaundice, dark urine, or severe fatigue. Separately, a Malaysian survey found mercury above the national limit in 26 percent of sampled tongkat ali hitam products. Lead and cadmium have also been measured in some supplements. Pregnancy, breastfeeding, children, hormone-sensitive cancers, and liver disease are reasons to skip it. Anyone on hormone therapy or with prostate disease should ask a clinician first.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does tongkat ali increase testosterone?",
        answer:
          "Some small trials and one meta-analysis report higher total testosterone. A 12-week trial in healthy men found no difference from placebo. It is not a proven treatment for low testosterone.",
      },
      {
        question: "Does tongkat ali lower cortisol or help stress?",
        answer:
          "One four-week trial in moderately stressed adults reported lower salivary cortisol and better mood scores. That is thin evidence, not a substitute for care for an anxiety disorder.",
      },
      {
        question: "Is tongkat ali safe for the liver?",
        answer:
          "Short trials usually found no liver-enzyme signal. Isolated liver-injury cases exist, and LiverTox rates it a possible rare cause. Avoid it if you already have liver disease, and stop it if you become jaundiced or unwell.",
      },
      {
        question: "Who should not take tongkat ali?",
        answer:
          "People who are pregnant or breastfeeding, children, anyone with liver disease or a hormone-sensitive cancer, and anyone who cannot get a product with credible identity and contaminant testing. Ask a clinician if you take hormone therapy.",
      },
    ],
    citations: [
      pubmed("23705671", "Talbott — tongkat ali, stress hormones, and mood", "200 mg/day for 4 weeks; lower salivary cortisol, higher salivary testosterone"),
      pubmed("23243445", "Ismail — Eurycoma longifolia in men, 12-week RCT", "Quality of life and sexual scores improved; testosterone unchanged versus placebo"),
      pubmed("36013514", "Leisegang — Eurycoma longifolia and testosterone meta-analysis", "Pooled rise in total testosterone; authors call for more research"),
      pubmed("37697053", "Testosterone boosters — systematic review", "Eurycoma rated possibly effective among many products that failed"),
      pubmed("23419023", "Natural Standard — tongkat ali evidence review", "Early systematic summary of efficacy and safety"),
      {
        label: "LiverTox — Tongkat Ali",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK609015/",
        supports: "Possible rare cause of clinically apparent liver injury",
      },
      pubmed("38646387", "Tongkat ali-associated liver injury — case report", "Acute hepatocellular injury after use"),
      pubmed("16567029", "Mercury contamination in tongkat Ali hitam products", "26% of sampled products exceeded the Malaysian mercury limit"),
    ],
    relatedSupplements: ["tongkat-ali", "ashwagandha", "maca", "fenugreek"],
    relatedGuides: ["ashwagandha-vs-rhodiola"],
  },
  {
    slug: "supplements-on-glp-1",
    title: "What supplements should you take on Zepbound, Wegovy, or another GLP-1?",
    metaTitle: "Supplements to take on Zepbound, Wegovy, or Ozempic",
    description:
      "Protein comes first, then fibre for constipation. A multivitamin and vitamin D are reasonable if you eat much less. Nothing is required for everyone.",
    summary:
      "Nobody has shown that everyone on tirzepatide (Zepbound, Mounjaro) or semaglutide (Wegovy, Ozempic) needs a supplement. The real problem is that you are eating much less. Start with protein, using a powder only if food does not get you there. Add psyllium if you are constipated. A standard multivitamin and vitamin D are sensible if your meals have become very small. Take iron or B12 when a blood test or your history points to it.",
    verdict:
      "Spend money on protein first and fibre second. A plain once-daily multivitamin is a reasonable backup when you are eating little. Skip anything sold as a “GLP-1 support” blend unless its label beats a multivitamin and a tub of protein on dose and price. If you cannot keep food or fluids down, call your prescriber. That is a medication problem, and a supplement will not fix it.",
    evidence: "limited",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "What people on these drugs run short of",
        paragraphs: [
          "A 2025 study collected three-day food records from adults taking a GLP-1 drug. On average they fell short on fibre, calcium, iron, magnesium, potassium, choline, and vitamins A, C, D, and E. Their protein was also too low for their body weight. They got enough B vitamins, zinc, selenium, and copper from food. The study had no comparison group, and plenty of adults who take no medication miss the same targets.",
          "A separate review of medical records found a nutritional deficiency diagnosed in 12.7 percent of patients within six months of starting a GLP-1 drug and in 22.4 percent within a year. Vitamin D was the most common. Most of those patients had type 2 diabetes, and people who are tested more often are diagnosed more often, so this does not prove that the drug caused the deficiency.",
        ],
      },
      {
        heading: "Protein, and why lifting matters as much",
        paragraphs: [
          "In the body-scan part of the SURMOUNT-1 trial, people on tirzepatide lost about 21 percent of their body weight over 72 weeks. Roughly three quarters of that was fat and one quarter was lean mass. The split was the same in the placebo group, so this is what weight loss does in general. A 2026 meta-analysis found that the smallest share of lean mass was lost when people combined lifestyle changes with resistance training.",
          "A 2025 joint advisory from four US medical and nutrition societies suggests 1.2 to 1.6 g of protein per kilogram a day during active weight loss, or more simply 80 to 120 g a day. It warns that using your actual weight can overstate the target if you have obesity. [Whey](/supplements/whey-protein) or another powder is a convenient way to close a gap. It has no special effect beyond the protein in it. People with kidney disease should agree a target with their clinician first.",
        ],
      },
      {
        heading: "Constipation: fibre first, then magnesium",
        paragraphs: [
          "Constipation affected 11 to 17 percent of people on Zepbound in its trials, compared with 5 percent on placebo. For chronic constipation in general, a meta-analysis of 16 trials found that fibre supplements helped, that [psyllium](/supplements/psyllium) was one of the types that worked, and that it took more than 10 g a day for at least four weeks. Those trials were not done in people on GLP-1 drugs. Start with a small dose, increase it slowly, and take it with a full glass of water.",
          "The joint advisory also lists daily magnesium for constipation. Citrate loosens stools more than glycinate does, as explained in [which magnesium to take](/guides/which-magnesium). Do not add magnesium without asking if you have kidney disease. Severe stomach pain, or constipation with vomiting, needs medical attention.",
        ],
      },
      {
        heading: "Multivitamin, vitamin D, B12, and iron",
        paragraphs: [
          "The joint advisory says supplements can be considered for nutrients at risk, naming vitamin D, calcium, B12, or a [multivitamin](/supplements/multivitamin) with minerals. That is expert advice about filling gaps. We did not find a trial showing that a multivitamin improves health or weight loss in people on these drugs.",
          "[Vitamin B12](/supplements/vitamin-b12) deserves a blood test if you also take metformin, which is known to lower it, or if you eat no animal foods. Take [iron](/supplements/iron) only when a test shows you need it. It can worsen both nausea and constipation, which you may already have.",
        ],
      },
      {
        heading: "What to skip or check first",
        paragraphs: [
          "Hair loss was reported by about 5 percent of people on Zepbound and 1 percent on placebo, and the label links it to losing weight. [Biotin](/supplements/biotin) has not been shown to prevent it, and high doses can distort some blood tests, including thyroid and heart tests.",
          "Be careful with supplements that lower blood sugar, such as [berberine](/guides/berberine-for-blood-sugar), if you also take insulin or a sulfonylurea. The combination of those medicines with tirzepatide already raises the risk of low blood sugar. The Zepbound label also says that the drug slows stomach emptying, which can change how oral medicines are absorbed. It specifically warns that birth control pills may work less well for four weeks after starting and after each dose increase.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need a multivitamin on Zepbound or Wegovy?",
        answer:
          "It is reasonable if you are eating much less than usual, but it is not required for everyone. Expert groups suggest considering one. We did not find a trial showing better outcomes from taking one with a GLP-1 drug.",
      },
      {
        question: "How much protein should I eat on a GLP-1?",
        answer:
          "A 2025 joint advisory suggests 80 to 120 g a day for most adults who are actively losing weight, or 1.2 to 1.6 g per kilogram. Ask your clinician for a personal target if you have kidney disease.",
      },
      {
        question: "Can I take creatine on a GLP-1?",
        answer:
          "There is no known interaction, and creatine helps strength when you lift. We did not find a trial showing that it protects muscle in people on these drugs. Drink enough, and tell your clinician before a kidney test, because creatine raises creatinine.",
      },
      {
        question: "What helps constipation on Zepbound?",
        answer:
          "Fluids, fibre from food, and psyllium increased slowly are a sensible start. Magnesium citrate is another option if your kidneys are healthy. Get medical help for severe pain or vomiting.",
      },
    ],
    citations: [
      pubmed("40450457", "Joint advisory — nutritional priorities to support GLP-1 therapy for obesity (2025)", "Protein targets, constipation advice, and nutrients to consider supplementing"),
      pubmed("40352260", "Nutrient intake during GLP-1 receptor agonist use (2025)", "Average intakes compared with recommended intakes"),
      pubmed("40584822", "Nutritional deficiencies in adults using GLP-1 receptor agonists (2025)", "12.7% diagnosed by 6 months and 22.4% by 12 months"),
      pubmed("39996356", "SURMOUNT-1 body composition substudy (2025)", "About 75% of weight lost was fat and 25% lean mass, in both groups"),
      pubmed("41877354", "Lean mass changes with incretin therapy versus lifestyle — meta-analysis (2026)", "Smallest lean-mass share when lifestyle included resistance training"),
      pubmed("35816465", "Fibre supplements for chronic constipation — meta-analysis (2022)", "Psyllium, more than 10 g a day, at least 4 weeks"),
      {
        label: "Zepbound (tirzepatide) prescribing information",
        url: "https://pi.lilly.com/us/zepbound-uspi.pdf",
        supports: "Constipation and hair-loss rates, oral contraceptive warning, low blood sugar with insulin or sulfonylureas",
      },
      ods("VitaminB12", "Vitamin B12", "Metformin and low B12"),
      ods("Biotin", "Biotin", "Interference with laboratory tests"),
    ],
    relatedSupplements: ["whey-protein", "psyllium", "multivitamin", "vitamin-d3", "vitamin-b12"],
    relatedGuides: ["which-magnesium", "creatine-and-kidney-tests", "supplements-not-to-take-together"],
  },
  {
    slug: "supplements-not-to-take-together",
    title: "What vitamins and supplements should not be taken together?",
    metaTitle: "Vitamins that should not be taken together (chart)",
    description:
      "Take calcium apart from iron and zinc, and iron apart from zinc. Most other common pairs, including vitamin D and magnesium, are fine. See the full chart.",
    summary:
      "The main pairs to separate are calcium with iron, calcium with zinc, and higher-dose iron with zinc, because they compete for absorption. Taking them at different meals solves that. High-dose zinc for weeks is a bigger problem, because it can cause a copper deficiency. A few pairs should not be combined at all, such as St John’s wort with 5-HTP. Vitamin D with magnesium, vitamin C with iron, and vitamin C with B12 are all fine together.",
    verdict:
      "If you take one multivitamin and nothing else, you do not need a schedule. If you take separate iron, calcium, or zinc, put them at different meals. Check your labels for the same nutrient appearing in two products, because that is an easy mistake to miss. If you take a prescription, check the medicine before you worry about the vitamins.",
    evidence: "moderate",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "Chart: which supplements to separate",
        paragraphs: [
          "Taking a pair marked “separate” together will not usually hurt you. You will just absorb less of one of them. No study has set an exact gap in hours for these pairs, so different meals is a practical rule.",
          "To check your own list, use the [supplement interaction checker](/supplement-interaction-checker).",
        ],
        table: {
          headers: ["Combination", "What to do", "Why"],
          rows: [
            ["Calcium + iron", "Separate", "Calcium taken with food reduces iron absorption"],
            ["Calcium + zinc", "Separate", "600 mg of calcium halved zinc absorption from a test meal"],
            ["Iron (25 mg or more) + zinc", "Separate", "Iron at this dose can reduce zinc absorption"],
            ["Zinc (50 mg or more a day) for weeks", "Avoid without medical advice", "Can cause copper deficiency"],
            ["St John’s wort + 5-HTP", "Avoid", "Both act on serotonin"],
            ["Ashwagandha + kava", "Avoid", "Both have been linked to liver injury"],
            ["Several sleep aids at once", "Use one, not several", "Drowsiness adds up"],
            ["Vitamin D + magnesium", "Fine together", "No absorption conflict listed by the NIH"],
            ["Vitamin D + calcium", "Fine together", "Vitamin D helps you absorb calcium"],
            ["Vitamin C + iron", "Fine together", "Vitamin C helps absorption of iron from plants and supplements"],
            ["Vitamin C + B12", "Fine together", "1 g of vitamin C did not reduce B12 absorption"],
            ["Magnesium + zinc", "Fine at normal doses", "Interference was seen at 142 mg of zinc a day"],
          ],
        },
      },
      {
        heading: "Calcium, iron, and zinc",
        paragraphs: [
          "In a 1991 study of 61 volunteers, every [calcium](/supplements/calcium) supplement tested reduced absorption of an [iron](/supplements/iron) supplement when the two were taken with food. On an empty stomach, calcium carbonate did not. The NIH describes the long-term effect as unsettled, but separating them costs you nothing. If you take iron because you are deficient, give it its own time of day.",
          "In a 1997 study, a 600 mg calcium supplement cut [zinc](/supplements/zinc) absorption from a meal by half. The NIH says that 25 mg or more of elemental iron taken at the same time as zinc can also reduce zinc absorption. A multivitamin contains all three by design. You absorb a bit less of each, and for most people that does not matter.",
        ],
      },
      {
        heading: "When the problem is dose",
        paragraphs: [
          "Zinc at 50 mg or more a day for weeks can block [copper](/supplements/copper) absorption, and taking the two at different times is not a proven fix. The adult upper limit for zinc is 40 mg a day from food and supplements combined. Count the zinc in your multivitamin, your cold lozenges, and any “immune” product together.",
          "The same check applies to vitamin A, vitamin D, vitamin B6, and iron, which often appear in more than one bottle. Calcium is also absorbed best at 500 mg or less at a time, so split a larger dose.",
        ],
      },
      {
        heading: "If you take medication",
        paragraphs: [
          "These gaps matter more than any vitamin pair. Take levothyroxine at least four hours apart from calcium carbonate and iron. Take tetracycline and quinolone antibiotics at least two hours before, or four to six hours after, magnesium or zinc. Take magnesium at least two hours apart from bone drugs such as alendronate.",
          "[St John’s wort](/supplements/st-johns-wort) weakens many medicines, including birth control pills, warfarin, and some HIV and cancer drugs, and it can cause serious serotonin-related effects with antidepressants. Spacing the doses does not solve that. Show your pharmacist the full list of what you take.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I take vitamin D and magnesium together?",
        answer:
          "Yes. The NIH lists no absorption conflict between them. Take them with a meal, which helps vitamin D absorption and is gentler on the stomach.",
      },
      {
        question: "Can I take zinc and magnesium together?",
        answer:
          "Yes, at normal doses. Zinc reduced magnesium absorption in a study that used 142 mg of zinc a day, which is more than three times the adult upper limit of 40 mg.",
      },
      {
        question: "Can I take iron and vitamin C together?",
        answer:
          "Yes. Vitamin C helps your body absorb the type of iron found in plants and most supplements. Keep calcium and coffee or tea away from the same dose.",
      },
      {
        question: "Can I take all my vitamins at once?",
        answer:
          "Usually, if they do not include separate iron, calcium, or high-dose zinc. A single multivitamin is fine. If you take those minerals on their own, put them at different meals.",
      },
    ],
    citations: [
      pubmed("1984334", "Calcium supplementation — effect on iron absorption (1991)", "All calcium supplements reduced absorption of supplemental iron taken with food"),
      pubmed("9174476", "High calcium intakes and zinc absorption (1997)", "600 mg calcium reduced zinc absorption from a meal by 50%"),
      pubmed("7836627", "Zinc and magnesium balance (1994)", "142 mg a day of zinc reduced magnesium absorption"),
      pubmed("7112085", "Megadose vitamin C and B12 absorption (1982)", "1 g of vitamin C did not reduce B12 absorption"),
      pubmed("19859815", "St John’s wort drug interactions — review (2009)", "Serotonin syndrome with SSRIs; reduced levels of several medicines"),
      ods("Iron", "Iron", "Calcium, zinc, and levothyroxine interactions; vitamin C and absorption"),
      ods("Zinc", "Zinc", "Iron at 25 mg or more, copper, antibiotics, 40 mg upper limit"),
      ods("Calcium", "Calcium", "500 mg per dose; levothyroxine interaction; vitamin D and absorption"),
      ods("Magnesium", "Magnesium", "High-dose zinc, antibiotics, and bisphosphonates"),
      {
        label: "NCCIH — St. John’s Wort",
        url: "https://www.nccih.nih.gov/health/st-johns-wort",
        supports: "Weakens many medicines; serotonin-related effects",
      },
      {
        label: "LiverTox — Ashwagandha",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK548536/",
        supports: "Likely cause of clinically apparent liver injury",
      },
    ],
    relatedSupplements: ["iron", "calcium", "zinc", "magnesium-glycinate", "copper"],
    relatedGuides: ["vitamin-d-and-k2", "iron-forms-compared", "supplements-with-adderall-or-vyvanse"],
  },
  {
    slug: "creatine-gummies-vs-powder",
    title: "Creatine gummies vs powder: do gummies work?",
    metaTitle: "Creatine gummies vs powder: do gummies work?",
    description:
      "Gummies work if they contain the creatine on the label. In lab tests, about half of brands did not. Powder is safer. Here is how to check a gummy.",
    summary:
      "Creatine works the same way in a gummy as in a powder, provided the gummy actually contains it. That is the problem. In three separate rounds of testing between 2024 and 2025, roughly half or more of the gummy brands fell short of their labels, and several had almost no creatine at all. All five powders in one of those tests passed. Buy plain monohydrate powder unless a gummy brand publishes a recent test for the batch you are buying.",
    verdict:
      "Buy the powder. It is the form used in almost all of the research, and it is much harder to get wrong. Choose gummies only if you know you will not take powder, and only from a brand that shows an independent test of the finished gummy. Then count how many gummies make up 3 to 5 g, because it is often a handful.",
    evidence: "moderate",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "What the lab tests found",
        paragraphs: [
          "None of these tests was a peer-reviewed study, and each covered only a few brands. They still point the same way.",
        ],
        table: {
          headers: ["Test", "Gummies tested", "Result"],
          rows: [
            ["NOW, 2024", "12 brands", "Five or six failed, depending on the report"],
            ["SuppCo, 2025", "6 brands", "Four failed; two had no detectable creatine"],
            ["Eurofins lab tests reported by NutraIngredients, 2025", "9 brands", "Five had less than 2 percent of the claimed creatine"],
          ],
        },
      },
      {
        heading: "How far to trust those tests",
        paragraphs: [
          "NOW makes supplements, including creatine powder, so it has a reason to prefer that gummies look bad. One company that failed its test, Con-Cret, disputed the result and pointed to its own accredited lab. Gummies are also harder to test than powder, because the gel can interfere with the measurement.",
          "Brands change, too. Create failed in NOW’s 2024 test and passed in SuppCo’s 2025 test, with 4.59 g measured against a 4.5 g claim. A pass or a fail applies to the batch that was tested, so look for a recent result.",
        ],
      },
      {
        heading: "Why gummies lose creatine",
        paragraphs: [
          "Making a gummy involves water, heat, and usually acid. Creatine that dissolves in water gradually turns into creatinine, a waste product that does nothing for your muscles. Several of the failed gummies contained creatinine, which suggests that some of the creatine broke down. Products with no detectable creatine and no explanation are a different problem.",
          "One industry formulator says a perfectly clear gummy can be a warning sign, because intact creatine leaves a slightly gritty, chalky texture. That is a useful hint, and it is not a test.",
        ],
      },
      {
        heading: "When a gummy has the full dose",
        paragraphs: [
          "A 10-week trial published in 2026 gave 17 female beach volleyball players 5 g a day of creatine in gummies and compared them with 15 players in a control group. Jump height and change-of-direction speed improved in the creatine group. Muscle mass did not differ. It is one small trial, but it supports the obvious point that creatine in a gummy still works when it is really there.",
          "The daily target is the same in any form: 3 to 5 g of [creatine monohydrate](/supplements/creatine), every day, at whatever time suits you. You do not need a loading phase. If grittiness is what puts you off powder, stir it into a warm drink and finish it straight away.",
        ],
      },
    ],
    faqs: [
      {
        question: "Are creatine gummies as good as powder?",
        answer:
          "Only if they contain the full dose. Independent tests found that about half or more of the brands checked did not. Powder has been far more reliable.",
      },
      {
        question: "How many creatine gummies should I take a day?",
        answer:
          "Enough to reach 3 to 5 g of creatine. Read the amount per gummy, not only per serving. Brands in one test ranged from 250 to 1,700 mg per gummy, so 5 g could mean anywhere from 3 to 20 gummies.",
      },
      {
        question: "How can I tell if creatine gummies are real?",
        answer:
          "Ask for a certificate of analysis for your batch from an independent lab, showing creatine and creatinine in the finished gummy. A certificate for the raw powder that went into it does not answer the question.",
      },
      {
        question: "Do creatine gummies cause bloating?",
        answer:
          "Creatine can add some water weight in any form, mostly with large loading doses. Gummies may also contain sugar or sugar alcohols, and sugar alcohols upset some stomachs.",
      },
    ],
    citations: [
      {
        label: "SuppCo — creatine testing results (June 2025)",
        url: "https://supp.co/articles/suppco-tested-creatine-testing-results-gummies-failed-lab-analysis.md",
        supports: "Four of six gummies failed; five of five powders passed",
      },
      {
        label: "Nutraceuticals World — NOW creatine gummy tests (February 2024)",
        url: "https://www.nutraceuticalsworld.com/breaking-news/now-reports-widespread-failings-in-creatine-gummy-tests/",
        supports: "Twelve brands tested, creatinine findings, Con-Cret’s dispute, creatine per gummy",
      },
      {
        label: "SupplySide Supplement Journal — NOW creatine gummy tests",
        url: "https://supplysidesj.com/supplement-regulations/now-tests-creatine-gummies-finding-almost-half-to-be-severely-understrength-",
        supports: "Reports five of twelve brands failing",
      },
      {
        label: "NutraIngredients — are creatine gummies a viable format? (July 2025)",
        url: "https://www.nutraingredients.com/Article/2025/07/08/are-creatine-gummies-a-viable-delivery-format/",
        supports: "Nine brands tested at Eurofins; heat, acid, and water in manufacturing",
      },
      pubmed("41900512", "Creatine gummies in female beach volleyball athletes (2026)", "10-week trial; jump height and change-of-direction speed improved"),
      pubmed("28615996", "ISSN position stand — creatine (2017)", "Monohydrate efficacy and dosing"),
      pubmed("8828669", "Muscle creatine loading in men (1996)", "3 g a day fills muscle stores within about 28 days"),
    ],
    relatedSupplements: ["creatine"],
    relatedGuides: ["creatine-for-women", "creatine-and-kidney-tests", "does-creatine-cause-hair-loss"],
  },
  {
    slug: "creatine-and-kidney-tests",
    title: "Does creatine raise creatinine on a kidney blood test?",
    metaTitle: "Creatine, high creatinine, and kidney blood tests",
    description:
      "Yes, slightly. That can make healthy kidneys look worse on an eGFR. Tell your doctor you take creatine, and ask whether a cystatin C test would help.",
    summary:
      "Yes. Your body turns creatine into creatinine, so supplements raise the number that labs use to estimate kidney function. The average rise in trials is about 0.13 mg/dL. That can make your eGFR look lower even when your kidneys are filtering normally. Tell whoever ordered the test that you take creatine, and ask whether a cystatin C test would help. Muscle creatine takes about 30 days to return to normal after you stop.",
    verdict:
      "If you are healthy and your creatinine came back slightly high while you were taking creatine, the supplement is a likely reason, but do not assume it. Tell your clinician and get it checked properly. If you have kidney disease, or a condition or medicine that affects your kidneys, ask before you take creatine at all.",
    evidence: "moderate",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "Why the number goes up",
        paragraphs: [
          "Creatine and creatinine are different things with confusingly similar names. [Creatine](/supplements/creatine) is stored in muscle and used for energy. Creatinine is the waste left when creatine breaks down, and your kidneys clear it. Labs measure creatinine because it builds up when kidneys fail. Taking more creatine gives you more creatinine to clear, even when nothing is wrong.",
          "A 2026 meta-analysis of 20 randomised trials found that creatine raised creatinine by an average of 0.13 mg/dL. Urea did not change, and neither did estimated kidney function to a statistically reliable degree. The eGFR result was imprecise, and the authors asked for trials longer than a year.",
        ],
      },
      {
        heading: "What it can do to your eGFR",
        paragraphs: [
          "The eGFR on your report is usually calculated from creatinine, your age, and your sex. Here is an example using the standard 2021 equation. A 40-year-old man with a creatinine of 1.0 mg/dL has an eGFR of about 98. Add 0.13 and it reads about 84. His kidneys have not changed.",
          "Large muscles, a recent hard workout, and a big serving of cooked meat can push creatinine up as well. The National Kidney Foundation lists all of these, along with creatine supplements.",
        ],
      },
      {
        heading: "What to ask for",
        paragraphs: [
          "Cystatin C is another blood marker of kidney function, and it does not come from creatine. The National Kidney Foundation says an eGFR that uses both creatinine and cystatin C is more accurate than one based on either alone. Untreated thyroid disease and steroid medicines can throw off cystatin C, so mention those too.",
          "In a small placebo-controlled trial, 18 men took either about 10 g of creatine a day or a placebo for three months while doing aerobic training. Cystatin C did not get worse in the creatine group. A urine albumin test is also useful, because it looks for kidney damage directly.",
        ],
      },
      {
        heading: "Should you stop creatine before a blood test?",
        paragraphs: [
          "Ask the person who ordered it. There is no official waiting period. In a 1996 study, muscle creatine was back to its starting level 30 days after people stopped, and they passed extra creatinine in their urine during that time. Stopping the day before is therefore unlikely to give you a clean result.",
          "If you do pause, about a month is a sensible length based on that study. If a repeat test is still high after that, creatine is a poor explanation and the result needs a proper look. Do not delay an urgent test to clear creatine from your system.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is creatine bad for your kidneys?",
        answer:
          "Trials in healthy people have not shown harm at normal doses. Evidence in people who already have kidney disease is limited, so they should ask a clinician before using it.",
      },
      {
        question: "How long does creatine affect creatinine levels?",
        answer:
          "Expect up to about a month after you stop. In one study, muscle creatine took 30 days to return to its starting level, and extra creatinine was passed in urine during that period.",
      },
      {
        question: "Should I tell my doctor I take creatine?",
        answer:
          "Yes, before any kidney blood test. It can prevent a false alarm, and it lets them order a cystatin C test if the result looks odd.",
      },
      {
        question: "Can creatine hide a real kidney problem?",
        answer:
          "It can confuse the picture if a high result is blamed on the supplement without checking. That is why a cystatin C or urine albumin test is worth asking for.",
      },
    ],
    citations: [
      pubmed("42035842", "Creatine and kidney function — meta-analysis of randomised trials (2026)", "Creatinine up 0.13 mg/dL; no significant change in urea or eGFR"),
      pubmed("41199218", "Creatine and kidney function — systematic review (2025)", "Small rise in creatinine; no significant change in filtration rate"),
      pubmed("18188581", "Creatine and renal function — placebo-controlled trial (2008)", "About 10 g a day for 3 months; cystatin C did not worsen"),
      pubmed("8828669", "Muscle creatine loading in men (1996)", "Muscle creatine back to baseline 30 days after stopping"),
      pubmed("34554658", "New creatinine- and cystatin C-based equations to estimate GFR (2021)", "The 2021 eGFR equation used in the example"),
      {
        label: "National Kidney Foundation — Creatinine",
        url: "https://www.kidney.org/kidney-topics/creatinine",
        supports: "Creatine supplements, muscle, exercise, and cooked meat affect creatinine",
      },
      {
        label: "National Kidney Foundation — Cystatin C",
        url: "https://www.kidney.org/kidney-topics/cystatin-c",
        supports: "When cystatin C is useful and what can affect it",
      },
    ],
    relatedSupplements: ["creatine"],
    relatedGuides: ["creatine-gummies-vs-powder", "creatine-for-women", "does-creatine-cause-hair-loss"],
  },
  {
    slug: "supplements-with-adderall-or-vyvanse",
    title: "Supplements with Adderall or Vyvanse: what helps and what to avoid",
    metaTitle: "Supplements to take or avoid with Adderall or Vyvanse",
    description:
      "Avoid St John’s wort, tryptophan, and baking soda with Adderall or Vyvanse. Vitamin C can weaken a dose. No supplement is proven to boost them.",
    summary:
      "No supplement has been proven to make Adderall or Vyvanse work better or to prevent a crash. A few can cause trouble. The labels warn against St John’s wort and tryptophan because of serotonin syndrome, and against alkalinizing products such as sodium bicarbonate because they raise amphetamine levels. Vitamin C works the other way and can lower them. Magnesium and omega-3 are popular, but the evidence that they treat ADHD is weak.",
    verdict:
      "Do not take St John’s wort, 5-HTP, tryptophan, or sodium bicarbonate with these medicines unless your prescriber agrees. Keep large vitamin C doses away from your medication. Go easy on caffeine and skip yohimbine. If appetite loss means you are missing meals, fix the meals first. If the medicine wears off badly, talk to your prescriber about the dose or timing.",
    evidence: "limited",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "Quick chart",
        paragraphs: [
          "This covers amphetamine medicines: Adderall, Vyvanse, and their generics. Ritalin and Concerta contain methylphenidate, which is a different drug with a different label.",
        ],
        table: {
          headers: ["Supplement", "With Adderall or Vyvanse", "Why"],
          rows: [
            ["St John’s wort", "Avoid", "Named on the labels for serotonin syndrome"],
            ["Tryptophan, 5-HTP", "Avoid", "Tryptophan is named on the labels; 5-HTP also raises serotonin"],
            ["Sodium bicarbonate", "Avoid", "Raises amphetamine levels"],
            ["Yohimbine", "Avoid", "Another stimulant that can raise blood pressure and anxiety"],
            ["Antacids, including magnesium or calcium types", "Ask a pharmacist", "The labels warn about alkalinizing products"],
            ["Vitamin C, large doses", "Keep apart", "Can lower amphetamine levels"],
            ["Caffeine", "Limit", "Adds to a faster heart rate and poor sleep"],
            ["Omega-3", "No known conflict", "Little or no effect on ADHD symptoms"],
            ["Melatonin", "Ask first for children", "Helps some children with ADHD fall asleep sooner"],
          ],
        },
      },
      {
        heading: "Vitamin C and antacids change the dose you get",
        paragraphs: [
          "Amphetamine leaves the body faster when urine is acidic and slower when it is alkaline. The Vyvanse label uses [vitamin C](/supplements/vitamin-c) as its example of a product that lowers blood levels, and sodium bicarbonate as its example of one that raises them. The Adderall label says to avoid taking it with alkalinizing agents that act in the gut.",
          "We did not find a trial that measured what an ordinary vitamin C tablet or a glass of orange juice does to these medicines in people with ADHD. The effect may be small. Taking vitamin C in the evening is an easy way to avoid the question. Do not use either product to stretch or shorten a dose.",
        ],
      },
      {
        heading: "Serotonin: the combination to take seriously",
        paragraphs: [
          "Both labels list serotonin syndrome as a risk when amphetamines are combined with other drugs that raise serotonin, and both name St John’s wort and tryptophan. [5-HTP](/supplements/5-htp) is the next step after tryptophan in the body’s own serotonin production, so treat it the same way. The risk matters more if you also take an antidepressant.",
          "Agitation, sweating, a racing heart, fever, twitching, or stiff muscles after adding one of these is an emergency. Get medical help straight away.",
        ],
      },
      {
        heading: "Magnesium, omega-3, zinc, and iron",
        paragraphs: [
          "Omega-3 has been studied the most. A 2023 Cochrane review found high-certainty evidence that it did not improve children’s total ADHD symptoms as rated by parents. [Fish oil](/supplements/fish-oil) is not known to interfere with these medicines, but it is not a treatment for ADHD.",
          "For [magnesium](/guides/which-magnesium), zinc, and iron, a 2015 review of 11 trials in children found no convincing evidence of benefit. Correcting a real deficiency is different, and iron should follow a blood test. The popular claim that magnesium prevents tolerance to Adderall has not been tested in a proper human trial that we could find. If you take magnesium for sleep, glycinate in the evening is a sensible choice, because magnesium oxide is also an antacid.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I take magnesium with Adderall?",
        answer:
          "Many people do, but ask your pharmacist about the form and timing. Magnesium oxide and hydroxide are antacids, and the Adderall label warns against alkalinizing products. There is no good evidence that magnesium prevents tolerance.",
      },
      {
        question: "How long should I wait between vitamin C and Adderall?",
        answer:
          "The current labels do not give a number of hours. Taking vitamin C in the evening, well away from a morning dose, is a cautious approach. Your pharmacist can advise on your specific product.",
      },
      {
        question: "Can I take L-theanine with Adderall or Vyvanse?",
        answer:
          "No known serious interaction is listed on the labels, but we did not find a trial of the combination. It is not proven to smooth out side effects. Tell your prescriber if side effects are bad enough that you are looking for a fix.",
      },
      {
        question: "What supplements help with the Adderall crash?",
        answer:
          "None has been shown to work. Eating regularly, drinking enough, and sleeping matter more. A bad crash is worth raising with your prescriber, because the dose or the formulation can be changed.",
      },
    ],
    citations: [
      {
        label: "FDA — Adderall prescribing information",
        url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/011522s045lbl.pdf",
        supports: "Acidifying and alkalinizing agents; St John’s wort and tryptophan",
      },
      {
        label: "FDA — Vyvanse prescribing information (2026)",
        url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021977s052lbl.pdf",
        supports: "Ascorbic acid lowers and sodium bicarbonate raises amphetamine levels; serotonin syndrome",
      },
      pubmed("28910145", "Clinical pharmacokinetics of amphetamines used for ADHD (2017)", "Urinary pH is the main documented influence on amphetamine levels"),
      pubmed("37058600", "Cochrane — polyunsaturated fatty acids for ADHD (2023)", "No effect on parent-rated total symptoms, high certainty"),
      pubmed("26445630", "Magnesium, iron, and zinc for ADHD — systematic review (2015)", "No convincing evidence across 11 trials in children"),
      {
        label: "NCCIH — ADHD and complementary health approaches",
        url: "https://www.nccih.nih.gov/health/providers/digest/adhd-science",
        supports: "Omega-3, melatonin, St John’s wort, and zinc",
      },
    ],
    relatedSupplements: ["vitamin-c", "magnesium-glycinate", "fish-oil", "l-theanine", "caffeine"],
    relatedGuides: ["which-magnesium", "ashwagandha-with-antidepressants", "supplements-not-to-take-together"],
  },
  {
    slug: "ashwagandha-with-antidepressants",
    title: "Can you take ashwagandha with Lexapro or Zoloft?",
    metaTitle: "Can you take ashwagandha with Lexapro or Zoloft?",
    description:
      "One small six-week trial added ashwagandha to SSRIs without reported side effects. That is too little to call it safe. Ask your prescriber first.",
    summary:
      "Possibly, but only with your prescriber’s agreement. One small trial gave ashwagandha to people already taking an SSRI for anxiety. Their symptoms improved more than with placebo, and no side effects were reported in six weeks. With only 40 people, it could not detect uncommon problems. Doctors have separately reported side effects in patients who took ashwagandha with escitalopram (Lexapro), sertraline (Zoloft), or paroxetine. Never replace an antidepressant with ashwagandha or stop one suddenly.",
    verdict:
      "Do not add it on your own. If your medicine is not controlling your anxiety, the better conversation is about the dose or the drug, because those options are far better studied. If your prescriber agrees to a trial of ashwagandha, change nothing else at the same time, and stop it if you notice itching, dark urine, yellow skin, or a new racing heart.",
    evidence: "limited",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "The one trial that tested the combination",
        paragraphs: [
          "Researchers in Iran studied 40 people with generalized anxiety disorder who were all taking an SSRI. For six weeks, 22 of them added 1 g a day of ashwagandha root extract and 18 added a placebo. Anxiety scores fell by 14 points with ashwagandha and 8 points with placebo. The authors reported no adverse effects.",
          "That is encouraging and thin. A side effect that hits one person in 50 would easily be missed in a group of 22. Six weeks is also short, given that liver injury from [ashwagandha](/supplements/ashwagandha) has appeared up to 12 weeks after starting.",
        ],
      },
      {
        heading: "Side effects reported by doctors",
        paragraphs: [
          "A 2023 review of patient charts looked for problems in people who took herbal “adaptogens” with antidepressants. For ashwagandha, it described severe diarrhoea with sertraline, and nausea, vomiting, muscle pain, and restless legs with escitalopram. It also described muscle and eye pain with paroxetine.",
          "Chart reviews cannot prove what caused a symptom, and they cannot tell you how often it happens. Several of these are also known side effects of the antidepressants on their own. They are a reason to pay attention, and they do not show that the combination is always harmful.",
        ],
      },
      {
        heading: "Is serotonin syndrome a risk?",
        paragraphs: [
          "Some health sites warn about it because ashwagandha may affect serotonin. We did not find a confirmed case caused by ashwagandha with an SSRI. The evidence is much stronger for [St John’s wort](/supplements/st-johns-wort), which should not be combined with these medicines.",
          "Whether ashwagandha changes antidepressant levels is unsettled. One 2025 laboratory study found that extracts did not block the main drug-processing enzymes in the liver. Another found that an alcohol-based root extract changed the activity of one of them, CYP3A4. Neither was done in people.",
        ],
      },
      {
        heading: "Who should not combine them",
        paragraphs: [
          "Avoid ashwagandha if you are pregnant or breastfeeding, or if you have a thyroid disorder, an autoimmune condition, or liver disease. It may raise thyroid hormones, and too much thyroid hormone can feel a lot like anxiety. It can also cause drowsiness, which matters if you take a sleep medicine, a benzodiazepine, or a sedating antidepressant such as trazodone or mirtazapine.",
          "LiverTox, the NIH’s database on liver injury, rates ashwagandha a likely cause of liver injury. It is rare and usually clears after stopping, but severe cases have occurred, mostly in people who already had liver disease.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I take ashwagandha with Lexapro?",
        answer:
          "Only if your prescriber agrees. One small trial combined ashwagandha with SSRIs, the group that includes Lexapro, without reported side effects. A chart review described nausea, vomiting, and restless legs with the pair.",
      },
      {
        question: "Can I take ashwagandha with Zoloft?",
        answer:
          "Ask first. Zoloft (sertraline) is an SSRI, and the evidence for the combination is one six-week trial of 40 people taking SSRIs. A case of severe diarrhoea has been reported with sertraline and ashwagandha.",
      },
      {
        question: "Can I take ashwagandha with Wellbutrin?",
        answer:
          "We did not find a trial of that combination. Wellbutrin (bupropion) is not an SSRI, so the SSRI trial does not apply to it. Ask your prescriber.",
      },
      {
        question: "Can ashwagandha replace my antidepressant?",
        answer:
          "No. It has not been shown to work as well as one, and stopping an SSRI suddenly can cause withdrawal symptoms and a relapse. Any change should be planned with your prescriber.",
      },
    ],
    citations: [
      pubmed("32282308", "Fuladi — ashwagandha added to SSRIs for generalized anxiety disorder (2021)", "40 people, 6 weeks; larger fall in anxiety scores than placebo"),
      pubmed("37829299", "Adaptogens with antidepressants — chart review of adverse events (2023)", "Reports with sertraline, escitalopram, and paroxetine"),
      pubmed("40023576", "Ashwagandha and cytochrome P450 inhibition (2025)", "No reversible inhibition in a laboratory test"),
      pubmed("40551718", "Ashwagandha extracts in human liver cells (2025)", "An ethanol root extract modulated CYP3A4"),
      pubmed("31991029", "Ashwagandha-induced liver injury — case series (2020)", "Five cases; jaundice 2 to 12 weeks after starting"),
      pubmed("19859815", "St John’s wort drug interactions — review (2009)", "Serotonin syndrome with SSRIs"),
      {
        label: "LiverTox — Ashwagandha",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK548536/",
        supports: "Likelihood score B; timing, pattern, and outcomes",
      },
      {
        label: "NCCIH — Ashwagandha",
        url: "https://www.nccih.nih.gov/health/ashwagandha",
        supports: "Who should avoid it; sedative and thyroid interactions",
      },
      ods("Ashwagandha", "Ashwagandha", "Thyroid effects, drowsiness, and medication cautions"),
    ],
    relatedSupplements: ["ashwagandha", "st-johns-wort", "l-theanine"],
    relatedGuides: ["ashwagandha-vs-rhodiola", "supplements-with-adderall-or-vyvanse"],
  },
];

export const BY_GUIDE: Record<string, Guide> = Object.fromEntries(
  GUIDES.map((g) => [g.slug, g]),
);
