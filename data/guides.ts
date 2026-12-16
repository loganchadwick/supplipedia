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
          "A large share of adults eat less magnesium than the estimated requirement, and supplementation lowers blood pressure by a few mmHg in people with hypertension. That is a modest effect, not a reason for everyone to take a pill. People with kidney disease should not add magnesium without a clinician. Separate it from thyroid medication and from tetracycline or quinolone antibiotics.",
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
      pubmed("27401335", "Magnesium supplementation and blood pressure", "Small reduction in hypertensive adults"),
    ],
    relatedSupplements: ["magnesium-glycinate", "vitamin-d3", "calcium", "zinc"],
    relatedGuides: ["best-supplements-for-sleep", "vitamin-d-and-k2"],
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
      pubmed("34505892", "Omega-3 and atrial fibrillation — meta-analysis", "Dose-dependent increase in atrial fibrillation"),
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
      pubmed("31093808", "Creatine and kidney function in healthy adults", "Creatinine rises; filtration does not fall in the trials"),
    ],
    relatedSupplements: ["creatine"],
    relatedGuides: [],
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
          "[Rhodiola](/supplements/rhodiola) is sold for fatigue and stress. A systematic review called the physical and mental fatigue results promising and flagged high risk of bias and small samples. That is the whole story: plausible, not established.",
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
      pubmed("31728244", "Ashwagandha for stress and anxiety — systematic review", "Reductions on stress scales in short trials"),
      pubmed("31517876", "Liver injury associated with ashwagandha", "Published hepatotoxicity cases"),
      pubmed("22228617", "Rhodiola for physical and mental fatigue — systematic review", "Promising signals, high risk of bias"),
    ],
    relatedSupplements: ["ashwagandha", "rhodiola", "l-theanine", "st-johns-wort"],
    relatedGuides: ["best-supplements-for-sleep"],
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
];

export const BY_GUIDE: Record<string, Guide> = Object.fromEntries(
  GUIDES.map((g) => [g.slug, g]),
);
