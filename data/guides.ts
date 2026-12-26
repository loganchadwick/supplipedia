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
    relatedGuides: ["best-supplements-for-sleep", "vitamin-d-and-k2", "electrolytes-when-you-need-them", "magnesium-with-medications"],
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
    relatedGuides: ["how-much-melatonin", "which-magnesium", "ashwagandha-vs-rhodiola", "how-long-supplements-take-to-work"],
  },
  {
    slug: "best-supplements-for-joint-pain",
    title: "Best supplements for hip, knee, and other joint pain",
    metaTitle: "Supplements for hip and knee pain: what helps",
    description:
      "Glucosamine did not ease hip or knee arthritis pain in key trials, and a 2026 review found curcumin barely helped knees. See the results for each supplement.",
    summary:
      "No supplement has convincing evidence for hip pain. Glucosamine and avocado-soybean extract both failed to ease hip arthritis symptoms in long placebo-controlled trials. For knees, curcumin and boswellia have some positive trials, but a 2026 Cochrane review found that curcumin made little to no difference to pain.",
    verdict:
      "Do not spend money on glucosamine expecting the large NIH trial to be wrong. For knee pain, curcumin’s average benefit is too small for most people to notice, and it can interact with medicines. For hip pain, no supplement here is worth buying on the evidence. Collagen is optional and easy to overpay for. None of this replaces exercise, weight loss when relevant, or prescribed care.",
    evidence: "limited",
    reviewed: "2026-12-26",
    sections: [
      {
        heading: "Hip pain and knee pain: what each supplement did",
        paragraphs: [
          "Most joint supplement trials studied knees, so a product that claims to help hips is often borrowing knee results. All of these trials were in people with osteoarthritis. Hip pain from bursitis, a tendon problem or an injury has not been tested this way.",
        ],
        table: {
          headers: ["Supplement", "Knee arthritis", "Hip arthritis"],
          rows: [
            ["Glucosamine", "No better than placebo overall in the NIH trial of 1,583 people", "No better than placebo over two years in 222 people"],
            ["Chondroitin", "No better than placebo overall in the same NIH trial", "No hip trial covered here"],
            ["Curcumin (turmeric)", "Pain 0.7 points lower than placebo on a 10-point scale, which is too small to be meaningful", "No hip trials in the 2026 Cochrane review"],
            ["Boswellia", "No clear benefit across all 13 trials in a 2024 review, though it did better than placebo in the trials that compared the two", "No hip trial covered here"],
            ["Avocado-soybean extract (ASU)", "Small average pain reduction in trials supported by the manufacturer", "No difference in symptoms over three years in 399 people"],
          ],
        },
      },
      {
        heading: "Glucosamine and chondroitin",
        paragraphs: [
          "The NIH-funded GAIT trial assigned 1,583 people with knee osteoarthritis to [glucosamine](/supplements/glucosamine), chondroitin, both, celecoxib, or placebo. Glucosamine and chondroitin did not beat placebo overall. An exploratory look at the moderate-to-severe subgroup favoured the combination; that was not the primary result.",
          "Glucosamine did not help hips either. In a Dutch trial, 222 people with hip osteoarthritis took 1,500 mg of glucosamine sulfate or a placebo every day for two years. Pain, function, and joint space narrowing did not differ between the groups.",
          "Manufacturer-funded trials of glucosamine sulfate look better than independent ones. Glucosamine has also been linked to a higher INR in people on warfarin. [Chondroitin](/supplements/chondroitin) does not rescue the combination.",
        ],
      },
      {
        heading: "Curcumin and collagen",
        paragraphs: [
          "[Curcumin](/supplements/curcumin) from ordinary turmeric is barely absorbed. Some trials of enhanced formulations found osteoarthritis pain reductions similar to ibuprofen. A 2026 Cochrane review was less positive. Across four placebo-controlled trials in knee osteoarthritis, pain was only 0.7 points lower on a 10-point scale, and the review counted 1.5 points as meaningful. Piperine raises curcumin absorption and can raise the levels of other drugs. That is a real interaction, not a footnote.",
          "[Collagen peptides](/supplements/collagen-peptides) are digested into amino acids and small peptides. Meta-analyses report small skin changes that are concentrated in industry-funded and lower-quality trials; a 2025 analysis found no effect in the independent or high-quality subsets. Joint evidence is weaker than the skin claims. See [does collagen work](/guides/does-collagen-work).",
        ],
      },
      {
        heading: "Omega-3, and what this is not",
        paragraphs: [
          "The NIH fact sheet on omega-3s says some trials in rheumatoid arthritis found that supplements used with standard treatment may reduce the need for pain medication. It also says it is unclear whether they reduce joint pain, swelling or stiffness. Rheumatoid arthritis is not osteoarthritis. [Fish oil](/supplements/fish-oil)’s reliable effect is triglyceride lowering.",
          "Wondering about a product you saw advertised? We checked [Omega XL](/reviews/omega-xl), [Relief Factor](/reviews/relief-factor) and [Provitalize](/reviews/provitalize) against the published trials.",
          "A supplement is not a substitute for load management, strength work, or a diagnosis. Knee pain has several causes. Anyone on warfarin, with inflammatory arthritis, or heading for surgery should talk to a clinician before adding glucosamine, high-dose omega-3, or a curcumin product that contains piperine.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the best supplement for hip pain?",
        answer:
          "None has convincing evidence. In people with hip osteoarthritis, glucosamine did no better than placebo over two years, and avocado-soybean extract did not improve symptoms over three years. Most other joint supplements were tested mainly on knees.",
      },
      {
        question: "Does glucosamine work for knee pain?",
        answer:
          "The largest independent trial, GAIT, found it no better than placebo overall for knee osteoarthritis. A possible signal in more severe pain was exploratory. Industry-funded sulfate trials look more positive.",
      },
      {
        question: "Is turmeric good for joints?",
        answer:
          "Plain turmeric powder is barely absorbed, so it is a spice, not a joint treatment. Curcumin extracts have been tested for knee osteoarthritis, and a 2026 Cochrane review found little to no difference in pain compared with placebo. Piperine, used to boost absorption, also boosts the absorption of many drugs.",
      },
      {
        question: "Does collagen help joint pain?",
        answer:
          "The joint evidence is weaker than the advertising. Skin trials are small and mostly industry-funded, and a 2025 meta-analysis found no skin benefit in independent or high-quality studies. It is an incomplete protein.",
      },
      {
        question: "What supplement should I take for arthritis?",
        answer:
          "None has strong evidence as a treatment. Curcumin has been studied for knee arthritis, but a 2026 Cochrane review found its effect on pain was too small to be meaningful. Inflammatory arthritis needs medical care, not a shelf product.",
      },
    ],
    citations: [
      pubmed("16495392", "GAIT trial (NEJM 2006)", "Glucosamine and chondroitin no better than placebo overall"),
      pubmed("18283204", "Glucosamine sulfate for hip osteoarthritis (2008)", "No better than placebo over two years"),
      pubmed("43051256", "Cochrane — turmeric for osteoarthritis (2026)", "Little to no difference in knee pain compared with placebo"),
      pubmed("23345601", "Avocado-soybean extract for hip osteoarthritis — ERADIAS (2014)", "No difference in symptoms over three years"),
      pubmed("18042410", "Avocado-soybean extract — meta-analysis (2008)", "Small pain reduction; all four trials supported by the manufacturer"),
      pubmed("39314013", "Boswellia for knee osteoarthritis — meta-analysis (2024)", "No significant effect overall; better than placebo in a subgroup analysis"),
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
    relatedGuides: ["does-creatine-cause-hair-loss", "supplements-for-perimenopause"],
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
    relatedGuides: ["why-vitamins-make-you-nauseous"],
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
    relatedGuides: ["which-magnesium", "do-supplements-break-a-fast"],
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
    reviewed: "2026-12-24",
    sections: [
      {
        heading: "Chart: match the supplement to the problem",
        paragraphs: [
          "Most lists tell everyone to take the same eight products. Start with the problem you have, and skip the rows that do not apply to you.",
        ],
        table: {
          headers: ["What is happening", "What to consider", "What to know first"],
          rows: [
            ["You are eating much less protein", "Protein powder, to reach 80 to 120 g a day with food", "Kidney disease needs a personal target"],
            ["Constipation (11 to 17% on Zepbound, 5% on placebo)", "Psyllium, increased slowly with water", "Severe pain or vomiting needs medical help"],
            ["Your meals have become very small", "A standard multivitamin, and perhaps vitamin D", "Reasonable, but no trial shows better results"],
            ["You also take metformin, or eat no animal foods", "Ask for a B12 blood test", "Take B12 if it is low"],
            ["A blood test shows low iron", "Iron, in the dose your clinician suggests", "Can worsen nausea and constipation"],
            ["Hair shedding (about 5% on Zepbound, 1% on placebo)", "No supplement is proven", "The label links it to weight loss. Biotin can distort blood tests"],
            ["You cannot keep food or fluids down", "No supplement", "Call your prescriber"],
          ],
        },
      },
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
    relatedGuides: ["which-magnesium", "creatine-and-kidney-tests", "supplements-not-to-take-together", "metamucil-vs-benefiber-vs-miralax"],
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
    reviewed: "2026-12-24",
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
        heading: "A simple daily timetable",
        paragraphs: [
          "You need this only if you take iron, calcium, and zinc as separate pills. Leave out the rows you do not need.",
          "This timetable does not cover prescriptions. Levothyroxine, some antibiotics, and bone drugs need their own gaps, which are listed below.",
        ],
        table: {
          headers: ["When", "Take", "Keep away from it"],
          rows: [
            ["Breakfast", "Iron, with water or something containing vitamin C", "Calcium, zinc, coffee, and tea"],
            ["Lunch", "Calcium, up to 500 mg, with vitamin D", "Iron and zinc"],
            ["Dinner", "Zinc and magnesium", "Iron and calcium"],
            ["Any meal", "B12, folate, and fish oil", "Nothing in this list"],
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
    relatedGuides: ["vitamin-d-and-k2", "iron-forms-compared", "supplements-with-adderall-or-vyvanse", "magnesium-with-medications"],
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
    reviewed: "2026-12-24",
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
          "The eGFR on your report is usually calculated from creatinine, your age, and your sex. Here is an example using the standard 2021 equation. A 40-year-old man with a creatinine of 1.0 mg/dL has an eGFR of about 98. Add 0.13 and it reads about 84. His kidneys have not changed. The chart does the same sum for other ages.",
          "Large muscles, a recent hard workout, and a big serving of cooked meat can push creatinine up as well. The National Kidney Foundation lists all of these, along with creatine supplements.",
          "The chart uses the average rise. Yours could be smaller or larger. If your creatinine has gone up by much more than 0.13, do not assume that creatine explains it.",
        ],
        table: {
          headers: ["Example", "eGFR without creatine", "eGFR after a 0.13 rise"],
          rows: [
            ["Woman, 25, creatinine 0.8", "105", "87"],
            ["Woman, 40, creatinine 0.8", "95", "80"],
            ["Woman, 60, creatinine 0.8", "84", "70"],
            ["Man, 25, creatinine 1.0", "107", "93"],
            ["Man, 40, creatinine 1.0", "98", "84"],
            ["Man, 60, creatinine 1.0", "86", "74"],
          ],
        },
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
          "Ask the person who ordered it. There is no official waiting period. In a 1996 study, muscle creatine was back to its starting level 30 days after people stopped, and they passed extra creatinine in their urine during that time. Some health sites suggest stopping for two or three days. Based on that study, a few days is unlikely to give you a clean result.",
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
    relatedGuides: ["creatine-gummies-vs-powder", "creatine-for-women", "does-creatine-cause-hair-loss", "supplements-before-a-blood-test"],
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
    reviewed: "2026-12-24",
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
        heading: "Chart: what is known for each antidepressant",
        paragraphs: [
          "The one trial was too small to tell you about any single drug. “No report” means that we did not find one. It does not mean that the pair is safe.",
        ],
        table: {
          headers: ["Antidepressant", "Tested in a trial?", "Problems reported with ashwagandha"],
          rows: [
            ["Lexapro (escitalopram)", "Only as part of the SSRI group", "Nausea, vomiting, stomach and muscle pain, restless legs, severe cough"],
            ["Zoloft (sertraline)", "Only as part of the SSRI group", "Severe diarrhoea"],
            ["Paxil (paroxetine)", "Only as part of the SSRI group", "Muscle pain, eye pain, raised eye pressure"],
            ["Prozac (fluoxetine), Celexa (citalopram)", "Only as part of the SSRI group", "No report in the 2023 review"],
            ["Effexor (venlafaxine), Cymbalta (duloxetine)", "No trial found", "No report in the 2023 review"],
            ["Wellbutrin (bupropion)", "No trial found", "No report in the 2023 review"],
            ["Trazodone, mirtazapine", "No trial found", "No report in the 2023 review, but drowsiness could add up"],
          ],
        },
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
  {
    slug: "why-vitamins-make-you-nauseous",
    title: "Why do vitamins make you nauseous?",
    metaTitle: "Why do vitamins make you nauseous? Even with food",
    description:
      "Iron, zinc, and high-dose vitamin C are the usual causes, and an empty stomach makes it worse. Here is how to find the one that is upsetting you.",
    summary:
      "Vitamins usually make you nauseous because of iron, zinc, or a large dose of vitamin C, and an empty stomach makes it worse. Iron has the clearest evidence: ferrous sulfate more than doubled the odds of stomach side effects compared with placebo. Take the pill with a full meal first. If you still feel sick, switch to a multivitamin without iron, unless a blood test showed that you need iron.",
    verdict:
      "Take it with your largest meal for a week. If that does not work, check the label for iron and zinc, and change the product instead of forcing it down. A multivitamin is optional for most healthy adults, so you do not have to put up with feeling sick.",
    evidence: "moderate",
    reviewed: "2026-12-24",
    sections: [
      {
        heading: "Which ingredients cause it",
        paragraphs: [
          "Look at the label for these three first.",
        ],
        table: {
          headers: ["Ingredient", "What the evidence shows", "What to try"],
          rows: [
            ["Iron", "Ferrous sulfate raised the odds of stomach side effects about 2.3 times over placebo", "Take it with food, or use an iron-free multivitamin if you do not need iron"],
            ["Zinc", "Nausea, cramps, and vomiting were common in a trial of 150 mg a day", "Take it with a meal and stay under 40 mg a day in total"],
            ["Vitamin C", "High doses can cause nausea, cramps, and diarrhoea", "Take a smaller dose. The adult upper limit is 2,000 mg a day"],
          ],
        },
      },
      {
        heading: "Is your dose high enough to be the cause?",
        paragraphs: [
          "Compare your label with this chart. The adult limit for iron was set at 45 mg because of stomach side effects, and one ordinary iron tablet has more than that. If your iron pill makes you sick, you are not unusually sensitive.",
          "A basic multivitamin has too little vitamin C to be a likely cause. Look at the iron first.",
        ],
        table: {
          headers: ["Nutrient", "Basic multivitamin", "Common single pill", "Adult daily limit"],
          rows: [
            ["Iron", "18 mg, or none", "65 mg (a 325 mg ferrous sulfate tablet)", "45 mg"],
            ["Zinc", "About 11 mg", "Up to 50 mg", "40 mg"],
            ["Vitamin C", "About 90 mg", "500 to 1,000 mg", "2,000 mg"],
          ],
        },
      },
      {
        heading: "Why it can happen even with food",
        paragraphs: [
          "A slice of toast may not be enough. Try a proper meal, and try dinner if mornings are the problem. Cleveland Clinic also suggests splitting the dose, avoiding vitamins right before exercise, and trying a chewable, powder, or gummy.",
          "The dose can also be the problem. A review of 43 trials found that [iron](/supplements/iron) in the form of ferrous sulfate caused more stomach trouble than placebo, and it did not find that a lower dose clearly helped. A different form may be easier. Our guide to [iron forms](/guides/iron-forms-compared) compares them.",
          "[Zinc](/supplements/zinc) often appears in a multivitamin, an immune product, and cold lozenges at the same time. Add them together before you blame the multivitamin.",
        ],
      },
      {
        heading: "How to find the cause",
        paragraphs: [
          "Stop the optional supplements for a few days and see if the nausea goes away. Then add them back one at a time, a few days apart, always with a meal. If one product brings the nausea back, you have your answer.",
          "Do not stop iron, folic acid, or anything else that a doctor told you to take. Call and ask for a different form or schedule instead.",
        ],
      },
      {
        heading: "If you are pregnant",
        paragraphs: [
          "Iron in a prenatal vitamin can make morning sickness worse. In a study of 97 women with severe nausea, about two thirds felt better after they stopped their iron-containing prenatal and switched to folic acid or a different multivitamin. There was no comparison group, and nausea often eases by itself, so treat that as a clue. Ask your doctor or midwife before you switch, because you still need [folic acid](/supplements/folate).",
        ],
      },
      {
        heading: "When to call someone",
        paragraphs: [
          "Call a doctor if you keep vomiting, have severe stomach pain, or still feel sick after you stop the supplement. If a child swallows iron tablets or a multivitamin with iron, call poison control straight away, even if the child seems fine. In the US the number is 1-800-222-1222.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why does my multivitamin make me nauseous on an empty stomach?",
        answer:
          "Iron, zinc, and vitamin C can irritate an empty stomach. Take the multivitamin with a full meal, such as dinner. If that does not help, try a product without iron.",
      },
      {
        question: "Are gummy vitamins easier on the stomach?",
        answer:
          "They can be. Many gummies leave out iron, which is a common cause of nausea. Check the label, because that also means a gummy will not treat low iron.",
      },
      {
        question: "Will my body get used to it?",
        answer:
          "Nobody can promise that. Give the full-meal approach about a week. If you still feel sick, change the product or the form.",
      },
    ],
    citations: [
      pubmed("25700159", "Ferrous sulfate and stomach side effects — meta-analysis (2015)", "Odds ratio 2.32 versus placebo; no clear link with dose"),
      pubmed("3547053", "Zinc supplements and reported symptoms — crossover trial (1987)", "150 mg a day; nausea, cramps, and vomiting reported"),
      pubmed("19280488", "Stopping iron-containing prenatal vitamins and nausea (2009)", "63 of 97 women reported improvement; no control group"),
      ods("Iron", "Iron", "Stomach effects, 45 mg upper limit, and iron content of multivitamins and ferrous sulfate"),
      ods("Zinc", "Zinc", "Nausea and vomiting; 40 mg upper limit"),
      ods("VitaminC", "Vitamin C", "Stomach effects of high doses; 2,000 mg upper limit"),
      {
        label: "Cleveland Clinic — Nausea after taking vitamins",
        url: "https://health.clevelandclinic.org/get-nauseous-after-taking-vitamins-6-tips-to-make-them-easier-to-stomach",
        supports: "Empty stomach, irritating nutrients, and practical tips",
      },
    ],
    relatedSupplements: ["multivitamin", "iron", "zinc", "vitamin-c"],
    relatedGuides: ["iron-forms-compared", "supplements-not-to-take-together", "why-vitamins-turn-pee-yellow"],
  },
  {
    slug: "why-vitamins-turn-pee-yellow",
    title: "Why do vitamins turn your pee bright yellow?",
    metaTitle: "Why do vitamins turn your pee bright yellow?",
    description:
      "It is riboflavin, also called vitamin B2. Your body passes what it does not use into your urine. It is harmless. Here is when the colour does matter.",
    summary:
      "Riboflavin, also called vitamin B2, turns your urine bright or neon yellow. It is a yellow compound, your body stores very little of it, and what you absorb but do not use leaves in your urine. This is harmless. It does not mean you are dehydrated, and it does not prove that the vitamin is working. Brown, red, or cola-coloured urine is different and needs a doctor.",
    verdict:
      "You can ignore it. If the colour bothers you, choose a multivitamin with a normal amount of riboflavin, about 1.3 mg, instead of a high-dose B-complex.",
    evidence: "strong",
    reviewed: "2026-12-24",
    sections: [
      {
        heading: "Where the colour comes from",
        paragraphs: [
          "Adults need only about 1.1 to 1.3 mg of riboflavin a day. A standard multivitamin contains about that much, and a high-dose [B-complex](/supplements/b-complex) can contain many times more. In a study of healthy adults, the most the body could absorb from a single dose was about 27 mg. Anything above that mostly passes through.",
          "The effect is reliable enough that surgeons have used it. In a trial of 66 women having gynaecological surgery, 400 mg of riboflavin the night before made urine visibly yellower, which helped surgeons see that urine was flowing normally.",
        ],
      },
      {
        heading: "Chart: how much is in your pill?",
        paragraphs: [
          "Find riboflavin or vitamin B2 on the label. Your body can absorb only about 27 mg from one dose, so a 100 mg pill should not put much more into your urine than a 50 mg pill. We worked that out from the absorption study. Nobody has compared the colours side by side.",
        ],
        table: {
          headers: ["Product", "Riboflavin", "Most you can absorb", "What to expect"],
          rows: [
            ["Basic multivitamin", "About 1.3 mg", "Nearly all of it", "A little brighter, or no change"],
            ["B-complex 50", "50 mg", "About 27 mg", "Bright yellow"],
            ["B-complex 100", "100 mg", "About 27 mg", "Bright yellow, probably no brighter"],
            ["Migraine dose", "400 mg", "About 27 mg", "Bright yellow. Visible to surgeons in a trial"],
          ],
        },
      },
      {
        heading: "Are you wasting your money?",
        paragraphs: [
          "Partly, if you take a high-dose product. Bright urine tells you that you took in more riboflavin than you needed at that moment. It tells you nothing about the other vitamins in the pill. Fat-soluble vitamins such as [vitamin D](/supplements/vitamin-d3) are stored in the body and do not colour your urine this way.",
          "There is one common reason to take a large dose on purpose. Riboflavin at 400 mg a day is used to prevent migraines, and US neurology groups have rated it probably effective. Expect very yellow urine at that dose.",
        ],
      },
      {
        heading: "Does it hide dehydration?",
        paragraphs: [
          "Usually not. In a study of 30 well-hydrated people, a very large dose of B2, B12, or both did not shift their urine colour enough to make them look dehydrated on a standard chart. If your urine is bright yellow but you are drinking normally and going as often as usual, the vitamin is the likely reason. Dark amber urine in small amounts suggests that you need more fluid.",
        ],
      },
      {
        heading: "Colours that are not from vitamins",
        paragraphs: [
          "See a doctor soon for red, pink, brown, or cola-coloured urine, unless you have just eaten something like beetroot. Get help quickly if dark urine comes with yellow skin or eyes, because that can be a sign of liver trouble. Some supplements, including [ashwagandha](/supplements/ashwagandha) and [green tea extract](/supplements/green-tea-extract), have been linked to liver injury.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which vitamin makes your pee neon yellow?",
        answer:
          "Riboflavin, which is vitamin B2. It is in most multivitamins and every B-complex. Vitamin D, vitamin C, and B12 are not the usual cause.",
      },
      {
        question: "How long does the yellow colour last?",
        answer:
          "Usually less than a day after a dose. It will come back each time you take the vitamin, and that is fine.",
      },
      {
        question: "Is too much riboflavin dangerous?",
        answer:
          "No harm has been reported at 400 mg a day for at least three months, and no upper limit has been set. A high-dose B-complex can also contain vitamin B6, which can cause nerve damage at high doses, so check that number.",
      },
    ],
    citations: [
      pubmed("8604671", "Pharmacokinetics of riboflavin in healthy humans (1996)", "About 27 mg absorbed at most from one dose; excretion in urine"),
      pubmed("30633139", "Oral riboflavin during cystoscopy — randomised trial (2019)", "400 mg made urine visibly yellower than placebo"),
      pubmed("25977447", "Vitamin B supplements, urine colour, and hydration (2015)", "Large B2 and B12 doses did not confuse hydration assessment"),
      ods("Riboflavin", "Riboflavin", "Requirements, excretion, safety, and migraine evidence"),
      ods("VitaminB6", "Vitamin B6", "Nerve damage from high doses"),
    ],
    relatedSupplements: ["b-complex", "multivitamin", "vitamin-b6", "vitamin-b12"],
    relatedGuides: ["why-vitamins-make-you-nauseous", "electrolytes-when-you-need-them", "supplements-before-a-blood-test"],
  },
  {
    slug: "supplements-before-a-blood-test",
    title: "Which supplements should you stop before a blood test?",
    metaTitle: "Which supplements to stop before a blood test (chart)",
    description:
      "Biotin and iron are the main ones. Stop biotin at least 2 days before thyroid tests and iron 24 hours before an iron test. See the full chart.",
    summary:
      "Biotin and iron are the two supplements most likely to change a blood test. The American Thyroid Association says to stop biotin at least two days before thyroid tests. Mayo Clinic Laboratories says to stop iron 24 hours before a serum iron test. Creatine can raise creatinine a little without harming your kidneys. For a fasting test, have only plain water until the blood is drawn, and take your vitamins afterwards.",
    verdict:
      "Look for biotin on every label, especially hair, skin, and nail products. Tell the person ordering the test what you take and when you last took it. Do not stop a prescription medicine unless your doctor tells you to.",
    evidence: "moderate",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "Chart: what to stop and when",
        paragraphs: [
          "Your own lab’s instructions come first if they are different from this chart.",
        ],
        table: {
          headers: ["Supplement", "Test it can affect", "What to do"],
          rows: [
            ["Biotin", "Thyroid, some hormones, troponin, PSA, ferritin, vitamin D", "Stop at least 2 days before. Ask about a longer gap if you take a prescribed high dose"],
            ["Iron, or a multivitamin with iron", "Serum iron", "Stop 24 hours before"],
            ["Creatine", "Creatinine and estimated kidney function", "Tell your doctor that you take it. Ask if you should pause it"],
            ["Gummies, powders, and protein", "Fasting glucose and cholesterol", "Do not take them during the fast"],
            ["Vitamin D and B12", "Their own blood levels", "Usually keep taking them, and say that you do. The result will include the supplement"],
          ],
        },
      },
      {
        heading: "Why biotin is the big one",
        paragraphs: [
          "Many lab tests use [biotin](/supplements/biotin) as part of the chemistry. Extra biotin in your blood can push a result falsely high or falsely low, depending on the test. In a small study, six healthy adults took 10 mg a day for a week, and 9 of 23 biotin-based tests gave a distorted result. Other test designs were not affected.",
          "The amounts are easy to miss. You need about 30 micrograms a day, and hair and nail products often contain 5,000 to 10,000 micrograms. In one published case, a man taking 10,000 micrograms a day was treated for an overactive thyroid that he did not have. His results returned to normal five days after he stopped the biotin.",
          "Biotin can also make a troponin test falsely low, and troponin is used to diagnose a heart attack. If you are ever in an emergency room with chest pain, tell them that you take biotin. Never delay going because you took it.",
        ],
      },
      {
        heading: "Iron and creatine",
        paragraphs: [
          "Mayo Clinic Laboratories says that serum iron can rise three to five times above its true level about three hours after an oral dose of [iron](/supplements/iron). That could hide a deficiency.",
          "[Creatine](/supplements/creatine) breaks down into creatinine, which is the marker used to estimate kidney function. A slightly high result can come from the supplement. Our guide to [creatine and kidney tests](/guides/creatine-and-kidney-tests) explains what to ask for.",
        ],
      },
      {
        heading: "Can you take vitamins during a fasting blood test?",
        paragraphs: [
          "Wait until after the blood is drawn. MedlinePlus says that fasting means nothing but plain water, usually for 8 to 12 hours, and that you should ask about any medicines and supplements you take. Gummies contain sugar, and coffee and flavoured water do not count as water. Book a morning appointment and bring your vitamins with a snack for afterwards.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long before a blood test should I stop biotin?",
        answer:
          "At least two days, according to the American Thyroid Association’s advice for thyroid tests. If a doctor prescribed a very high dose, ask the doctor or the lab for a longer gap.",
      },
      {
        question: "I took a multivitamin before my blood test. Is it ruined?",
        answer:
          "Probably not. Most multivitamins contain a small amount of biotin. The main concern is a serum iron test if the multivitamin contains iron. Tell your doctor what you took and when.",
      },
      {
        question: "Does biotin affect thyroid levels or only the test?",
        answer:
          "Only the test. It can make the numbers look like an overactive thyroid when your thyroid is fine.",
      },
      {
        question: "Should I stop vitamin D before a vitamin D test?",
        answer:
          "Usually not. Your doctor normally wants to know your level with the supplement you take. Ask if you are not sure, and check that the product does not also contain biotin.",
      },
    ],
    citations: [
      pubmed("28973622", "Biotin and hormone and nonhormone tests in healthy adults (JAMA 2017)", "10 mg a day distorted 9 of 23 biotin-based tests in six people"),
      pubmed("37370185", "Biotin and a false overactive thyroid result — case report (2023)", "Results returned to normal five days after stopping"),
      pubmed("42035842", "Creatine and kidney function — meta-analysis of randomised trials (2026)", "Creatinine rises slightly without a significant change in eGFR"),
      {
        label: "American Thyroid Association — Biotin and thyroid testing",
        url: "https://www.thyroid.org/patient-thyroid-information/ct-for-patients/december-2018/vol-11-issue-12-p-3-4/",
        supports: "Stop biotin at least 2 days before; typical supplement doses",
      },
      {
        label: "FDA — Biotin interference with troponin tests",
        url: "https://www.fda.gov/medical-devices/in-vitro-diagnostics/biotin-interference-troponin-lab-tests-assays-subject-biotin-interference",
        supports: "Reports of falsely low troponin results",
      },
      {
        label: "Mayo Clinic Laboratories — Serum iron test",
        url: "https://www.mayocliniclabs.com/test-catalog/overview/2502",
        supports: "No iron for 24 hours before; 3 to 5 times higher result after a dose",
      },
      {
        label: "MedlinePlus — Fasting for a blood test",
        url: "https://medlineplus.gov/lab-tests/fasting-for-a-blood-test",
        supports: "Plain water only, usually 8 to 12 hours",
      },
    ],
    relatedSupplements: ["biotin", "iron", "creatine", "multivitamin"],
    relatedGuides: ["creatine-and-kidney-tests", "do-supplements-break-a-fast", "supplements-to-stop-before-surgery"],
  },
  {
    slug: "supplements-to-stop-before-surgery",
    title: "Which supplements should you stop before surgery?",
    metaTitle: "Supplements to stop before surgery (chart)",
    description:
      "Most herbal supplements should stop 2 weeks before surgery, including garlic, ginkgo, and St John’s wort. Fish oil is often fine. See the full chart.",
    summary:
      "Stop most herbal supplements two weeks before surgery, unless your surgical team tells you something different. Garlic, ginkgo, ginseng, ginger, saw palmetto, kava, and St John’s wort are on the usual list, because they may affect bleeding, anaesthesia, or other medicines. Fish oil is a surprise: trials have not found more bleeding, and an expert group says to continue it. Your surgeon’s instructions come first.",
    verdict:
      "Write down everything you take, including doses, and show it to your surgeon and anaesthetist as soon as surgery is booked. If you have no instructions yet, two weeks is the standard gap for herbal products. Never stop a prescription, especially a blood thinner, without being told to.",
    evidence: "moderate",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "Chart: stop or continue",
        paragraphs: [
          "Timing here comes from the Society for Perioperative Assessment and Quality Improvement, as summarised by OpenAnesthesia, except for vitamin E. The two-week gap is cautious expert advice. Few studies have measured the exact time needed.",
        ],
        table: {
          headers: ["Supplement", "Usual advice", "Reason"],
          rows: [
            ["Garlic supplements", "Stop 2 weeks before", "Affects platelets; linked to surgical bleeding"],
            ["Ginkgo", "Stop 2 weeks before", "Possible bleeding"],
            ["Ginseng", "Stop 2 weeks before", "Possible bleeding; can lower blood sugar"],
            ["Ginger supplements", "Stop 2 weeks before", "Possible bleeding"],
            ["Saw palmetto", "Stop 2 weeks before", "Possible bleeding"],
            ["St John’s wort", "Stop 2 weeks before", "Changes how the body handles many medicines"],
            ["Kava", "Stop 2 weeks before", "Can deepen sedation; liver injury"],
            ["Echinacea", "Stop 1 to 2 weeks before", "Allergic reactions; can work against immune-suppressing drugs"],
            ["Vitamin E", "Ask, and expect to stop", "Anaesthetists list it as a bleeding and blood pressure risk"],
            ["Fish oil", "Often continued", "Trials found no extra bleeding"],
            ["Valerian", "Ask. Do not stop suddenly after long use", "Adds to sedation, but stopping suddenly can cause withdrawal"],
          ],
        },
      },
      {
        heading: "Why fish oil is different",
        paragraphs: [
          "Many hospital leaflets still tell you to stop [fish oil](/supplements/fish-oil). In the lab it makes platelets less sticky. In real operations that has not turned into more bleeding. A review of 52 publications found no increase in bleeding or transfusions, and a large heart surgery trial that gave patients fish oil just before the operation found the same.",
          "If your leaflet says to stop it, stop it. A short break will not hurt you, and this is not worth an argument on the day.",
        ],
      },
      {
        heading: "Which risks are best supported",
        paragraphs: [
          "The evidence is uneven. A 2022 review found that [garlic](/supplements/garlic-extract) supplements had a strong link to surgical bleeding. It found conflicting evidence for ginger and St John’s wort, and no link for ginseng or [saw palmetto](/supplements/saw-palmetto). The same authors still advised stopping nonessential supplements two weeks before, because there is little to lose.",
          "[St John’s wort](/supplements/st-johns-wort) is a clear problem for a different reason. It speeds up the breakdown of many drugs used around surgery. If you take it for depression, speak to your doctor before you stop.",
        ],
      },
      {
        heading: "Vitamins, minerals, and protein",
        paragraphs: [
          "Your team may want you to keep some of these. Iron is sometimes prescribed before surgery to treat anaemia, so do not drop it on your own. Ask about a multivitamin, vitamin D, and magnesium. On the day itself, follow the fasting instructions exactly, and do not swallow gummies, powders, or oils in the fasting window.",
        ],
      },
      {
        heading: "If your surgery is sooner than two weeks",
        paragraphs: [
          "Stop the herbal products now and call the surgical team today. Tell them what you took and the date of your last dose. They can decide if it matters for your operation. Hiding it is the riskier choice.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need to stop vitamins before dental surgery?",
        answer:
          "Ask your dentist or oral surgeon. The same products matter, especially garlic, ginkgo, vitamin E, and anything combined with a blood thinner. An ordinary multivitamin is less of a concern.",
      },
      {
        question: "Can I take magnesium before surgery?",
        answer:
          "Ask your anaesthetist. Magnesium can add to the effect of some medicines used during anaesthesia, so they need to know the dose, even if they tell you to continue.",
      },
      {
        question: "When can I start my supplements again?",
        answer:
          "Ask at discharge. It depends on your bleeding risk, any new blood thinner or pain medicine, and whether you are eating normally.",
      },
    ],
    citations: [
      pubmed("33741131", "SPAQI consensus — dietary supplements before surgery (2021)", "Recommendations for 83 supplements"),
      pubmed("11448284", "Herbal medicines and perioperative care (JAMA 2001)", "Bleeding, sedation, low blood sugar, and drug metabolism"),
      pubmed("28552094", "Fish oil and bleeding risk — systematic review (2017)", "No increase in bleeding or transfusion in surgical patients"),
      pubmed("23128104", "OPERA trial — fish oil around heart surgery (JAMA 2012)", "No evidence of increased bleeding"),
      pubmed("36304597", "Dietary supplements and bleeding — review (2022)", "Strong link for garlic; conflicting or no link for others"),
      {
        label: "OpenAnesthesia — Herbal supplements and anesthesia",
        url: "https://www.openanesthesia.org/keywords/herbal-supplements-and-anesthesia/",
        supports: "Stop and continue times for individual supplements",
      },
      {
        label: "American Society of Anesthesiologists — Supplements and anesthesia",
        url: "https://madeforthismoment.asahq.org/wp-content/uploads/2020/10/ASA_Supplements-Anesthesia_Updated-1.pdf",
        supports: "Vitamin E and herbal risks; tell your anesthesiologist",
      },
    ],
    relatedSupplements: ["garlic-extract", "ginkgo", "st-johns-wort", "fish-oil", "vitamin-e", "kava"],
    relatedGuides: ["supplements-before-a-blood-test", "magnesium-with-medications", "supplements-not-to-take-together"],
  },
  {
    slug: "how-long-supplements-take-to-work",
    title: "How long do supplements take to work?",
    metaTitle: "How long do supplements take to work? (chart)",
    description:
      "Creatine takes 1 to 4 weeks, vitamin D takes 6 to 8, and ashwagandha was tested over 8. See the chart, and when to stop if nothing has changed.",
    summary:
      "Most supplements that work take between one week and three months. Creatine fills your muscles in about a week with a loading dose, or about four weeks at 3 g a day. Vitamin D blood levels settle after about six to eight weeks. Ashwagandha trials usually measured results at eight weeks. Magnesium for migraine took nine to twelve weeks. If you have seen nothing by the time the trials ended, stop taking it.",
    verdict:
      "Write down the date you start, what you want to change, and the date you will judge it. Change one thing at a time. If the date passes and you cannot tell, save your money.",
    evidence: "moderate",
    reviewed: "2026-12-24",
    sections: [
      {
        heading: "Chart: how long each one takes",
        paragraphs: [
          "These times come from trials. They show when a change was measured, which may be later than when it started. The last column matters most, because several of these work without you feeling anything.",
        ],
        table: {
          headers: ["Supplement and goal", "When to expect it", "When to judge it", "How to tell"],
          rows: [
            ["Melatonin for falling asleep", "The same night", "1 to 2 weeks", "Time how long you take to fall asleep. The average gain is about 7 minutes"],
            ["Psyllium for constipation", "12 to 72 hours", "4 weeks", "You will notice"],
            ["Creatine with loading (20 g a day)", "About 6 days to fill muscles", "8 weeks of training", "Compare your lifts"],
            ["Creatine at 3 g a day", "About 4 weeks to fill muscles", "8 to 12 weeks of training", "Compare your lifts"],
            ["Iron for anaemia", "Haemoglobin began to rise by about 10 days", "On your doctor’s schedule", "Blood test"],
            ["Iron for fatigue with low ferritin", "Tested at 12 weeks", "12 weeks", "Score your tiredness each week"],
            ["Vitamin D blood level", "6 to 8 weeks to settle", "About 3 months", "Blood test. You may feel nothing"],
            ["Ashwagandha for stress or sleep", "Tested at about 8 weeks", "8 weeks", "Score your stress each week"],
            ["Magnesium for migraine", "Weeks 9 to 12", "12 weeks", "Count your migraine days"],
            ["Collagen for skin", "At least 12 weeks for elasticity", "12 weeks", "Hard to see. Trials used instruments, and wrinkles did not reliably improve"],
            ["Fish oil for triglycerides", "Tested at 14 weeks", "About 3 months", "Blood test. You will not feel it"],
          ],
        },
      },
      {
        heading: "Magnesium",
        paragraphs: [
          "It depends on the reason. Citrate and oxide can loosen your bowels the same day. For migraine, a trial of 600 mg a day found fewer attacks in weeks 9 to 12, and that dose is above the usual limit of 350 mg from supplements, so it needs a doctor’s advice. For sleep, the evidence is weak. A review of three small trials in older adults found that people fell asleep about 17 minutes faster, and it rated the evidence as low or very low quality.",
          "If [magnesium](/supplements/magnesium-glycinate) has not helped your sleep after a month, it probably will not. No good trial shows an effect on the first night.",
        ],
      },
      {
        heading: "Vitamin D",
        paragraphs: [
          "In a 16-week trial, blood levels rose and then levelled off at about six weeks, at every dose from 400 to 2,000 IU a day. A higher-dose trial saw the same thing at about eight weeks. Testing sooner than that can make you think the dose is too low. A higher blood level is not the same as feeling better, and most people who were not deficient will not notice anything.",
        ],
      },
      {
        heading: "Creatine and ashwagandha",
        paragraphs: [
          "A loading dose of [creatine](/supplements/creatine) only makes it faster. After a month, 3 g a day raised muscle creatine by the same 20 percent. You still have to train for it to help.",
          "Some people say that [ashwagandha](/supplements/ashwagandha) works on the first day. Trials did not test that. Most measured stress after 60 days, and sleep results were better in trials that ran for eight weeks or more. It has also been linked to liver injury, usually within 2 to 12 weeks of starting, so stop and see a doctor if you notice yellow skin, dark urine, or strong itching.",
        ],
      },
      {
        heading: "When it works on day one",
        paragraphs: [
          "Be suspicious. Caffeine works within an hour, and melatonin works the same night. A “natural” sexual, weight loss, or mood product that hits immediately may contain a hidden drug. The FDA regularly finds them.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does magnesium glycinate take to work for sleep?",
        answer:
          "Nobody has shown a reliable timeline. Give it two to four weeks at up to 350 mg of magnesium a day. If your sleep is the same, stop.",
      },
      {
        question: "How long does vitamin D take to work?",
        answer:
          "Blood levels settle after about six to eight weeks of daily use. Whether you feel different depends on whether you were deficient in the first place.",
      },
      {
        question: "How long does creatine take to work without loading?",
        answer:
          "About four weeks at 3 g a day to fill your muscles. Strength changes come from the training you do after that.",
      },
      {
        question: "How long does ashwagandha take to work for anxiety?",
        answer:
          "Most trials measured results at about eight weeks. If you have no benefit by then, there is no good reason to continue.",
      },
    ],
    citations: [
      pubmed("8828669", "Muscle creatine loading in men (1996)", "20 g a day for 6 days or 3 g a day for 28 days: about 20% more muscle creatine"),
      pubmed("25694350", "Vitamin D3 dose-response trial (2016)", "Blood levels levelled off at about 6 weeks"),
      pubmed("26151178", "Three vitamin D schedules in deficiency (2015)", "Blood levels levelled off after 8 weeks"),
      pubmed("41277915", "Early response to oral iron in anaemia (2025)", "Haemoglobin up 0.5 g/dL by about day 10; no placebo group"),
      pubmed("22777991", "Iron for fatigue in women with low ferritin (CMAJ 2012)", "Less fatigue than placebo at 12 weeks"),
      pubmed("8792038", "Magnesium for migraine prevention (1996)", "Fewer attacks in weeks 9 to 12"),
      pubmed("33865376", "Magnesium for insomnia in older adults — meta-analysis (2021)", "About 17 minutes faster to sleep; low-quality evidence"),
      pubmed("34559859", "Ashwagandha and sleep — meta-analysis (2021)", "Larger effects at 8 weeks or more"),
      pubmed("23439798", "Ashwagandha for stress — 60-day trial (2012)", "Lower stress scores than placebo at day 60"),
      pubmed("31991029", "Ashwagandha-induced liver injury — case series (2020)", "Started 2 to 12 weeks after first use"),
      pubmed("23691095", "Melatonin for sleep disorders — meta-analysis (2013)", "Fell asleep about 7 minutes faster than with placebo"),
      pubmed("43047141", "Collagen peptides and skin — meta-analysis (2026)", "Elasticity needed at least 12 weeks; wrinkle results were not reliable"),
      pubmed("25123060", "Algal oil and fish oil for high triglycerides — trial (2014)", "Triglycerides about 23% lower with 2 g a day of EPA and DHA after 14 weeks"),
      {
        label: "Drugs.com — Metamucil and MiraLAX compared",
        url: "https://drugs.com/medical-answers/metamucil-miralax-compare-3562488",
        supports: "Psyllium works within 12 to 72 hours",
      },
    ],
    relatedSupplements: ["creatine", "vitamin-d3", "magnesium-glycinate", "ashwagandha", "iron"],
    relatedGuides: ["how-much-melatonin", "best-supplements-for-sleep", "which-magnesium"],
  },
  {
    slug: "nmn-vs-nad-vs-nr",
    title: "NMN vs NAD vs NR: which is better?",
    metaTitle: "NMN vs NAD vs NR: which one is better?",
    description:
      "NMN and NR raised blood NAD by about the same amount in a head-to-head trial. Neither has been shown to slow ageing. NAD pills have the least evidence.",
    summary:
      "NMN and NR are about equal, and NAD itself has the least evidence. NMN and NR are forms of vitamin B3 that your body turns into NAD. In a 2026 trial of 65 healthy adults, both raised blood NAD by a similar amount after 14 days. Raising NAD has not reliably made people healthier, stronger, or younger. If you still want to try one, buy whichever costs less and has independent testing.",
    verdict:
      "Save your money for now. The blood number goes up, and the benefits you are paying for have not shown up reliably in people. Exercise, sleep, and blood pressure control have much better evidence for healthy ageing.",
    evidence: "limited",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "What is the difference?",
        paragraphs: [
          "NAD is a molecule that every cell uses to turn food into energy. Supplement companies sell the finished molecule and two of the ingredients your body can make it from.",
        ],
        table: {
          headers: ["", "NMN", "NR", "NAD"],
          rows: [
            ["What it is", "Building block for NAD", "Building block for NAD", "The finished molecule"],
            ["Raises blood NAD?", "Yes, in several trials", "Yes, in several trials", "Little good evidence for pills"],
            ["Proven to slow ageing?", "No", "No", "No"],
            ["Usual form", "Capsule or powder", "Capsule", "Capsule, injection, or drip"],
            ["Safety data", "Up to 24 weeks in trials", "Weeks to months in trials", "Very little for any form"],
          ],
        },
      },
      {
        heading: "The head-to-head trial",
        paragraphs: [
          "Until recently nobody had compared them directly in people. The 2026 study gave 65 healthy adults NR, NMN, plain nicotinamide, or placebo for 14 days. NR and NMN raised NAD in the blood to a similar level, and nicotinamide did not. The researchers think gut bacteria convert both into nicotinic acid first. That is ordinary [niacin](/supplements/niacin), a cheap vitamin.",
          "Do not switch to high-dose niacin because of that. It causes flushing, and large doses can harm the liver and raise blood sugar.",
        ],
      },
      {
        heading: "Does a higher NAD level do anything?",
        paragraphs: [
          "A 2026 meta-analysis of 15 NMN trials found no significant effect on body weight, fasting glucose, HbA1c, cholesterol, or systolic blood pressure. A 2025 analysis of older adults found no benefit from NMN for muscle mass, grip strength, or walking speed.",
          "There are some positive results. In one 60-day trial, people on NMN walked further in six minutes than those on placebo. Single results like that are why researchers want larger trials. They are not enough to justify a monthly subscription.",
        ],
      },
      {
        heading: "What about NAD drips and injections?",
        paragraphs: [
          "A 2026 systematic review looked for trials that tested NAD injections or drips for ageing or wellness and measured real outcomes. It found none. These are also the most expensive option, and any injection carries a risk of infection. Skip them.",
        ],
      },
      {
        heading: "Is NMN legal in the US?",
        paragraphs: [
          "Yes. The FDA said in 2022 that NMN could not be sold as a supplement, and it reversed that position in September 2025. That is a legal decision about how NMN can be sold. The FDA did not say that it works. If you have cancer or a history of it, ask your oncologist first, because cancer cells use NAD too and nobody has long-term safety data.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is NMN better than NAD?",
        answer:
          "NMN has more evidence, because trials show that swallowing it raises NAD in the blood. There is little good evidence for NAD pills. Neither has been shown to slow ageing.",
      },
      {
        question: "Can you take NMN and NR together?",
        answer:
          "There is no good reason to. They do the same job, and no trial shows that combining them adds a benefit.",
      },
      {
        question: "How much NMN did the trials use?",
        answer:
          "Between 250 and 2,000 mg a day, for up to 24 weeks. In one trial blood NAD was highest at 600 and 900 mg. That is the study range and not a recommendation.",
      },
    ],
    citations: [
      pubmed("41540253", "NR, NMN, and nicotinamide compared in humans (Nature Metabolism 2026)", "Similar NAD increase with NR and NMN after 14 days in 65 adults"),
      pubmed("42514320", "NMN safety and metabolism — meta-analysis (2026)", "15 trials; well tolerated; no significant broad metabolic benefit"),
      pubmed("40275690", "NMN, NR, and muscle in older adults — meta-analysis (2025)", "Does not support use for muscle mass or function"),
      pubmed("36482258", "NMN dose trial in middle-aged adults (2023)", "NAD increase and longer walking distance over 60 days"),
      pubmed("29599478", "NR in middle-aged and older adults (2018)", "Well tolerated and raised NAD over 6 weeks"),
      pubmed("41655607", "NAD supplements for ageing and wellness — systematic review (2026)", "Mixed or null outcomes; no outcome trials of NAD injections or drips"),
      ods("Niacin", "Niacin", "Forms of vitamin B3; flushing and high-dose risks"),
      {
        label: "National Law Review — FDA on NMN (2025)",
        url: "https://natlawreview.com/article/fda-determines-nmn-lawful-dietary-supplements",
        supports: "FDA reversal of its 2022 position",
      },
    ],
    relatedSupplements: ["niacin", "resveratrol", "coq10", "creatine"],
    relatedGuides: ["how-long-supplements-take-to-work", "does-collagen-work", "creatine-for-women"],
  },
  {
    slug: "metamucil-vs-benefiber-vs-miralax",
    title: "Metamucil vs Benefiber vs MiraLAX: which should you take?",
    metaTitle: "Metamucil vs Benefiber vs MiraLAX: which to take",
    description:
      "MiraLAX has the best evidence for constipation. Metamucil also lowers cholesterol. Benefiber mixes easily but does the least. Compare them here.",
    summary:
      "For constipation, MiraLAX has the strongest evidence and Metamucil comes next. For daily fibre or cholesterol, choose Metamucil, which is psyllium. Benefiber is wheat dextrin. It dissolves well and is easy to drink, but it does not form a gel, and reviews have not found that it relieves constipation or lowers cholesterol the way psyllium does. MiraLAX is a laxative and contains no fibre.",
    verdict:
      "Start with psyllium if you want one product for regularity and cholesterol. Use MiraLAX for a short spell of constipation. Pick Benefiber only if you want a little extra fibre and cannot stand the texture of psyllium. Store brands with the same active ingredient are fine.",
    evidence: "moderate",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "Side by side",
        paragraphs: [
          "The three products sit next to each other in the shop, but they are three different things.",
        ],
        table: {
          headers: ["", "Metamucil", "Benefiber", "MiraLAX"],
          rows: [
            ["Active ingredient", "Psyllium husk", "Wheat dextrin", "Polyethylene glycol 3350"],
            ["Type", "Gel-forming fibre", "Dissolving fibre, no gel", "Osmotic laxative, no fibre"],
            ["Constipation", "Helps", "Little evidence", "Best evidence"],
            ["Lowers LDL cholesterol", "Yes", "Not shown", "No"],
            ["Time to work", "12 to 72 hours", "Not a reliable laxative", "1 to 3 days"],
            ["Daily long-term use", "Yes", "Yes", "Label says 7 days, then ask a doctor"],
            ["Main complaints", "Gas, bloating, thick texture", "Gas, bloating", "Loose stools, bloating"],
          ],
        },
      },
      {
        heading: "For constipation",
        paragraphs: [
          "The 2023 guideline from two US gastroenterology groups strongly recommends polyethylene glycol, the ingredient in MiraLAX, for chronic constipation. It gives fibre a weaker recommendation. A meta-analysis of fibre trials found that [psyllium](/supplements/psyllium) helped, and that more than 10 g a day for at least four weeks worked best.",
          "Food works too. In a small trial of 79 people, two green kiwifruit a day, prunes, and psyllium gave similar results, and kiwifruit had the fewest side effects.",
        ],
      },
      {
        heading: "For cholesterol and blood sugar",
        paragraphs: [
          "Psyllium turns into a thick gel, and that gel is what lowers cholesterol. Across 28 trials, about 10 g a day lowered LDL cholesterol by 0.33 mmol/L, which is about 13 mg/dL. Wheat dextrin does not form a gel and has not shown that effect.",
          "One warning about that comparison. Two of the reviews that rank psyllium above wheat dextrin were written with staff from Procter & Gamble, which makes Metamucil. The guideline and the cholesterol analysis above are separate evidence, but the case against Benefiber is less independent than it looks.",
        ],
      },
      {
        heading: "How to take them safely",
        paragraphs: [
          "Mix psyllium with a full glass of water and drink it straight away. It can swell and cause choking if you take it with too little water, so avoid it if you have trouble swallowing. Start with one small dose a day and increase over a week or two. It can also trap other medicines, so keep it about two hours apart from them, and ask your pharmacist about yours.",
          "Do not use MiraLAX if you have kidney disease, unless a doctor tells you to. If you are on Zepbound or Wegovy, read our [GLP-1 guide](/guides/supplements-on-glp-1) as well, because constipation is common on those medicines.",
        ],
      },
      {
        heading: "When to see a doctor",
        paragraphs: [
          "Go promptly if you have blood in your stool, unexplained weight loss, severe pain, vomiting, or a lasting change in your bowel habits. Do not treat those with a powder.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you take Metamucil and MiraLAX together?",
        answer:
          "Often yes, because they work in different ways, but ask a pharmacist first if you take other medicines. Drink plenty of water, and try one at a time so that you know which one helps.",
      },
      {
        question: "Is psyllium husk the same as Metamucil?",
        answer:
          "Psyllium husk is the active ingredient. Plain psyllium husk works the same way and usually costs less. Some Metamucil products add sugar or sweetener and flavour.",
      },
      {
        question: "Is Benefiber gluten free?",
        answer:
          "Wheat dextrin comes from wheat, so check the package for a gluten-free statement. If you have coeliac disease, psyllium labelled gluten free is a simpler choice.",
      },
      {
        question: "Can I take fibre every day?",
        answer:
          "Yes. Psyllium is suitable for daily use if you drink enough water. MiraLAX is different, and its label says to ask a doctor after seven days.",
      },
    ],
    citations: [
      pubmed("37211380", "AGA and ACG guideline — chronic constipation (2023)", "Strong recommendation for polyethylene glycol; conditional for fibre"),
      pubmed("33767108", "Over-the-counter constipation treatments — systematic review (2021)", "Good evidence for polyethylene glycol; moderate for psyllium"),
      pubmed("35816465", "Fibre supplements for chronic constipation — meta-analysis (2022)", "Psyllium, more than 10 g a day, at least 4 weeks"),
      pubmed("30239559", "Psyllium and LDL cholesterol — meta-analysis (2018)", "LDL down 0.33 mmol/L at about 10 g a day"),
      pubmed("27680987", "Fermented fibre supplements and constipation — review (2016)", "Wheat dextrin had no laxative effect; Metamucil maker’s staff involved"),
      pubmed("27863994", "Physics of functional fibres — review (2017)", "Gel-forming fibres lower cholesterol; Metamucil maker’s staff involved"),
      pubmed("34074830", "Kiwifruit, psyllium, or prunes for constipation — trial (2021)", "Similar benefit; fewest side effects with kiwifruit"),
      {
        label: "DailyMed — MiraLAX label",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1771d3bf-954d-49ea-b260-3d356e5dcfa5",
        supports: "1 to 3 days; no more than 7 days; kidney disease warning",
      },
      {
        label: "Drugs.com — Metamucil and MiraLAX compared",
        url: "https://drugs.com/medical-answers/metamucil-miralax-compare-3562488",
        supports: "12 to 72 hours; choking risk without enough water",
      },
    ],
    relatedSupplements: ["psyllium", "prebiotics", "probiotics", "magnesium-glycinate"],
    relatedGuides: ["supplements-on-glp-1", "which-magnesium", "how-long-supplements-take-to-work"],
  },
  {
    slug: "magnesium-with-medications",
    title: "Can you take magnesium with gabapentin, Eliquis, or blood pressure medicine?",
    metaTitle: "Magnesium with gabapentin, Eliquis, or BP medicine",
    description:
      "Take gabapentin at least 2 hours after magnesium. Eliquis has no known direct interaction. Most blood pressure pills are fine. See the full chart.",
    summary:
      "Magnesium can lower the amount of gabapentin you absorb, so take gabapentin at least two hours after magnesium. Eliquis (apixaban) has no known direct interaction with magnesium. Most blood pressure medicines are fine with a normal dose, because magnesium lowers blood pressure by only about 2 mmHg on average. The biggest risks are kidney disease and taking magnesium at the same time as certain antibiotics, bone drugs, or HIV medicines.",
    verdict:
      "Stay at or below 350 mg a day from supplements, take it at a different time from the medicines in the chart, and show your pharmacist your list. If you have kidney disease, do not take magnesium unless your doctor agrees.",
    evidence: "moderate",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "Chart: magnesium and common medicines",
        paragraphs: [
          "This covers the common ones. If your medicine is not here, that does not mean it is safe. Ask your pharmacist.",
        ],
        table: {
          headers: ["Medicine", "Problem", "What to do"],
          rows: [
            ["Gabapentin", "Less gabapentin absorbed", "Take gabapentin at least 2 hours after magnesium"],
            ["Eliquis (apixaban)", "No known direct interaction", "Usually fine. Tell your prescriber"],
            ["Amlodipine, lisinopril, losartan", "Small extra drop in blood pressure", "Usually fine. Watch for dizziness"],
            ["Spironolactone, amiloride", "You keep more magnesium", "Ask first"],
            ["Furosemide, hydrochlorothiazide", "You lose more magnesium", "Ask about a blood test"],
            ["Doxycycline, ciprofloxacin, levofloxacin", "Antibiotic is not absorbed properly", "Take the antibiotic 2 hours before, or 4 to 6 hours after"],
            ["Alendronate and similar bone drugs", "Bone drug is not absorbed properly", "Keep at least 2 hours apart"],
            ["Dolutegravir, bictegravir, and similar HIV drugs", "HIV drug may not work", "Do not combine without your pharmacist’s timing"],
            ["Omeprazole and similar, for over a year", "Can cause low magnesium", "Ask about a blood test"],
          ],
        },
      },
      {
        heading: "Gabapentin",
        paragraphs: [
          "In a study of 13 healthy adults, 1 g of magnesium oxide taken with gabapentin cut the total amount of gabapentin in the blood by 43 percent. The gabapentin label also says to wait at least two hours after an antacid that contains magnesium. The same gap is sensible for any [magnesium](/supplements/magnesium-glycinate) supplement, including glycinate, although the glycinate form has not been tested.",
          "This matters most if you take gabapentin for seizures. If your nerve pain or seizures get worse after you start magnesium, call your prescriber. Do not change your gabapentin dose yourself.",
        ],
      },
      {
        heading: "Eliquis and other blood thinners",
        paragraphs: [
          "The Eliquis label does not list magnesium as an interaction. It does say to avoid [St John’s wort](/supplements/st-johns-wort), which can lower the drug level and raise your risk of a clot. Turmeric, ginkgo, high-dose fish oil, and vitamin E may add to bleeding risk, so check a “magnesium complex” or sleep blend for extra ingredients.",
          "People with poor kidney function are often on a blood thinner and are also the people who should be most careful with magnesium. Ask before you start if that describes you.",
        ],
      },
      {
        heading: "Blood pressure medicine",
        paragraphs: [
          "Across trials in adults, magnesium lowered blood pressure by about 2 mmHg. That is small, and it does not replace your medicine. If you already have low readings or feel dizzy when you stand up, tell your doctor before you add it.",
          "Water pills need more care, because some make you lose magnesium and others make you keep it. Check which type you take.",
        ],
      },
      {
        heading: "Signs of too much magnesium",
        paragraphs: [
          "Diarrhoea, nausea, and cramps are the usual early signs. Very high levels can cause low blood pressure, muscle weakness, trouble breathing, and an irregular heartbeat. This is rare with healthy kidneys. Get emergency help if you have those serious symptoms.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I take magnesium glycinate with gabapentin at night?",
        answer:
          "You can take both in the evening if you separate them. Take the magnesium first, for example with dinner, and take gabapentin at least two hours later. Gabapentin can make you drowsy on its own.",
      },
      {
        question: "Does magnesium thin your blood?",
        answer:
          "It is not used as a blood thinner, and the Eliquis label does not warn about it. Still tell your prescriber, and report any unusual bruising or bleeding.",
      },
      {
        question: "Which magnesium is best with blood pressure medicine?",
        answer:
          "The form does not change the interaction much. Glycinate and citrate are both reasonable. Glycinate is less likely to cause diarrhoea.",
      },
    ],
    citations: [
      pubmed("22240839", "Magnesium oxide and gabapentin absorption (2012)", "43% lower total gabapentin exposure in 13 adults"),
      pubmed("27402922", "Magnesium and blood pressure — meta-analysis (Hypertension 2016)", "About 2 mmHg lower systolic and diastolic pressure"),
      ods("Magnesium", "Magnesium", "Antibiotics, bone drugs, diuretics, PPIs, kidney risk, 350 mg limit"),
      {
        label: "GoodRx — Magnesium and gabapentin",
        url: "https://www.goodrx.com/gabapentin/magnesium-and-gabapentin",
        supports: "Label advice to wait at least 2 hours after a magnesium antacid",
      },
      {
        label: "GoodRx — Magnesium interactions",
        url: "https://www.goodrx.com/well-being/supplements-herbs/magnesium-interactions",
        supports: "HIV integrase inhibitors and other medicines",
      },
      {
        label: "FDA — Eliquis prescribing information (2025)",
        url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/202155Orig1s039%2Cs040lbl.pdf",
        supports: "Avoid St John’s wort; magnesium is not listed as an interaction",
      },
      {
        label: "Patient.info — Apixaban and magnesium",
        url: "https://patient.info/medication-interactions/apixaban-and-magnesium-interaction",
        supports: "No known direct interaction; caution with severe kidney problems",
      },
    ],
    relatedSupplements: ["magnesium-glycinate", "st-johns-wort", "potassium", "fish-oil"],
    relatedGuides: ["which-magnesium", "supplements-not-to-take-together", "supplements-with-adderall-or-vyvanse"],
  },
  {
    slug: "do-supplements-break-a-fast",
    title: "Do vitamins and supplements break a fast?",
    metaTitle: "Do vitamins and supplements break a fast? (chart)",
    description:
      "Plain capsules and tablets have almost no calories. Gummies, protein, collagen, and oils do count. For a blood test, stick to plain water.",
    summary:
      "It depends on why you are fasting. For weight loss, plain vitamin tablets, capsules, electrolytes without sugar, and creatine powder have almost no calories and will not matter. Gummies, protein powder, collagen, BCAAs, and MCT oil contain energy, so they do count. For a fasting blood test, have only plain water and take your supplements afterwards. For a religious fast, swallowing any pill may count, so ask your own religious authority.",
    verdict:
      "Take most supplements with your first meal. You will absorb vitamin D better, you are less likely to feel sick, and you will not have to think about it. Keep prescription medicines on schedule unless your doctor changes them.",
    evidence: "limited",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "Chart: what breaks a fast",
        paragraphs: [
          "The middle column is about fasting for weight or health. The last column is about a lab test, where the rule is stricter.",
        ],
        table: {
          headers: ["Supplement", "Weight-loss fast", "Fasting blood test"],
          rows: [
            ["Multivitamin tablet or capsule", "Fine, but may upset your stomach", "Wait until after"],
            ["Gummy vitamins", "Breaks it (sugar)", "Wait until after"],
            ["Magnesium, zinc, or iron pill", "Fine, but may upset your stomach", "Wait until after"],
            ["Plain creatine powder", "Fine", "Wait until after"],
            ["Electrolytes without sugar", "Fine", "Wait until after"],
            ["Fish oil or vitamin D softgel", "A few calories. Better with food", "Wait until after"],
            ["MCT oil", "Breaks it (about 100 calories a spoon)", "Wait until after"],
            ["Protein or collagen powder", "Breaks it (protein)", "Wait until after"],
            ["BCAAs or EAAs", "Breaks it (amino acids)", "Wait until after"],
          ],
        },
      },
      {
        heading: "Fasting for weight loss",
        paragraphs: [
          "What matters here is how much you eat overall. A capsule with a trace of filler will not change that. A scoop of [collagen](/supplements/collagen-peptides) or a spoon of [MCT oil](/supplements/mct-oil) is food, even when the label says it is “fasting friendly”.",
          "Sweeteners seem to matter less than people think. In a small study of eight women, water sweetened with sucralose gave the same insulin and glucose response as plain water. A four-week trial of several sweeteners also found no change in blood sugar or insulin.",
        ],
      },
      {
        heading: "Fasting for autophagy",
        paragraphs: [
          "Nobody can give you an exact rule. Autophagy is the way cells recycle their parts. In a study that took muscle samples from people, signs of it dropped soon after a mixed meal. No one has tested whether a vitamin capsule does the same. Protein and amino acids are the ones to avoid if this is your goal, because they signal your body to build. Leucine, one of the [BCAAs](/supplements/bcaa), raised insulin a little even without sugar.",
        ],
      },
      {
        heading: "Fasting for a blood test or surgery",
        paragraphs: [
          "MedlinePlus says to have only plain water, usually for 8 to 12 hours. Coffee, gum, and flavoured water are out. [Biotin](/supplements/biotin) and iron can change some results even if you are not fasting, so read our guide to [supplements before a blood test](/guides/supplements-before-a-blood-test). Before surgery, follow the hospital’s instructions exactly.",
        ],
      },
      {
        heading: "Which supplements need food",
        paragraphs: [
          "[Vitamin D](/supplements/vitamin-d3) absorption was 32 percent higher when people took it with a meal containing fat than with a fat-free meal. Vitamins A, E, and K are also fat-soluble. Iron, zinc, and multivitamins are more likely to make you feel sick on an empty stomach. If you take medicine for diabetes, talk to your doctor before you fast at all, because your blood sugar can drop too low.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does creatine break a fast?",
        answer:
          "Plain creatine powder has almost no usable calories, so it does not matter for weight loss. Flavoured creatine and gummies can contain sugar.",
      },
      {
        question: "Does collagen break a fast?",
        answer:
          "Yes. Collagen is protein. A typical 10 g scoop has about 40 calories.",
      },
      {
        question: "Do electrolytes break a fast?",
        answer:
          "Not if they have no sugar. Many popular packets contain 10 g or more of sugar, so read the label.",
      },
      {
        question: "Can I take vitamins before fasting blood work?",
        answer:
          "Wait until after the blood is drawn, unless your doctor says otherwise. Keep taking prescribed medicines as instructed.",
      },
    ],
    citations: [
      pubmed("25441954", "Dietary fat and vitamin D3 absorption — trial (2015)", "32% higher peak level with a fat-containing meal"),
      pubmed("22153513", "Sucralose compared with water in women (2011)", "Similar insulin and glucose response in eight women"),
      pubmed("36470113", "Four sweeteners and blood sugar — randomised trial (2023)", "No effect on glucose or insulin over 4 weeks"),
      pubmed("19013300", "Leucine, insulin, and glucose (2008)", "Modest insulin rise from leucine alone"),
      pubmed("35793481", "Autophagy markers in human muscle after a meal (2022)", "Markers fell soon after a mixed meal"),
      {
        label: "MedlinePlus — Fasting for a blood test",
        url: "https://medlineplus.gov/lab-tests/fasting-for-a-blood-test",
        supports: "Plain water only, usually 8 to 12 hours",
      },
    ],
    relatedSupplements: ["multivitamin", "creatine", "collagen-peptides", "bcaa", "mct-oil"],
    relatedGuides: ["supplements-before-a-blood-test", "electrolytes-when-you-need-them", "why-vitamins-make-you-nauseous"],
  },
  {
    slug: "supplements-for-perimenopause",
    title: "Which supplements help with perimenopause?",
    metaTitle: "Supplements for perimenopause: what actually helps",
    description:
      "No supplement is proven for hot flashes, and magnesium and omega-3 failed in trials. Iron and creatine can help some women. See the evidence by symptom.",
    summary:
      "No supplement treats perimenopause well, and The Menopause Society does not recommend any for hot flashes. Magnesium and omega-3 did no better than placebo for hot flashes. Soy and black cohosh have mixed results. Two supplements can be useful for specific reasons: iron, if heavy periods have lowered your ferritin, and creatine, if you lift weights. If symptoms are affecting your life, hormone therapy is the most effective treatment for hot flashes, so ask about it.",
    verdict:
      "Ask for a ferritin test if you have heavy periods or feel exhausted. Consider creatine if you strength train. Skip the expensive “menopause blend”, and spend the effort on a proper conversation with a doctor about treatments that work.",
    evidence: "limited",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "Chart: the evidence by symptom",
        paragraphs: [
          "Few trials study perimenopause on its own. Many of these results come from women who had already reached menopause.",
        ],
        table: {
          headers: ["Symptom", "Supplement", "What trials found"],
          rows: [
            ["Hot flashes", "Magnesium", "No better than placebo (289 women)"],
            ["Hot flashes", "Omega-3", "No better than placebo (355 women)"],
            ["Hot flashes", "Soy isoflavones", "Mixed. At best, less than one fewer a day"],
            ["Hot flashes", "Black cohosh", "Mixed. Rare liver injury reports"],
            ["Fatigue with low ferritin", "Iron", "Less fatigue than placebo after 12 weeks"],
            ["Muscle and strength", "Creatine with lifting", "Larger muscles than no training, in a small trial"],
            ["Sleep", "Magnesium", "Weak evidence, from older adults"],
            ["Bone loss", "Low-dose vitamin D and calcium", "Did not prevent fractures after menopause"],
          ],
        },
      },
      {
        heading: "Hot flashes and night sweats",
        paragraphs: [
          "The Menopause Society reviewed the evidence in 2023 and did not recommend supplements, herbal remedies, or soy for hot flashes. It recommends hormone therapy as the most effective treatment, and it lists several prescription options without hormones, along with cognitive behavioural therapy.",
          "[Black cohosh](/supplements/black-cohosh) is the most argued about. A 2012 Cochrane review found too little evidence. A 2023 analysis of 22 papers found a small benefit for hot flashes. If you try it, stop if you notice dark urine, yellow skin, or unusual tiredness. For soy, a large 2016 analysis found about 0.8 fewer hot flashes a day, and a 2025 analysis of perimenopausal women found no significant effect.",
        ],
      },
      {
        heading: "Fatigue and brain fog",
        paragraphs: [
          "Periods often become heavier in perimenopause, and that can drain your iron. In a trial of 198 women who were tired and had ferritin below 50 but were not anaemic, [iron](/supplements/iron) reduced fatigue more than placebo over 12 weeks. Test first, because extra iron can harm you if you do not need it. Very heavy bleeding, bleeding between periods, or bleeding after sex needs a doctor.",
          "Thyroid problems, low B12, and poor sleep can also feel like perimenopause. Those are worth checking before you buy anything. If you take a hair and nail supplement, stop it at least two days before thyroid tests, because [biotin can distort them](/guides/supplements-before-a-blood-test).",
        ],
      },
      {
        heading: "Muscle, bone, and weight",
        paragraphs: [
          "In a six-week trial of 51 perimenopausal women, those who lifted weights twice a week and took [creatine](/supplements/creatine) had larger muscles than a group that did not train. Lifting improved strength with or without creatine. The training matters more than the powder. Our guide to [creatine for women](/guides/creatine-for-women) covers dose and side effects.",
          "Do not count on calcium and vitamin D pills to protect your bones. The US Preventive Services Task Force recommends against low daily doses for preventing fractures in healthy women after menopause, and says the evidence for higher doses is unclear. This does not apply if you have osteoporosis or a deficiency. No supplement has good evidence for perimenopause weight gain.",
        ],
      },
      {
        heading: "Be careful with these",
        paragraphs: [
          "[St John’s wort](/supplements/st-johns-wort) can make birth control pills fail and is risky with antidepressants. You can still become pregnant in perimenopause. Avoid [DHEA](/supplements/dhea) and “natural” hormone creams without a doctor, because they are hormones. If you have had breast cancer, ask your oncologist before you take soy extract, black cohosh, or any hormone-like product.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does magnesium help with perimenopause?",
        answer:
          "It did not reduce hot flashes in a trial of 289 women. It may help a little with sleep, but that evidence is weak and comes from older adults. It is low risk at up to 350 mg a day if your kidneys are healthy.",
      },
      {
        question: "What is the best supplement for perimenopause weight gain?",
        answer:
          "None has good evidence. Strength training and enough protein do more. Be careful with weight loss blends, which can contain stimulants or ingredients linked to liver injury.",
      },
      {
        question: "Is ashwagandha good for perimenopause?",
        answer:
          "It has modest evidence for stress and sleep in general adults. It has been linked to liver injury and can affect thyroid hormones, so avoid it if you have liver or thyroid disease.",
      },
    ],
    citations: [
      pubmed("37252752", "The Menopause Society — nonhormone therapy statement (2023)", "Supplements and soy not recommended; hormone therapy most effective"),
      pubmed("25423327", "Magnesium for hot flashes — randomised trial (2015)", "No benefit in 289 women with a history of breast cancer"),
      pubmed("23982113", "Omega-3 for hot flashes — randomised trial (2014)", "No better than placebo in 355 women"),
      pubmed("27327802", "Plant-based therapies and menopause — meta-analysis (JAMA 2016)", "Soy: about 0.8 fewer hot flashes a day; high risk of bias"),
      pubmed("40718787", "Soy isoflavones in perimenopause — meta-analysis (2025)", "No significant effect on hot flushes"),
      pubmed("22972105", "Cochrane — black cohosh for menopausal symptoms (2012)", "Insufficient evidence of benefit"),
      pubmed("37192826", "Black cohosh extracts — meta-analysis (2023)", "Small improvement in hot flashes"),
      pubmed("22777991", "Iron for fatigue in women with low ferritin (CMAJ 2012)", "Less fatigue than placebo at 12 weeks"),
      pubmed("43174889", "Creatine and resistance training in perimenopause (2026)", "Muscle size increased compared with no training"),
      pubmed("33865376", "Magnesium for insomnia in older adults — meta-analysis (2021)", "Low-quality evidence"),
      pubmed("29677309", "USPSTF — vitamin D and calcium for fractures (2018)", "Recommends against low doses after menopause"),
    ],
    relatedSupplements: ["iron", "creatine", "black-cohosh", "magnesium-glycinate", "vitamin-d3"],
    relatedGuides: ["creatine-for-women", "best-supplements-for-sleep", "supplements-before-a-blood-test"],
  },
  {
    slug: "shilajit-benefits-and-safety",
    title: "What does shilajit do, and is it safe?",
    metaTitle: "What does shilajit do? Benefits, side effects, safety",
    description:
      "Shilajit has a few small trials on testosterone, muscle, and bone. The bigger question is purity, because some raw samples contain lead, arsenic, and mercury.",
    summary:
      "Shilajit is a sticky mineral substance that seeps from mountain rocks. Small trials suggest that a purified extract may raise testosterone slightly in middle-aged people, help tired muscles keep their strength, and slow bone loss after menopause. None of those results is well proven. Raw or untested shilajit can contain lead, arsenic, and mercury, so a published heavy metal test matters more than the brand or the form.",
    verdict:
      "You do not need shilajit, and we would not take it for energy or general health. If you still want to try it, buy a purified product with a heavy metal test for that exact batch, and use the 250 to 500 mg a day that the trials used.",
    evidence: "limited",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "What the human trials found",
        paragraphs: [
          "Most of these trials had fewer than 100 people, and several used one branded extract. That makes them interesting, but not strong.",
        ],
        table: {
          headers: ["Claim", "What was tested", "Result"],
          rows: [
            ["Raises testosterone", "250 mg twice a day for 90 days, ages 45 to 55", "Higher than placebo in one trial"],
            ["Helps strength", "250 or 500 mg a day for 8 weeks", "Less strength lost after hard exercise, only in the stronger half of the 500 mg group"],
            ["Protects bone", "250 or 500 mg a day for 48 weeks, 60 women after menopause", "Less bone loss than placebo"],
            ["Builds collagen", "500 or 1,000 mg a day for 8 weeks, 35 young men", "A blood marker rose. Skin and joints were not tested"],
          ],
        },
      },
      {
        heading: "Does shilajit raise testosterone?",
        paragraphs: [
          "One placebo-controlled trial found higher total and free testosterone after 90 days. The volunteers were 45 to 55 years old and healthy. Nobody has shown that the rise leads to more muscle, more energy, or better sex. If you have symptoms of low testosterone, a blood test will tell you more than a jar of resin. Our guide to [tongkat ali](/guides/tongkat-ali) covers another supplement sold for the same reason.",
        ],
      },
      {
        heading: "The heavy metal problem",
        paragraphs: [
          "Shilajit comes out of rock, so it can carry metals with it. A laboratory study of samples from India and Pakistan found lead, arsenic, and other metals above permitted limits. Shilajit is also sold as an Ayurvedic remedy, and lead turned up in 65 percent of 252 Ayurvedic samples collected during a lead poisoning investigation.",
          "Purified products can be much cleaner. ConsumerLab tested shilajit supplements in 2024 and said that heavy metals were below its level of concern in all of them at one serving a day. The amount of fulvic acid, which sellers advertise most, ranged from 6.9 mg to 2,206 mg a serving.",
        ],
      },
      {
        heading: "Who should not take it",
        paragraphs: [
          "Avoid it if you are pregnant or breastfeeding, because lead can harm a baby and nobody has tested shilajit in pregnancy. Do not give it to children. Shilajit also contains iron, so avoid it if you have haemochromatosis or high iron. Ask your doctor first if you have a hormone-sensitive cancer or take medicine for blood pressure or diabetes, because there is very little research on those combinations.",
        ],
      },
    ],
    faqs: [
      {
        question: "What does shilajit do for women?",
        answer:
          "The best study in women lasted 48 weeks and found less bone loss after menopause than with placebo. It included only 60 women. There is no good evidence that it helps with energy, periods, or fertility.",
      },
      {
        question: "Is resin better than gummies or capsules?",
        answer:
          "No trial has compared them. The main studies used a purified extract in measured doses. Gummies often contain sugar and may not list the amount of extract clearly.",
      },
      {
        question: "How long does shilajit take to work?",
        answer:
          "The trials lasted 8 to 48 weeks. The testosterone study measured its result after 90 days.",
      },
    ],
    citations: [
      pubmed("26395129", "Purified shilajit and testosterone — trial (2016)", "Higher total and free testosterone after 90 days"),
      pubmed("30728074", "Shilajit, muscle fatigue, and strength — trial (2019)", "Less strength loss at 500 mg in the stronger half of the group"),
      pubmed("35933897", "Shilajit and bone density after menopause — trial (2022)", "Less bone loss over 48 weeks in 60 women"),
      pubmed("36546868", "Shilajit and a collagen marker — trial (2024)", "Blood marker of collagen production rose over 8 weeks"),
      pubmed("34800280", "Metals in shilajit from India and Pakistan (2022)", "Lead, arsenic, and other metals above permitted limits"),
      pubmed("29528276", "Toxic metals in Ayurvedic preparations (2017)", "Lead in 65% of 252 samples"),
      { label: "ConsumerLab — tests of shilajit supplements (2024)", url: "https://www.consumerlab.com/news/shilajit-supplements-found-to-contain-high-amounts-of-fulvic-acid/09-26-2024/", supports: "Heavy metals below its level of concern, and wide variation in fulvic acid" },
    ],
    relatedSupplements: ["tongkat-ali", "ashwagandha", "iron", "collagen-peptides"],
    relatedGuides: ["tongkat-ali", "how-long-supplements-take-to-work"],
  },
  {
    slug: "black-seed-oil-benefits-and-side-effects",
    title: "Black seed oil: what it helps, and side effects",
    metaTitle: "Black seed oil: benefits, side effects, interactions",
    description:
      "Black seed oil lowers blood pressure by about 3 points in trials and may help weight a little. See the side effects, kidney question, and interactions.",
    summary:
      "Black seed oil comes from Nigella sativa, a cooking spice. In trials it lowered the top blood pressure number by about 3 points, and it helped a little with blood sugar, cholesterol, and weight. Those are small effects. Most people tolerate it well, but it may add to blood thinners, blood pressure medicine, and diabetes medicine. Amounts larger than you would eat in food are likely unsafe in pregnancy.",
    verdict:
      "It is a reasonable extra if you want a small nudge in blood pressure and your doctor knows about it. It does not replace medicine. Skip it if you are pregnant, take a blood thinner, or have surgery in the next two weeks.",
    evidence: "moderate",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "Chart: what people take it for",
        paragraphs: [
          "Black seed has more human trials than most trendy oils. Many are small, and their results vary a lot.",
        ],
        table: {
          headers: ["Reason", "What the research shows"],
          rows: [
            ["Blood pressure", "About 3 points lower on both numbers"],
            ["Weight", "About 2 kg (4.6 lb) more loss than placebo on average"],
            ["Blood sugar and cholesterol", "Small improvements across many trials"],
            ["Inflammation", "Lower blood markers in some trials. Not proof that you will feel better"],
            ["Hair growth", "Not enough good human research"],
            ["Parasites or viruses", "Not proven in people. See a doctor for a test"],
          ],
        },
      },
      {
        heading: "Does it lower blood pressure?",
        paragraphs: [
          "Yes, slightly. A 2023 review found an average drop of 3.1 points in the top number and 2.7 in the bottom one. An earlier review of 11 trials found almost the same thing, and powder worked better than oil in it. If your blood pressure is 150 over 95, this will not bring it to normal.",
        ],
      },
      {
        heading: "Does it help you lose weight?",
        paragraphs: [
          "A little, when people also ate less. In an 8-week trial, women on a low-calorie diet lost 6 percent of their weight with 3 g of black seed oil a day, and 3.6 percent with placebo. A review of 111 trials of different supplements rated the average effect of black seed as small, at about 2 kg.",
        ],
      },
      {
        heading: "Side effects, kidneys, and liver",
        paragraphs: [
          "The usual complaints are stomach upset, constipation, vomiting, and an allergic rash. The NIH’s LiverTox database says black seed is an unlikely cause of liver injury.",
          "There is one published report of a person who had muscle breakdown, sudden kidney injury, and liver damage after taking black seed oil. One case cannot prove the cause. If you have kidney disease, ask your kidney team before you take it. Dark urine or severe muscle pain needs medical care the same day.",
        ],
      },
      {
        heading: "Medicines to check first",
        paragraphs: [
          "MedlinePlus lists blood thinners such as warfarin and clopidogrel, blood pressure medicines, diabetes medicines, drugs that calm the immune system, sedatives, and phenytoin. It also says to stop black seed at least two weeks before surgery. Our [surgery guide](/guides/supplements-to-stop-before-surgery) lists other supplements to stop.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I take black seed oil and oregano oil together?",
        answer:
          "Nobody has studied the pair properly. Both may slow blood clotting and affect blood sugar, so avoid the combination if you take medicine for either one.",
      },
      {
        question: "How much black seed oil do people take?",
        answer:
          "Trials used about 200 to 4,600 mg a day. The weight loss trial used 3 g of oil a day, split across three meals.",
      },
      {
        question: "Is black seed oil safe in pregnancy?",
        answer:
          "Food amounts are considered fine. MedlinePlus says larger amounts are likely unsafe because black seed may slow or stop contractions of the womb.",
      },
    ],
    citations: [
      pubmed("37341696", "Black seed and blood pressure — review (2023)", "Average drop of 3.06 systolic and 2.69 diastolic"),
      pubmed("27512971", "Black seed and blood pressure — review of 11 trials (2016)", "Similar drop, with powder ahead of oil"),
      pubmed("40714301", "Black seed and heart risk factors — review of 82 trials (2025)", "Small improvements in glucose, lipids, and other markers"),
      pubmed("26029855", "Black seed oil with a low-calorie diet — trial (2015)", "6.0% weight loss compared with 3.6% on placebo"),
      pubmed("37778464", "Supplements for weight loss — review of 111 trials (2023)", "About 2 kg average effect for black seed"),
      pubmed("38844000", "Kidney injury after black seed oil — case report (2024)", "One case of muscle breakdown, kidney injury, and liver damage"),
      { label: "MedlinePlus — Black seed", url: "https://medlineplus.gov/druginfo/natural/901.html", supports: "Side effects, pregnancy, surgery, and medicine interactions" },
      { label: "NIH LiverTox — Black cumin", url: "https://www.ncbi.nlm.nih.gov/books/NBK591552/", supports: "Unlikely cause of liver injury" },
    ],
    relatedSupplements: ["garlic-extract", "berberine", "fish-oil", "curcumin"],
    relatedGuides: ["oregano-oil-benefits-and-risks", "supplements-to-stop-before-surgery", "berberine-for-blood-sugar"],
  },
  {
    slug: "oregano-oil-benefits-and-risks",
    title: "Does oregano oil kill parasites, bacteria, or viruses?",
    metaTitle: "Oregano oil: what it does and the side effects",
    description:
      "Oregano oil kills germs in a laboratory dish. Human proof is almost missing. The parasite claim comes from one study of 14 people with no comparison group.",
    summary:
      "Oregano oil kills many bacteria and fungi in a laboratory. That does not mean it treats an infection in your body, and there are almost no good human trials. The popular parasite claim rests on one study of 14 adults with no placebo group. Food amounts of oregano are fine. Concentrated oil can irritate your skin and stomach, and it may slow blood clotting.",
    verdict:
      "Do not use oregano oil in place of a test or an antibiotic. If you think you have a parasite, a stool test will tell you which one, and prescription medicine treats most of them quickly. Never swallow undiluted essential oil.",
    evidence: "weak",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "Chart: claim and evidence",
        paragraphs: ["Almost every impressive result for oregano oil comes from a laboratory dish or a farm animal."],
        table: {
          headers: ["Claim", "Best human evidence"],
          rows: [
            ["Kills parasites", "One study of 14 people with no placebo group"],
            ["Treats bacterial overgrowth (SIBO)", "One comparison of herbal mixtures. Patients were not assigned at random"],
            ["Fights colds and flu", "No good trials of swallowed oregano oil"],
            ["Clears yeast or Candida", "Laboratory studies only"],
            ["Helps you lose weight", "No good trials"],
          ],
        },
      },
      {
        heading: "The parasite study everyone repeats",
        paragraphs: [
          "In 2000, researchers gave 600 mg of emulsified oregano oil a day to 14 adults who had parasites in their stool. After six weeks, Blastocystis was gone in eight people. That sounds good, but nobody got a placebo, so we cannot tell how many would have cleared without it. The three organisms in the study are often harmless too. It tells you nothing about worms or Giardia.",
        ],
      },
      {
        heading: "Does it work for SIBO?",
        paragraphs: [
          "One clinic compared herbal therapy with the antibiotic rifaximin. The breath test was clear afterwards in 46 percent of the herbal group and 34 percent of the rifaximin group, a difference that could be chance. The products were mixtures of several herbs, so the study does not show what oregano oil does by itself.",
        ],
      },
      {
        heading: "Side effects and interactions",
        paragraphs: [
          "Large amounts can upset your stomach, and undiluted oil can burn your skin and mouth. People who react to thyme, basil, mint, or sage can react to oregano as well. One published patient had three serious allergic reactions to oregano and thyme.",
          "Oregano may slow blood clotting and affect blood sugar. Avoid high doses with blood thinners, diabetes medicine, lithium, or diuretics, and stop two weeks before surgery. Avoid concentrated oil in pregnancy.",
        ],
      },
      {
        heading: "Essential oil and capsules are not the same",
        paragraphs: [
          "A bottle of essential oil is very concentrated and is meant for scent. Supplement drops and capsules are diluted in another oil, but the strength varies between brands. Look for the amount of carvacrol, the main active compound. There is no proven dose for any illness.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long can you take oregano oil?",
        answer:
          "Nobody has tested long-term use well. The parasite study lasted six weeks. If you still have symptoms after a few days, see a doctor and do not keep taking more.",
      },
      {
        question: "Is oregano oil a natural antibiotic?",
        answer:
          "It kills bacteria in a dish, but it has not been shown to cure bacterial infections in people. A 2018 review of its main compound said human trials were still lacking.",
      },
      {
        question: "Can I give oregano oil to my child?",
        answer: "No. There is no tested dose for children, and concentrated oil can irritate the mouth and throat.",
      },
    ],
    citations: [
      pubmed("10815019", "Oregano oil and intestinal parasites — study (2000)", "14 adults, 600 mg a day for 6 weeks, no placebo group"),
      pubmed("24891990", "Herbal therapy and rifaximin for SIBO (2014)", "46% and 34% cleared the breath test, no significant difference"),
      pubmed("29744941", "Carvacrol and human health — review (2018)", "Laboratory effects, with human trials still lacking"),
      pubmed("8630713", "Allergic reactions to oregano and thyme — case report (1996)", "Three systemic reactions in one patient"),
      { label: "WebMD — Oregano", url: "https://webmd.com/vitamins/ai/ingredientmono-644/oregano", supports: "Side effects, pregnancy, surgery, and medicine interactions" },
    ],
    relatedSupplements: ["garlic-extract", "probiotics", "peppermint-oil", "berberine"],
    relatedGuides: ["black-seed-oil-benefits-and-side-effects", "zinc-for-colds", "supplements-to-stop-before-surgery"],
  },
  {
    slug: "moringa-benefits-and-side-effects",
    title: "What does moringa do? Benefits and side effects",
    metaTitle: "Moringa: benefits, side effects, and what is proven",
    description:
      "Moringa is a nutritious leaf, but a 2025 review of nine trials found no reliable effect on weight, blood sugar, or cholesterol. See who should avoid it.",
    summary:
      "Moringa is a nutritious green leaf, sold as powder, tea, and capsules. A 2025 review of nine trials found no reliable effect on weight, cholesterol, or blood sugar. The bottom blood pressure number fell slightly, but that result did not hold up when the researchers tested it. Leaf powder in food amounts seems safe for most adults. Pregnant and breastfeeding women are advised to avoid it.",
    verdict:
      "Use moringa as a food if you like the taste. Do not buy it to lose weight or to treat diabetes or high blood pressure. A spoonful of powder is too small to replace vegetables.",
    evidence: "weak",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "Chart: popular claims",
        paragraphs: ["Many moringa articles quote animal studies as if they were human ones. This chart uses human research only."],
        table: {
          headers: ["Question", "Answer"],
          rows: [
            ["Does it help you lose weight?", "Not reliably"],
            ["Does it lower blood sugar?", "Not reliably. Studies are small and mixed"],
            ["Does it lower blood pressure?", "Possibly a little. Too early to say"],
            ["Does it lower cholesterol?", "Not reliably"],
            ["Does it have caffeine?", "Not naturally. Check the label of tea blends"],
          ],
        },
      },
      {
        heading: "What nine trials found",
        paragraphs: [
          "The 2025 review combined nine randomised trials with 649 people. Moringa made no significant difference to most of the results. The researchers rated the certainty of all the evidence as very low, because the studies were small and very different from each other.",
          "In one two-week trial, 40 people with type 2 diabetes ate up to 60 g of moringa leaves a day. Fasting blood sugar did not differ between the groups.",
        ],
      },
      {
        heading: "Is it really a superfood?",
        paragraphs: [
          "The leaves do contain protein, iron, calcium, and vitamin A compounds. The famous comparisons, such as “more iron than spinach”, usually put dried moringa next to fresh vegetables. Drying removes the water, so any dried leaf looks impressive by weight. A teaspoon of powder weighs only about 2 to 3 g.",
          "If a blood test shows that you are low in iron, moringa will not fix it quickly. Read our guide on [how to raise ferritin](/guides/how-to-raise-ferritin).",
        ],
      },
      {
        heading: "Side effects and who should avoid it",
        paragraphs: [
          "A 2015 safety review found no harmful effects reported in the human studies of leaf powder. Memorial Sloan Kettering has since listed three case reports: one severe allergic reaction and two serious skin reactions. It advises pregnant and breastfeeding women to avoid moringa.",
          "Eat the leaf and not the root or bark, which contain different compounds. If you take medicine for diabetes or blood pressure, ask your pharmacist first, because human interaction studies are missing.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does moringa make you poop?",
        answer:
          "It can loosen your stool, mainly because the powder contains fibre and you may be taking a lot at once. Start with a small amount.",
      },
      {
        question: "Is moringa better than matcha?",
        answer:
          "They are different. Matcha is tea and contains caffeine and L-theanine. Moringa has neither in a meaningful amount. Neither one has been shown to cause real weight loss by itself.",
      },
      {
        question: "How much moringa should I take a day?",
        answer:
          "There is no proven dose. The 2025 review saw hints of benefit below 10 g a day and in studies of at least 12 weeks, but the evidence was very uncertain.",
      },
    ],
    citations: [
      pubmed("41305552", "Moringa and heart and metabolic health — review of 9 trials (2025)", "No consistent benefit, with very low certainty"),
      pubmed("37229639", "Moringa leaves in type 2 diabetes — trial (2025)", "No difference in fasting glucose between groups"),
      pubmed("40219017", "Moringa and blood pressure — review (2025)", "Too few trials to draw a firm conclusion"),
      pubmed("25808883", "Safety and efficacy of moringa — review (2015)", "No adverse effects reported in the human studies at that time"),
      { label: "Memorial Sloan Kettering — Moringa oleifera", url: "https://www.mskcc.org/cancer-care/integrative-medicine/herbs/moringa-oleifera", supports: "Case reports, and advice to avoid it in pregnancy and breastfeeding" },
    ],
    relatedSupplements: ["matcha", "spirulina", "chlorella", "iron"],
    relatedGuides: ["how-to-raise-ferritin", "berberine-for-blood-sugar"],
  },
  {
    slug: "does-glutathione-work",
    title: "Do glutathione supplements work?",
    metaTitle: "Do glutathione supplements work? Skin, liver, dose",
    description:
      "Swallowed glutathione can raise your blood level. The effects on skin colour, liver, and energy are much less certain, and the FDA has not approved injections.",
    summary:
      "Glutathione is an antioxidant that your body makes. Capsules can raise the amount in your blood: 1,000 mg a day raised levels by about 30 to 35 percent in a six-month trial. A higher level is not the same as better health. Small studies suggest a slight skin-lightening effect and lower liver enzymes, but neither is proven. The FDA has not approved any injection for lightening skin.",
    verdict:
      "Most healthy people do not need it. If you want to try it, take capsules and not injections, and give it one to three months. See a doctor about a liver problem before you buy anything.",
    evidence: "limited",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "Does your body absorb it?",
        paragraphs: [
          "People used to say that glutathione was destroyed in the stomach. A trial of 54 adults showed that levels did rise with 250 mg or 1,000 mg a day. They went back to normal within a month of stopping.",
          "Liposomal glutathione costs more. A small study of 12 people found that levels rose within two weeks, but it had no comparison with ordinary capsules. We cannot say it is worth the extra money.",
        ],
      },
      {
        heading: "Chart: what people take it for",
        paragraphs: ["Here is how the main claims compare."],
        table: {
          headers: ["Reason", "What we know"],
          rows: [
            ["Lighter skin", "Slight effect on sun-exposed skin at 500 mg a day. Evidence is inconclusive"],
            ["Fatty liver", "One liver enzyme fell in a study of 34 people with no placebo group"],
            ["Energy", "No good trials"],
            ["Weight loss", "No good trials"],
            ["Hangovers", "Not proven"],
            ["Immune system", "Some blood markers improved. Nobody has shown fewer infections"],
          ],
        },
      },
      {
        heading: "Does glutathione lighten skin?",
        paragraphs: [
          "A review found four small studies. Skin that gets sun became slightly lighter with 500 mg a day by mouth. Skin that is usually covered did not change. The reviewers called the evidence inconclusive.",
          "Injections and drips are a different matter. The FDA says it has not approved any injectable product for lightening skin. It warns that these products may contain harmful ingredients, and that unsafe injections can spread disease and cause serious infections.",
        ],
      },
      {
        heading: "Is NAC a better choice?",
        paragraphs: [
          "Your body uses [NAC](/supplements/nac) to make glutathione, and it is usually cheaper. It does not always work in healthy people, though. In a trial of 114 older adults, NAC with [glycine](/supplements/glycine) did not raise glutathione overall. It seemed to help only those who started with low levels and high oxidative stress.",
        ],
      },
      {
        heading: "Safety",
        paragraphs: [
          "The six-month trial used up to 1,000 mg a day. Safety beyond that is not well studied. If you are having chemotherapy, ask your cancer team first, because antioxidants may affect some treatments. There is not enough research in pregnancy to call it safe.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does glutathione take to work?",
        answer:
          "Blood levels rose within one month in the capsule trial. No one has shown how long it takes for a person to feel or see a difference.",
      },
      {
        question: "Does glutathione help the liver?",
        answer:
          "It might. In a study of people with fatty liver disease, one liver enzyme fell after four months of 300 mg a day. There was no placebo group, so losing weight and drinking less alcohol are still better choices.",
      },
      {
        question: "Does glutathione need to be refrigerated?",
        answer: "Capsules usually do not. Some liquid liposomal products do after opening. Follow the label.",
      },
    ],
    citations: [
      pubmed("24791752", "Oral glutathione and body stores — trial (2015)", "Levels up 30 to 35% at 1,000 mg a day after 6 months"),
      pubmed("28853742", "Liposomal glutathione — pilot study (2018)", "Levels rose within 2 weeks in 12 people"),
      pubmed("30895708", "Glutathione and skin colour — review (2019)", "Four studies, inconclusive"),
      pubmed("28789631", "Glutathione in fatty liver disease — pilot study (2017)", "ALT fell in a study with no placebo group"),
      pubmed("35821844", "Glycine and NAC in older adults — trial (2022)", "No overall rise in glutathione"),
      { label: "FDA — Injectable skin lightening products", url: "https://www.fda.gov/consumers/consumer-updates/injectable-skin-lightening-and-skin-bleaching-products-may-be-unsafe", supports: "No injectable product is approved for skin lightening" },
    ],
    relatedSupplements: ["nac", "glycine", "vitamin-c", "alpha-lipoic-acid", "milk-thistle"],
    relatedGuides: ["does-collagen-work", "how-long-supplements-take-to-work"],
  },
  {
    slug: "is-colostrum-worth-it",
    title: "Is colostrum good for adults?",
    metaTitle: "Is colostrum good for adults? What trials show",
    description:
      "Colostrum may mean fewer cold symptoms for people who train hard. Most trials used 10 to 60 g a day, far more than most capsules contain.",
    summary:
      "Bovine colostrum is the first milk a cow makes after giving birth. In people who train hard, it cut days with cold symptoms by about 44 percent across five small trials. It may also make the gut less leaky. There is no good evidence that it helps healthy adults with skin, hair, or weight. Many trials used 10 to 60 g a day, and capsules often contain 1 to 3 g.",
    verdict:
      "It is worth considering if you train hard and often catch colds in winter. For most people it is an expensive milk protein. Do not take it if you are allergic to cow’s milk.",
    evidence: "limited",
    reviewed: "2026-12-24",
    sections: [
      {
        heading: "Chart: claims about colostrum",
        paragraphs: ["The strongest results come from athletes and not from the general public."],
        table: {
          headers: ["Claim", "Evidence in adults"],
          rows: [
            ["Fewer colds", "Helpful in people who exercise hard. Trials were small and most had a risk of bias"],
            ["“Leaky gut”", "Gut tests improved slightly. Whether people felt better is unclear"],
            ["Stronger immune system", "Little or no change in antibodies and white blood cells"],
            ["Fat loss", "Very small changes in a few studies"],
            ["Hair and skin", "No good trials"],
          ],
        },
      },
      {
        heading: "Will it stop you catching colds?",
        paragraphs: [
          "A review of five trials followed people who exercised regularly for 8 to 12 weeks. Those taking colostrum had 44 percent fewer days with cold symptoms and 38 percent fewer episodes. Four of the five trials had a moderate or high risk of bias. A 2023 trial in students gave a mixed answer outside sport. Medical students, who meet more infections, reported fewer days with symptoms on colostrum. Health science students did not clearly benefit.",
        ],
      },
      {
        heading: "Check the dose before you buy",
        paragraphs: [
          "Most studies used far more than a capsule holds. The chart shows how many 1 g servings you would need to copy each one. Work out the price per 10 g before you compare brands.",
          "One trial is an exception. It used only 0.5 to 1 g a day in students. The symptoms were self-reported and we did not find a repeat of it, so do not count on a low dose yet.",
        ],
        table: {
          headers: ["Trial", "Amount a day", "1 g servings a day", "Result"],
          rows: [
            ["Students, 107-day trial", "0.5 to 1 g", "1", "Fewer symptom days in medical students only"],
            ["Adults taking it with plant protein, 12 weeks", "10 g", "10", "Slightly less fat gained in the legs"],
            ["53 active men, 12 weeks of winter", "20 g", "20", "Fewer days ill"],
            ["Older adults, 12 weeks", "30 g", "30", "Lower LDL cholesterol"],
            ["Older adults, 8 weeks", "60 g", "60", "0.4% less body fat"],
          ],
        },
      },
      {
        heading: "Safety and sport rules",
        paragraphs: [
          "Colostrum is a milk product. Avoid it if you have a milk allergy. If you are lactose intolerant, start small or avoid it, because the amount of lactose varies.",
          "The World Anti-Doping Agency has advised athletes not to take it, because it contains a growth factor called IGF-1. In trials, 20 g a day for up to 12 weeks did not raise IGF-1 in the blood. If you are tested for your sport, ask your anti-doping body first.",
          "There is not enough research to recommend it in pregnancy.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is colostrum better than whey protein?",
        answer:
          "Not for building muscle. Whey is cheaper and has far more research behind it. Colostrum has antibodies and growth factors, but it is not clear that they help most adults.",
      },
      {
        question: "Does colostrum help with weight loss?",
        answer:
          "Not in a way you would notice. A 2026 review found one study with a 0.4 percent drop in body fat, and it used 60 g a day.",
      },
      {
        question: "Is taking colostrum bad for calves?",
        answer:
          "Calves need colostrum in their first day. Many companies say that they collect only what is left over. Ask the brand how it checks this if it matters to you.",
      },
    ],
    citations: [
      pubmed("27462401", "Colostrum and cold symptoms during training — review (2016)", "44% fewer symptom days and 38% fewer episodes"),
      pubmed("37111143", "Low-dose colostrum in students — trial (2023)", "0.5 to 1 g a day; fewer symptom days among medical students"),
      pubmed("24200515", "Colostrum in active men — trial (2014)", "20 g a day for 12 weeks; fewer days ill"),
      pubmed("32276466", "Colostrum and immune markers in active people — review (2020)", "Little or no change in antibodies and white cells"),
      pubmed("38361147", "Colostrum and gut permeability — review (2024)", "Small improvement in gut tests"),
      pubmed("42197039", "Colostrum, body fat, and blood lipids — review (2026)", "Small and inconsistent changes"),
      pubmed("31123862", "Colostrum and IGF-1 in healthy adults (2020)", "No rise in IGF-1, and the WADA advice"),
    ],
    relatedSupplements: ["whey-protein", "probiotics", "vitamin-d3", "zinc"],
    relatedGuides: ["zinc-for-colds", "does-collagen-work"],
  },
  {
    slug: "does-d-mannose-work-for-utis",
    title: "Does D-mannose work for UTIs?",
    metaTitle: "Does D-mannose work for UTIs? What the trial found",
    description:
      "The largest trial gave 598 women D-mannose or placebo for six months. It did not prevent UTIs. See what has better evidence and when to call a doctor.",
    summary:
      "Probably not. In the largest trial, 598 women with repeat UTIs took 2 g of D-mannose or a placebo every day for six months. A suspected UTI came back in 51 percent of the D-mannose group and 56 percent of the placebo group, a difference that could be chance. D-mannose has not been shown to cure a UTI that has already started. Cranberry products have better evidence for prevention.",
    verdict:
      "Do not rely on D-mannose to treat a UTI, because an untreated infection can reach your kidneys. If you keep getting UTIs, ask your doctor about proven prevention, and consider cranberry if you do not take warfarin.",
    evidence: "moderate",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "What the big trial found",
        paragraphs: [
          "D-mannose is a sugar. In a laboratory it sticks to E. coli bacteria, so the idea is that it carries them out before they attach to your bladder. The idea makes sense, but the trial did not support it.",
          "The study was published in JAMA Internal Medicine in 2024. Women who took D-mannose did not have fewer UTIs, shorter symptoms, or fewer antibiotics. The authors said it should not be recommended for prevention in this group.",
        ],
      },
      {
        heading: "Why other pages say it works",
        paragraphs: [
          "Earlier trials were small and many had no placebo. A 2020 review looked positive, but a 2022 Cochrane review said there was little to no evidence for or against it. A 2025 review of four trials with 890 women found no significant difference.",
          "The NHS still says there is some evidence that daily D-mannose may help women who are not pregnant. We give more weight to the 2024 trial because it was the largest and had a placebo.",
        ],
      },
      {
        heading: "Chart: options for preventing UTIs",
        paragraphs: ["Talk to your doctor if you have had two UTIs in six months or three in a year."],
        table: {
          headers: ["Option", "Evidence", "Know this first"],
          rows: [
            ["Cranberry juice or tablets", "Lowers the risk in women with repeat UTIs and in children", "Avoid with warfarin. Juice can be high in sugar"],
            ["D-mannose", "No clear benefit in the largest trial", "It is a sugar. Can cause diarrhoea"],
            ["Vaginal oestrogen after menopause", "Commonly prescribed", "Needs a prescription"],
            ["Preventive antibiotics", "Commonly prescribed", "Side effects and resistance"],
          ],
        },
      },
      {
        heading: "When to call a doctor",
        paragraphs: [
          "Call today if you have a fever, shivering, pain in your back or side, blood in your urine, or symptoms that are not better after 48 hours. Do the same if you are pregnant, are a man, have diabetes or a weak immune system, or are over 65. Go to an emergency department if someone with UTI symptoms becomes confused or very drowsy.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does D-mannose raise blood sugar?",
        answer:
          "It is a type of sugar, and some products contain other sugars too. It has not been studied well in people with diabetes, so ask your doctor before you use it every day.",
      },
      {
        question: "Does D-mannose make you urinate more?",
        answer:
          "It is not a diuretic. You may go more often because you take the powder in a large glass of water, or because of the UTI itself.",
      },
      {
        question: "Can I take D-mannose with antibiotics?",
        answer:
          "There is no well-known harmful interaction. It should never replace the antibiotic, and you should take the antibiotic exactly as prescribed.",
      },
    ],
    citations: [
      pubmed("38587819", "D-mannose for repeat UTIs — trial of 598 women (2024)", "51.0% and 55.7% had another suspected UTI, no significant difference"),
      pubmed("36041061", "D-mannose for UTIs — Cochrane review (2022)", "Little to no evidence for or against"),
      pubmed("41195062", "D-mannose for repeat UTIs — review of 4 trials (2025)", "No significant difference in 890 women"),
      pubmed("32497610", "D-mannose and other options — review (2020)", "Earlier positive review"),
      pubmed("37947276", "Cranberries for preventing UTIs — Cochrane review (2023)", "Lower risk in women with repeat UTIs and in children"),
      { label: "NHS — Urinary tract infections", url: "https://www.nhs.uk/conditions/urinary-tract-infections-utis/", supports: "Warning signs, and cautions for cranberry and D-mannose" },
    ],
    relatedSupplements: ["probiotics", "vitamin-c"],
    relatedGuides: ["supplements-for-perimenopause", "supplements-not-to-take-together"],
  },
  {
    slug: "supplements-to-lower-cortisol",
    title: "Which supplements lower cortisol?",
    metaTitle: "Supplements to lower cortisol: what works",
    description:
      "Ashwagandha has the most evidence for lowering cortisol. But a lower number does not always mean less stress. See a chart of eight options and the risks.",
    summary:
      "Ashwagandha has the most evidence. Reviews of trials found that it lowers morning cortisol by about 1 to 2.6 µg/dL. Magnesium, probiotics, and phosphatidylserine have smaller or weaker studies behind them. A lower number does not always mean that you will feel calmer: one review found that ashwagandha lowered cortisol but did not clearly reduce stress scores. Most people with a stressful life do not have a cortisol disorder.",
    verdict:
      "Work on sleep and caffeine before you buy anything. If you still want a supplement, try ashwagandha for up to three months, unless you have a thyroid or liver problem, are pregnant, or take one of the medicines below.",
    evidence: "limited",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "Chart: cortisol supplements compared",
        paragraphs: ["We sorted these by how much human evidence there is for cortisol itself."],
        table: {
          headers: ["Supplement", "Effect on cortisol", "Main caution"],
          rows: [
            ["Ashwagandha", "Lower in several reviews", "Thyroid, liver, pregnancy"],
            ["Probiotics", "Slightly lower across 41 trials, but very low certainty", "Weak immune system"],
            ["Magnesium", "Lower in urine in one 24-week trial of 49 people", "Kidney disease"],
            ["Phosphatidylserine", "Lower after exercise in 10 men", "Very small study"],
            ["Rhodiola", "Changed the morning response in one trial of 60 people", "Bipolar disorder, antidepressants"],
            ["L-theanine", "No difference from placebo in a 28-day trial", "Few"],
          ],
        },
      },
      {
        heading: "Ashwagandha: the number and the feeling",
        paragraphs: [
          "A 2024 review of nine trials found lower cortisol and lower stress scores. A 2025 review also found lower cortisol, but the change in stress scores was not significant. That is an important gap, because most people want to feel better and not just see a different lab result.",
          "Rare liver injuries have been reported with [ashwagandha](/supplements/ashwagandha). Avoid it in pregnancy, while breastfeeding, and with thyroid disease. It can interact with medicines for diabetes, blood pressure, seizures, and sleep. If you take an antidepressant, read [this guide](/guides/ashwagandha-with-antidepressants) first.",
        ],
      },
      {
        heading: "Do you actually have high cortisol?",
        paragraphs: [
          "Cortisol naturally rises in the morning and falls at night, so one random test tells you very little. A “cortisol face” video cannot diagnose you either.",
          "Truly high cortisol is called Cushing’s syndrome, and it is uncommon. The usual cause is long-term steroid medicine. Signs include easy bruising, wide purple stretch marks, weak muscles, a rounder face, and weight gain with thin arms and legs. See a doctor if this sounds like you. Do not stop a steroid medicine suddenly.",
        ],
      },
      {
        heading: "What to try before a pill",
        paragraphs: [
          "Sleep, regular exercise, and less [caffeine](/supplements/caffeine) are free and safe for most people. Caffeine can raise cortisol for a few hours, especially if you do not drink it often. If you feel anxious most days for more than two weeks, talk to a doctor or therapist and do not rely on a supplement.",
        ],
      },
    ],
    faqs: [
      {
        question: "What lowers cortisol at night?",
        answer:
          "Cortisol should already be low at night. If you cannot sleep, treat the sleep problem directly. A dark room, a regular bedtime, and no caffeine after lunch are good places to start.",
      },
      {
        question: "Will lowering cortisol help me lose belly fat?",
        answer:
          "There is no good evidence that these supplements remove belly fat in people with normal cortisol.",
      },
      {
        question: "Can ashwagandha lower cortisol too much?",
        answer:
          "That appears to be rare, but stop it and see a doctor if you feel faint, very weak, or sick for no clear reason. Tell your doctor that you take it before any cortisol test, because it can change the result.",
      },
    ],
    citations: [
      pubmed("39348746", "Ashwagandha, stress, and anxiety — review of 9 trials (2024)", "Lower stress scores, and cortisol 2.58 lower"),
      pubmed("40746175", "Ashwagandha, cortisol, and perceived stress — review (2025)", "Cortisol 1.16 µg/dL lower, no significant change in stress scores"),
      pubmed("42032711", "Probiotics and cortisol — review of 41 trials (2026)", "0.35 µg/dL lower, very low certainty"),
      pubmed("33030273", "Magnesium and cortisol in urine — trial analysis (2021)", "Lower urinary cortisol after 24 weeks in 49 adults"),
      pubmed("18662395", "Phosphatidylserine and exercise — trial (2008)", "Lower cortisol after exercise in 10 men"),
      pubmed("19016404", "Rhodiola for stress-related fatigue — trial (2009)", "Changed the morning cortisol response"),
      pubmed("38758503", "L-theanine for moderate stress — trial (2024)", "No difference from placebo in saliva cortisol"),
      { label: "NCCIH — Ashwagandha", url: "https://www.nccih.nih.gov/health/ashwagandha", supports: "Liver, thyroid, pregnancy, and interaction cautions" },
      { label: "NIDDK — Cushing’s syndrome", url: "https://www.niddk.nih.gov/health-information/endocrine-diseases/cushings-syndrome", supports: "Signs, causes, and testing for high cortisol" },
    ],
    relatedSupplements: ["ashwagandha", "phosphatidylserine", "rhodiola", "magnesium-glycinate", "l-theanine"],
    relatedGuides: ["ashwagandha-vs-rhodiola", "ashwagandha-with-antidepressants", "best-supplements-for-sleep"],
  },
  {
    slug: "supplements-for-hair-growth",
    title: "Which supplements help hair growth?",
    metaTitle: "Supplements for hair growth: what actually works",
    description:
      "Biotin did no better than placebo in the best trial. Iron helps if you are low. See a chart of hair supplements, and two that can make hair loss worse.",
    summary:
      "Supplements help most when hair loss comes from a shortage, and low iron is the first one to check. Biotin is the most popular choice, but in the best trial it worked no better than placebo. Some branded mixtures, such as Nutrafol and Viviscal, have small positive trials. Too much selenium can cause hair loss. Pattern hair loss usually needs a treatment such as minoxidil.",
    verdict:
      "Ask for a blood test for ferritin and thyroid before you spend money. If you are low in iron, fix that first. If nothing is low, minoxidil has much better evidence than any vitamin.",
    evidence: "limited",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "Chart: hair supplements compared",
        paragraphs: ["Hair grows slowly, so any fair test takes at least three to six months."],
        table: {
          headers: ["Supplement", "Evidence", "Who it may help"],
          rows: [
            ["Iron", "Women with hair loss had lower ferritin on average", "People with a low ferritin test"],
            ["Biotin", "No better than placebo in the best trial", "People with a rare true deficiency"],
            ["Vitamin D", "Low-quality evidence", "People with a low vitamin D test"],
            ["Zinc", "Some positive trials", "People who are low in zinc"],
            ["Saw palmetto", "Small trials, often in mixtures", "Pattern hair loss, modest effect"],
            ["Nutrafol, Viviscal", "Small positive trials", "Women with thinning hair and the budget"],
            ["Collagen", "Not enough good trials", "Nobody clearly"],
          ],
        },
      },
      {
        heading: "Does biotin work?",
        paragraphs: [
          "Probably not, unless you are short of it, and that is rare. A 2024 review found only three studies good enough to include. The strongest one found no difference between [biotin](/supplements/biotin) and placebo.",
          "Biotin can also cause false lab results. The FDA has described a death after a heart attack test came back falsely low in someone taking a high dose. Tell your doctor that you take it before any blood test.",
        ],
      },
      {
        heading: "Start with iron",
        paragraphs: [
          "A review of 36 studies found that women with hair loss had lower ferritin than women without it. That does not prove that iron will bring hair back, but a low level is worth correcting anyway. Do not take [iron](/supplements/iron) without a test, because too much can harm you. Our guide explains [how to raise ferritin](/guides/how-to-raise-ferritin).",
        ],
      },
      {
        heading: "Do branded hair vitamins work?",
        paragraphs: [
          "They might. In a six-month trial, women who took Nutrafol grew more hairs in a test area than women on placebo. Only 40 women took part. A review of 30 studies in JAMA Dermatology listed Nutrafol, Viviscal, and several others as possibly helpful, and called for larger trials. These mixtures contain many ingredients, so nobody knows which one matters.",
        ],
      },
      {
        heading: "Supplements that can make it worse",
        paragraphs: [
          "Hair loss is one of the most common signs of too much [selenium](/supplements/selenium). In 2008, a supplement with 200 times the labelled amount made 201 people ill. If you take a hair vitamin, a multivitamin, and Brazil nuts, add up the total. The adult limit is 400 mcg a day.",
          "See a doctor soon if your hair falls out in patches, your scalp is painful or scarred, or the loss started suddenly.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do prenatal vitamins make your hair grow?",
        answer:
          "Not by themselves. Hair often looks thicker in pregnancy because of hormones, not the vitamins. Prenatals contain a lot of iron, so do not take one just for hair.",
      },
      {
        question: "Does creatine cause hair loss?",
        answer: "The evidence does not show that it does. We cover the study behind the claim in our creatine and hair loss guide.",
      },
      {
        question: "How long do hair supplements take to work?",
        answer: "Give it at least three months. The Nutrafol trial measured hair at three and six months.",
      },
    ],
    citations: [
      pubmed("39148962", "Biotin for hair loss — review (2024)", "Best trial found no difference from placebo"),
      pubmed("36449274", "Supplements for hair loss — review of 30 studies (2023)", "Several products possibly helpful, larger trials needed"),
      pubmed("29742189", "Nutrafol in women with thinning hair — trial (2018)", "More hairs than placebo in 40 women"),
      pubmed("35415182", "Iron deficiency and hair loss in women — review (2022)", "Lower ferritin in women with hair loss"),
      pubmed("33313047", "Saw palmetto for hair loss — review (2020)", "Small positive studies, high-quality data lacking"),
      ods("Biotin", "Biotin", "False lab results and the FDA warning"),
      ods("Selenium", "Selenium", "Hair loss from excess, the 400 mcg limit, and the 2008 incident"),
    ],
    relatedSupplements: ["biotin", "iron", "saw-palmetto", "zinc", "selenium", "collagen-peptides"],
    relatedGuides: ["how-to-raise-ferritin", "does-creatine-cause-hair-loss", "does-collagen-work"],
  },
  {
    slug: "magnesium-for-kids",
    title: "Is magnesium safe for kids? Doses by age",
    metaTitle: "Magnesium for kids: safe doses by age and what it helps",
    description:
      "The supplement limit is 65 mg a day at ages 1 to 3 and 110 mg at ages 4 to 8. See what magnesium helps, what it does not, and signs of too much.",
    summary:
      "Magnesium from food is safe for healthy children. From supplements, the upper limit is 65 mg a day at ages 1 to 3, 110 mg at ages 4 to 8, and 350 mg from age 9. It works as a laxative, which is why doctors use it for constipation. There is little good evidence that it helps children sleep. Large doses can be dangerous, so ask your child’s doctor first.",
    verdict:
      "Do not start a nightly magnesium gummy for sleep without asking your paediatrician. If you do use one, count the elemental magnesium against the limit for your child’s age, and keep the bottle locked away.",
    evidence: "limited",
    reviewed: "2026-12-24",
    sections: [
      {
        heading: "Chart: magnesium by age",
        paragraphs: [
          "The first number is what a child needs in total, mostly from food. The second is the most that should come from supplements and medicines unless a doctor says otherwise. These are NIH figures. There is no safe supplement amount set for babies under 1.",
        ],
        table: {
          headers: ["Age", "Total needed a day", "Most from supplements"],
          rows: [
            ["1 to 3", "80 mg", "65 mg"],
            ["4 to 8", "130 mg", "110 mg"],
            ["9 to 13", "240 mg", "350 mg"],
            ["14 to 18, girls", "360 mg", "350 mg"],
            ["14 to 18, boys", "410 mg", "350 mg"],
          ],
        },
      },
      {
        heading: "Does your child’s gummy fit under the limit?",
        paragraphs: [
          "Find “magnesium” on the Supplement Facts panel and use the amount for the whole serving. Percentages are the share of the daily supplement limit. A product sold for children can still be over the limit for a toddler.",
          "The limit can look strange, because at ages 4 to 8 it is lower than the total a child needs. The limit counts only supplements and medicines. The total includes food, which does not count toward the limit.",
        ],
        table: {
          headers: ["Magnesium in a serving", "Ages 1 to 3", "Ages 4 to 8", "Ages 9 to 18"],
          rows: [
            ["50 mg", "77%", "45%", "14%"],
            ["85 mg", "Over the limit (131%)", "77%", "24%"],
            ["100 mg", "Over the limit (154%)", "91%", "29%"],
            ["150 mg", "Over the limit (231%)", "Over the limit (136%)", "43%"],
          ],
        },
      },
      {
        heading: "Does it help children sleep?",
        paragraphs: [
          "We did not find a good trial of magnesium by itself for sleep in healthy children. The sleep trials are mostly in adults, and even those are small. A regular bedtime and no screens in the last hour are better first steps. If your child snores, gasps, or is very tired in the day, ask for a check-up.",
        ],
      },
      {
        heading: "What about ADHD, constipation, and headaches?",
        paragraphs: [
          "ADHD: One trial gave 66 children vitamin D and magnesium together, or placebo, for eight weeks. Behaviour scores improved with the supplements. We cannot tell which one helped, and it does not replace treatment.",
          "Constipation: Doctors do use magnesium as a laxative. In a study of 120 children who took it daily, blood levels rose slightly and none had symptoms of too much. The doses were set by a doctor.",
          "Migraine: A 16-week trial in children aged 3 to 17 did not clearly show that magnesium was better than placebo.",
        ],
      },
      {
        heading: "Signs of too much",
        paragraphs: [
          "Diarrhoea and stomach cramps come first. Vomiting, floppy muscles, unusual sleepiness, slow breathing, or confusion are an emergency.",
          "This is rare, but it does happen. A healthy 20-month-old girl became seriously ill after four days of a magnesium laxative, and she recovered. Another child died after unsupervised high doses. If your child swallows a lot, call Poison Control at 1-800-222-1222 in the US, or your local emergency number.",
        ],
      },
      {
        heading: "Who should not take it",
        paragraphs: [
          "Children with kidney disease should not take magnesium unless their specialist says so. It can also block some antibiotics. Our guide to [magnesium with medications](/guides/magnesium-with-medications) shows how far apart to keep them.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can my child take magnesium glycinate?",
        answer:
          "It is a gentler form for the stomach, but the same limits apply. Read the label for elemental magnesium. No trial shows that it is the best form for children.",
      },
      {
        question: "Which foods give kids magnesium?",
        answer:
          "Pumpkin seeds, nut butter, beans, spinach, yoghurt, milk, bananas, and whole grains. Whole nuts and seeds are a choking risk for children under five.",
      },
      {
        question: "Is magnesium safer than melatonin for kids?",
        answer:
          "They have different risks, and neither should be a nightly habit without a doctor’s advice. Magnesium can cause diarrhoea and is dangerous in large doses. Melatonin is a hormone.",
      },
    ],
    citations: [
      ods("Magnesium", "Magnesium", "Needs and supplement limits by age, and signs of toxicity"),
      pubmed("33865361", "Vitamin D and magnesium in children with ADHD — trial (2021)", "Better behaviour scores in 66 children over 8 weeks"),
      pubmed("21390149", "Daily magnesium oxide in children with constipation (2011)", "Slightly higher blood levels and no toxicity in 120 children"),
      pubmed("12786918", "Magnesium for migraine in children — trial (2003)", "Not clearly better than placebo"),
      pubmed("33750439", "Severe magnesium excess in a 20-month-old — case report (2021)", "Serious illness after 4 days of a magnesium laxative"),
      pubmed("10654978", "Fatal magnesium excess in a child — case report (2000)", "Death after unsupervised high doses"),
    ],
    relatedSupplements: ["magnesium-glycinate", "melatonin", "multivitamin"],
    relatedGuides: ["which-magnesium", "magnesium-with-medications", "how-much-melatonin"],
  },
  {
    slug: "do-fiber-gummies-work",
    title: "Do fiber gummies work?",
    metaTitle: "Do fiber gummies work? For constipation and more",
    description:
      "Most fiber gummies use inulin or a similar fibre. It feeds gut bacteria, but psyllium has better evidence for constipation and cholesterol.",
    summary:
      "They add some fibre, but they are not the best tool for constipation. Most gummies use inulin, chicory root, or polydextrose, because these fibres do not form a gel. A review of over-the-counter treatments found moderate evidence for psyllium and not enough for inulin or polydextrose. Gummies also give you only a few grams a serving, and inulin can cause gas.",
    verdict:
      "Choose psyllium powder or capsules if you want help with constipation or cholesterol. Buy gummies only if you will not take anything else, and treat them as a small extra on top of beans, fruit, and whole grains.",
    evidence: "moderate",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "Chart: the fibre on the label",
        paragraphs: ["Turn the bottle around and find the type of fibre. It matters more than the brand."],
        table: {
          headers: ["Fibre", "Usually found in", "Constipation", "Cholesterol"],
          rows: [
            ["Inulin or chicory root", "Gummies, bars", "Mixed evidence", "No clear benefit"],
            ["Polydextrose", "Gummies", "Not enough evidence", "No clear benefit"],
            ["Wheat dextrin", "Clear powders", "May not help", "No clear benefit"],
            ["Psyllium", "Powder, capsules", "Moderate evidence", "Lowers it"],
            ["PEG 3350 (a laxative, not fibre)", "Powder", "Good evidence", "No effect"],
          ],
        },
      },
      {
        heading: "Will gummies help you go?",
        paragraphs: [
          "They might help a little. A review of five trials with 252 people found that inulin made people go slightly more often and made stools softer. It did not help pain or bloating. A larger 2021 review of over-the-counter products still rated the evidence for inulin and polydextrose as insufficient.",
          "[Psyllium](/supplements/psyllium) holds water and stays mostly whole, so it makes stools soft and bulky. Some widely quoted papers on this were written by a scientist who worked for the company that makes Metamucil, but the 2021 review also ranked psyllium higher.",
        ],
      },
      {
        heading: "How much fibre is in a gummy?",
        paragraphs: [
          "Many brands give about 3 to 5 g in a serving of two or three gummies. Adults need roughly 25 to 38 g a day, and most Americans eat about 15 g. A cup of cooked lentils has about 15 g by itself. Check for added sugar or sugar alcohols too, because sugar alcohols can cause diarrhoea.",
        ],
      },
      {
        heading: "Gas, bloating, and medicine",
        paragraphs: [
          "Your gut bacteria ferment inulin quickly, and that makes gas. In one trial, healthy adults handled up to 10 g of ordinary inulin or 5 g of the shorter type fairly well. If you have IBS, you may react to less. Start with half a serving and drink plenty of water.",
          "Take medicines at a different time from thick fibres such as psyllium. See a doctor if constipation is new, lasts more than three weeks, or comes with blood, weight loss, or severe pain.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you eat fiber gummies every day?",
        answer: "Yes, most adults can. Stay within the serving size, because extra gummies mean more gas and more sugar.",
      },
      {
        question: "Do fiber gummies help you lose weight?",
        answer:
          "There is no good evidence that gummies do. Psyllium taken before meals has been linked to modest weight loss in trials of people with overweight.",
      },
      {
        question: "Are fiber gummies OK for kids?",
        answer:
          "Ask a paediatrician first. Fruit, beans, and water usually work better, and children can mistake gummies for sweets.",
      },
    ],
    citations: [
      pubmed("33767108", "Over-the-counter constipation treatments — review (2021)", "Moderate evidence for psyllium, insufficient for inulin and polydextrose"),
      pubmed("25208775", "Inulin for constipation — review of 5 trials (2014)", "Small rise in frequency and softer stools"),
      pubmed("27863994", "How soluble and insoluble fibres work — review (2017)", "Gel-forming fibres lower cholesterol, others do not"),
      pubmed("20497775", "Stomach tolerance of inulin — trial (2010)", "Up to 10 g of native inulin was well tolerated"),
      pubmed("25972619", "Choosing a fibre supplement — review (2015)", "Average US intake of 15 g a day"),
      pubmed("37163454", "Psyllium and weight loss — review (2023)", "Modest weight loss in people with overweight"),
    ],
    relatedSupplements: ["psyllium", "prebiotics", "probiotics"],
    relatedGuides: ["metamucil-vs-benefiber-vs-miralax", "supplements-on-glp-1"],
  },
  {
    slug: "aged-garlic-extract-benefits",
    title: "Does aged garlic extract lower blood pressure?",
    metaTitle: "Aged garlic extract: blood pressure, dose, safety",
    description:
      "Aged garlic lowered the top blood pressure number by about 4 points in people with high blood pressure. See the dose, how it compares, and blood thinner advice.",
    summary:
      "Yes, modestly. A 2024 review of nine trials found that aged garlic extract lowered the top blood pressure number by about 4 points and the bottom number by about 1.4 in people with high blood pressure. Garlic also lowers cholesterol slightly. That is less than most medicines do, and garlic has not been shown to prevent heart attacks. Ask your doctor first if you take a blood thinner.",
    verdict:
      "It is one of the better-studied herbal options for mildly high blood pressure. Use it alongside treatment and not in place of it. Check your blood pressure at home for three months to see if it does anything for you.",
    evidence: "moderate",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "Chart: what garlic does",
        paragraphs: ["These are average changes compared with placebo or a control group."],
        table: {
          headers: ["Measure", "Average change", "Source"],
          rows: [
            ["Top blood pressure number", "About 4 points lower", "Aged garlic, 9 trials, high blood pressure"],
            ["Bottom blood pressure number", "About 1.4 points lower", "Aged garlic, 9 trials, high blood pressure"],
            ["LDL cholesterol", "About 6 mg/dL lower", "All types of garlic"],
            ["Fasting blood sugar", "About 3 mg/dL lower", "All types of garlic"],
            ["Heart attacks and strokes", "Not known", "No large trials"],
          ],
        },
      },
      {
        heading: "How much should you take?",
        paragraphs: [
          "The studies do not agree. The 2024 review found a clear effect only above 1,200 mg of extract a day. In a 12-week trial of 79 people, though, 480 mg a day lowered the top number by about 12 points, and 960 mg did not do better. That trial was small, so do not expect 12 points.",
          "Follow the product’s dose and look for the amount of S-allylcysteine, the compound that aged garlic is measured by.",
        ],
      },
      {
        heading: "Aged, fresh, or ordinary garlic pills?",
        paragraphs: [
          "Aged extract is soaked for many months. This removes most of the strong smell and the harsh compound called allicin. It causes less stomach burning and less garlic breath. Reviews that mix all types of [garlic](/supplements/garlic-extract) find a similar drop of about 4 points. No large trial has shown that one type is best.",
        ],
      },
      {
        heading: "Can it clear plaque from arteries?",
        paragraphs: [
          "That claim goes too far. In a one-year trial of 55 people with metabolic syndrome, one soft type of plaque shrank slightly with 2,400 mg a day. Total plaque did not change significantly. The study did not test whether people had fewer heart attacks.",
        ],
      },
      {
        heading: "Side effects and blood thinners",
        paragraphs: [
          "Garlic can cause gas, nausea, and body odour. It may also increase bleeding. A trial of aged garlic in people on warfarin found no extra bleeding over 12 weeks, but it had only 48 people and they were watched closely. Do not start it with a blood thinner or daily aspirin until you have asked your doctor, and tell your surgeon that you take it.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does aged garlic take to work?",
        answer: "Most blood pressure trials lasted about 12 weeks. If your home readings have not changed by then, stop.",
      },
      {
        question: "Can I take it with blood pressure medicine?",
        answer:
          "Many people in the trials did. Tell your doctor, check your readings, and watch for dizziness when you stand up.",
      },
      {
        question: "What is aged garlic good for in men?",
        answer: "The same things as in women. There is no good evidence that it raises testosterone or improves erections.",
      },
    ],
    citations: [
      pubmed("39437887", "Aged garlic extract and blood pressure — review of 9 trials (2024)", "4.03 systolic and 1.44 diastolic lower"),
      pubmed("23169470", "Aged garlic extract at three doses — trial (2013)", "11.8 points lower with two capsules, 480 mg"),
      pubmed("40580481", "Garlic and heart risk factors — review (2026)", "Small drops in LDL, blood sugar, and blood pressure"),
      pubmed("26764322", "Aged garlic and coronary plaque — trial (2016)", "One type of plaque shrank, total plaque did not change significantly"),
      pubmed("16484565", "Aged garlic with warfarin — trial (2006)", "No extra bleeding in 48 closely monitored patients"),
      { label: "NCCIH — Garlic", url: "https://www.nccih.nih.gov/health/garlic", supports: "Side effects and bleeding risk" },
    ],
    relatedSupplements: ["garlic-extract", "beetroot-nitrate", "coq10", "potassium"],
    relatedGuides: ["supplements-to-stop-before-surgery", "black-seed-oil-benefits-and-side-effects"],
  },
  {
    slug: "ceylon-cinnamon-vs-cassia",
    title: "Ceylon vs. cassia cinnamon: which is better to take?",
    metaTitle: "Ceylon vs cassia cinnamon: safety and blood sugar",
    description:
      "Ceylon cinnamon has only traces of coumarin, which can harm the liver in high doses. Cassia has more research for blood sugar. See the chart and lead warning.",
    summary:
      "Ceylon is the safer choice if you take cinnamon every day, because it has only traces of coumarin, a compound that can harm the liver. Cassia, the ordinary supermarket kind, can contain a lot. Cinnamon may lower fasting blood sugar in type 2 diabetes, but the trials are very mixed. The FDA has also found lead in some ground cinnamon brands, so check its list.",
    verdict:
      "Use either kind in cooking. For a daily capsule, choose Ceylon (Cinnamomum verum or zeylanicum) from a brand that tests for lead. Keep taking your diabetes medicine, and tell your doctor, because your blood sugar could drop.",
    evidence: "limited",
    reviewed: "2026-12-24",
    sections: [
      {
        heading: "Chart: the two kinds",
        paragraphs: ["If the label says only “cinnamon”, assume it is cassia."],
        table: {
          headers: ["", "Ceylon", "Cassia"],
          rows: [
            ["Other names", "True cinnamon, C. verum, C. zeylanicum", "Chinese, Saigon, or Indonesian cinnamon"],
            ["Coumarin", "Trace", "Can be high"],
            ["Daily capsule", "Better choice", "Avoid large doses for long"],
            ["Blood sugar research", "A few trials, some recent and positive", "More trials, mixed results"],
            ["Price", "Higher", "Lower"],
          ],
        },
      },
      {
        heading: "Does cinnamon lower blood sugar?",
        paragraphs: [
          "Perhaps. A review of 24 trials in people with type 2 diabetes found lower fasting blood sugar and lower A1C. An older review of 10 trials found lower fasting sugar but no significant change in A1C. The trials differ so much that nobody can promise you a number. NCCIH says research does not clearly support cinnamon for any health condition.",
          "Ceylon has fewer trials. A 2025 trial of 210 people with type 2 diabetes reported better fasting sugar and A1C after four months of extract. An earlier test of a single 6 g dose found no effect.",
        ],
      },
      {
        heading: "How much coumarin is too much?",
        paragraphs: [
          "European safety experts set a daily limit of 0.1 mg of coumarin for each kilogram you weigh. That is about 7 mg for a 70 kg (154 lb) adult. Some people are more sensitive than others.",
          "ConsumerLab measured 8.5 to 15.5 mg of coumarin in a teaspoon (2.5 g) of the cassia brands it tested. The chart turns that into teaspoons for your weight. The limit is for eating it every day, so one large helping is not a reason to panic. Cassia varies a lot, even within one tree, so treat these as rough amounts.",
          "In one report, a 73-year-old woman developed hepatitis about a week after she added cinnamon capsules to her statin. Avoid cassia supplements if you have liver disease or take medicine that can affect your liver.",
        ],
        table: {
          headers: ["Body weight", "Coumarin limit a day", "Cassia that reaches it"],
          rows: [
            ["15 kg (33 lb) child", "1.5 mg", "About 1/10 to 1/6 teaspoon"],
            ["25 kg (55 lb) child", "2.5 mg", "About 1/6 to 1/4 teaspoon"],
            ["50 kg (110 lb)", "5 mg", "About 1/3 to 1/2 teaspoon"],
            ["70 kg (154 lb)", "7 mg", "About 1/2 to 3/4 teaspoon"],
            ["90 kg (198 lb)", "9 mg", "About 1/2 to 1 teaspoon"],
          ],
        },
      },
      {
        heading: "The lead warning",
        paragraphs: [
          "The FDA has been warning about lead in ground cinnamon since 2024. Its list had 23 entries when it was updated on 14 December 2026, and the FDA says to throw those products away. The list covers spice jars and not capsules, but capsules are made from the same bark. Being Ceylon or organic does not make cinnamon lead-free. This matters most for young children and in pregnancy.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I take cinnamon with berberine?",
        answer:
          "Many products combine them. Both may lower blood sugar, so be careful if you also take diabetes medicine. No good trial shows that the pair works better than berberine alone.",
      },
      {
        question: "Does cinnamon help you lose weight?",
        answer: "Not in any reliable way. NCCIH says the evidence for weight loss is unclear.",
      },
      {
        question: "Is Ceylon cinnamon safe in pregnancy?",
        answer: "Food amounts appear to be safe. NCCIH says larger amounts of Ceylon cinnamon are considered unsafe in pregnancy.",
      },
    ],
    citations: [
      pubmed("37818728", "Cinnamon in type 2 diabetes — review of 24 trials (2024)", "Lower fasting sugar and A1C"),
      pubmed("24019277", "Cinnamon in type 2 diabetes — review of 10 trials (2013)", "Lower fasting sugar, no significant change in A1C"),
      pubmed("41412108", "Ceylon cinnamon extract in type 2 diabetes — trial (2025)", "Better fasting sugar and A1C over 4 months"),
      pubmed("21929834", "One dose of Ceylon cinnamon — trial (2012)", "No effect on sugar after a glucose drink"),
      pubmed("20024932", "Coumarin risk assessment (2010)", "Daily limit of 0.1 mg per kg of body weight"),
      pubmed("20853872", "Coumarin in cassia bark (2010)", "Levels vary widely, even within one tree"),
      pubmed("23627682", "Coumarin in US cinnamon foods and supplements (2013)", "Only traces in Ceylon; substantial amounts in cassia"),
      { label: "ConsumerLab — Cinnamon and coumarin", url: "https://www.consumerlab.com/answers/cinnamon-coumarin-liver-danger/cinnamon-liver-danger/", supports: "8.5 to 15.5 mg in a teaspoon of cassia" },
      pubmed("25923145", "Hepatitis with cinnamon and a statin — case report (2015)", "One case in a 73-year-old woman"),
      { label: "NCCIH — Cinnamon", url: "https://www.nccih.nih.gov/health/cinnamon", supports: "Effectiveness, coumarin, and pregnancy" },
      { label: "FDA — Ground cinnamon and lead alert", url: "https://www.fda.gov/food/alerts-advisories-safety-information/more-ground-cinnamon-products-added-fda-public-health-alert-due-presence-elevated-levels-lead", supports: "List of products with elevated lead, updated 14 December 2026" },
    ],
    relatedSupplements: ["berberine", "chromium", "alpha-lipoic-acid", "apple-cider-vinegar"],
    relatedGuides: ["berberine-for-blood-sugar", "supplements-not-to-take-together"],
  },
  {
    slug: "creatine-for-brain-health",
    title: "Does creatine help your brain?",
    metaTitle: "Creatine for brain health: dose and evidence",
    description:
      "Creatine may help memory a little, mostly in older adults and after a bad night’s sleep. See the doses used in trials and what the largest study found.",
    summary:
      "It might help a little. A review of trials found better memory in healthy adults, mainly in people aged 66 to 76. The largest single trial gave 123 adults 5 g a day for six weeks and found a small effect at best. One large dose helped people think faster during a night without sleep. Creatine has not been shown to prevent or treat dementia.",
    verdict:
      "If you already take 3 to 5 g a day for your muscles, a small brain benefit may come with it. We would not take 20 g a day for thinking until larger trials are done.",
    evidence: "limited",
    reviewed: "2026-12-24",
    sections: [
      {
        heading: "Chart: doses tested for the brain",
        paragraphs: ["Your brain takes up creatine more slowly than muscle does, so some researchers think that it needs more. That is not settled."],
        table: {
          headers: ["Who", "Dose", "Result"],
          rows: [
            ["123 healthy adults", "5 g a day for 6 weeks", "Small effect at best"],
            ["30 healthy young adults", "10 g or 20 g a day for 6 weeks", "No improvement at either dose"],
            ["Older adults, 66 to 76", "Various doses in several trials", "Better memory scores"],
            ["Adults kept awake for 21 hours", "One dose of 0.35 g per kg (about 25 g at 70 kg)", "Faster thinking for several hours"],
            ["20 people with Alzheimer’s disease", "20 g a day for 8 weeks", "Brain creatine up 11%. No placebo group"],
          ],
        },
      },
      {
        heading: "Is 10 or 20 g better than 5 g?",
        paragraphs: [
          "Nobody has shown that it is. You will often read that the brain needs 10 to 20 g a day. One trial tested that directly in 30 healthy young adults. They took 10 g, 20 g, or a placebo for six weeks, and neither dose improved memory, attention, or processing speed.",
          "That trial had only about ten people in each group, so it could miss a small effect. It also says nothing about older adults. But it is a good reason not to pay for four times as much powder.",
        ],
      },
      {
        heading: "Does it improve memory?",
        paragraphs: [
          "A 2023 review combined eight trials and found a small improvement in memory. Older adults improved the most. People aged 11 to 31 did not improve. A 2024 review also found a benefit for memory, but not for overall thinking. That second review has since had a correction and a critical commentary, so do not rely on it alone.",
        ],
      },
      {
        heading: "Creatine after a bad night",
        paragraphs: [
          "This is the most interesting result. Researchers kept people awake and gave them one large dose or a placebo. The creatine group did better on thinking tests and processed information faster. A single dose that size can upset your stomach. It also does not make it safe to drive when you are exhausted.",
        ],
      },
      {
        heading: "What about dementia and depression?",
        paragraphs: [
          "The Alzheimer’s study was designed to see whether people could manage the dose. Test scores rose, but there was no comparison group, and people often do better when they repeat a test. A 2026 review said the findings in depression, brain injury, and Alzheimer’s disease are early and inconsistent. Do not stop any treatment for creatine.",
        ],
      },
      {
        heading: "Safety",
        paragraphs: [
          "Creatine monohydrate is one of the best-studied supplements for healthy adults at 3 to 5 g a day. In the 123-person trial, people reported side effects more often with creatine than with placebo. If you have kidney disease, ask your doctor. It can also raise a blood test called creatinine without harming your kidneys, and [this guide](/guides/creatine-and-kidney-tests) explains why.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much creatine should I take for my brain?",
        answer:
          "There is no proven dose. Most people should stay at 3 to 5 g a day, which has the best safety record.",
      },
      {
        question: "Do vegetarians benefit more?",
        answer:
          "It seems logical, because creatine comes from meat and fish. But the largest trial included vegetarians and meat eaters, and vegetarians did not benefit more.",
      },
      {
        question: "Does creatine help with brain fog?",
        answer:
          "Nobody has shown that it does. Brain fog can come from poor sleep, low iron, thyroid problems, medicines, or menopause, so look for the cause first.",
      },
    ],
    citations: [
      pubmed("37968687", "Creatine and thinking — trial of 123 adults (2023)", "Small effect at best, more side effects than placebo"),
      pubmed("37759877", "Creatine at 10 g or 20 g a day and thinking — trial (2023)", "No improvement at either dose in 30 young adults"),
      pubmed("35984306", "Creatine and memory — review (2023)", "Better memory, mainly at ages 66 to 76"),
      pubmed("39070254", "Creatine and thinking in adults — review (2024)", "Memory improved, overall thinking did not"),
      pubmed("38418482", "One dose of creatine during sleep loss — trial (2024)", "Better performance and processing speed"),
      pubmed("40395689", "Creatine in Alzheimer’s disease — pilot study (2025)", "Brain creatine up 11%, no placebo group"),
      pubmed("41556609", "Creatine and the brain — review (2026)", "Clinical findings are preliminary and inconsistent"),
    ],
    relatedSupplements: ["creatine", "lions-mane", "caffeine", "bacopa"],
    relatedGuides: ["creatine-and-kidney-tests", "creatine-for-women", "creatine-gummies-vs-powder"],
  },
  {
    slug: "how-to-raise-ferritin",
    title: "How to raise ferritin, and how long it takes",
    metaTitle: "How to raise ferritin and how long it takes",
    description:
      "In one trial, women with low ferritin went from 30 or less to about 44 in 90 days on 100 mg of iron. Every-other-day doses caused fewer side effects.",
    summary:
      "Ferritin shows how much iron your body has stored. Iron pills raise it over months, not days. In a trial of 150 young women who started at 30 µg/L or lower, 100 mg of iron a day brought the middle value to about 44 in 90 days. Taking the same pills every other day took twice as long, reached the same level, and caused fewer stomach problems.",
    verdict:
      "Ask your doctor what caused the low result, then ask whether one iron dose every other morning would suit you. Test again after about three months. Do not take iron without a blood test.",
    evidence: "moderate",
    reviewed: "2026-12-23",
    sections: [
      {
        heading: "Chart: how long each step takes",
        paragraphs: ["These times come from studies of iron pills. Heavy periods or poor absorption will slow you down."],
        table: {
          headers: ["What changes", "When"],
          rows: [
            ["Haemoglobin starts to rise, if you are anaemic", "About 10 days"],
            ["Tiredness, if ferritin was 50 or lower", "About 4 weeks in one trial"],
            ["Ferritin from 30 or less to about 44", "About 90 days of daily iron"],
            ["Hair shedding", "Several months, if iron was the cause"],
          ],
        },
      },
      {
        heading: "Every day or every other day?",
        paragraphs: [
          "One iron pill raises a hormone called hepcidin for about a day, and hepcidin blocks the next dose. In a study of women with low iron, they absorbed 22 percent of each dose on alternate days and 16 percent on consecutive days.",
          "The 150-woman trial then tested what that means in real life. Both groups took the same total amount. Ferritin ended up the same, but stomach side effects were more common with daily pills. If you are anaemic, pregnant, or need a fast result, your doctor may still want you to take it daily.",
        ],
      },
      {
        heading: "How to absorb more",
        paragraphs: [
          "Take [iron](/supplements/iron) in the morning, in one dose, with water or something that contains vitamin C. Keep it away from coffee, tea, and calcium. If it makes you feel sick, a little food is better than giving up. Our guide to [iron forms](/guides/iron-forms-compared) covers gentler types such as bisglycinate.",
          "Take levothyroxine at least 4 hours apart from iron. Iron can also reduce levodopa, and acid-reducing medicines can reduce iron.",
        ],
      },
      {
        heading: "What ferritin level is low?",
        paragraphs: [
          "Labs disagree. Many print a lower limit of 10 to 15 µg/L, while many researchers use 30. In a trial of tired women who were not anaemic, iron helped only those with ferritin of 50 or lower. Infection and inflammation can push ferritin up, so a normal result does not always rule out low iron.",
        ],
      },
      {
        heading: "Find the reason",
        paragraphs: [
          "Heavy periods, pregnancy, blood donation, and a diet low in iron are common causes. Coeliac disease and slow bleeding in the gut are others. Men and women past menopause with low ferritin should always see a doctor, because it can be the first sign of bleeding.",
          "Keep iron locked away. Iron overdose is a leading cause of fatal poisoning in children under six. Do not take iron if you have haemochromatosis.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I raise ferritin with food alone?",
        answer:
          "Sometimes, if it is only slightly low. Meat, fish, lentils, and fortified cereal help, but pills are much faster when your level is clearly low.",
      },
      {
        question: "Why is my ferritin not going up?",
        answer:
          "Common reasons are heavy periods, missed doses, coffee or calcium with the pill, acid-reducing medicine, and coeliac disease. Tell your doctor if it has not moved after three months.",
      },
      {
        question: "What is a ferritin supplement?",
        answer:
          "Usually it is iron with another name on the front. Some products contain ferritin from plants. Check the label for the amount of elemental iron.",
      },
    ],
    citations: [
      pubmed("38021373", "Daily and alternate-day iron — trial of 150 women (2023)", "Same ferritin at equal total doses, fewer side effects on alternate days"),
      pubmed("29032957", "Iron absorption on alternate days — trials (2017)", "21.8% absorbed compared with 16.3%"),
      pubmed("31413088", "Alternate-day iron in women with anaemia (2020)", "Hepcidin rises for about 24 hours after a dose"),
      pubmed("12763985", "Iron for tired women without anaemia — trial (2003)", "Benefit only with ferritin of 50 or lower"),
      pubmed("41277915", "Early response to oral iron in anaemia (2025)", "Haemoglobin up 0.5 g/dL by about day 10"),
      ods("Iron", "Iron", "Medicine interactions, absorption, and the child poisoning warning"),
    ],
    relatedSupplements: ["iron", "vitamin-c", "vitamin-b12", "folate"],
    relatedGuides: ["iron-forms-compared", "supplements-for-hair-growth", "how-long-supplements-take-to-work"],
  },
  {
    slug: "is-magnesium-l-threonate-worth-it",
    title: "Is magnesium L-threonate worth it?",
    metaTitle: "Is magnesium L-threonate worth it? Sleep and memory",
    description:
      "Magnesium L-threonate has a few small trials for sleep and memory. None compared it with cheaper magnesium. See what they found and who might try it.",
    summary:
      "For most people, no. Magnesium L-threonate, often sold as Magtein, has a few small trials that suggest a benefit for thinking, and mixed results for sleep. None of them compared it with a cheaper form such as glycinate, so nobody knows if the extra cost buys you anything. It also contains little magnesium for its size, so it is a poor choice if you are simply low in magnesium.",
    verdict:
      "Start with glycinate for sleep or a low intake. Try L-threonate only if memory is your main goal, the price does not bother you, and you will stop after two or three months if you notice nothing.",
    evidence: "limited",
    reviewed: "2026-12-24",
    sections: [
      {
        heading: "Chart: what the trials found",
        paragraphs: ["All of these used a placebo, and all tested the branded ingredient or a formula made with it. All four also had a link to a company with an interest in the result. That does not make them wrong, but we did not find an independent repeat."],
        table: {
          headers: ["Trial", "Sleep", "Thinking", "Company link"],
          rows: [
            ["80 adults with poor sleep, 1 g a day, 3 weeks (2024)", "Better deep and REM scores on a ring", "Better self-rated alertness", "Three authors worked for a supplier"],
            ["Adults unhappy with their sleep, 6 weeks (2025)", "No difference on the ring. One of several questionnaires improved", "Better overall score", "Paid for by Threotech, which helped design it"],
            ["109 adults, mixed formula, 30 days (2022)", "Not reported", "Better memory scores", "Paid for by Wuxi Magtein Bioscience"],
            ["44 adults aged 50 to 70 with weaker thinking, 12 weeks (2016)", "Could not tell. Placebo helped too much", "Better overall score", "Several authors worked for Neurocentria"],
          ],
        },
      },
      {
        heading: "Does it help you sleep?",
        paragraphs: [
          "The two newest trials disagree. Both used the same sleep-tracking ring. The 2024 trial found better deep and REM sleep scores. The 2025 trial found no difference in sleep on the ring, although resting heart rate fell slightly. Both papers have since had a published correction.",
          "If sleep is your goal, compare the options in our [sleep supplement guide](/guides/best-supplements-for-sleep) first.",
        ],
      },
      {
        heading: "Does it help memory?",
        paragraphs: [
          "The thinking results are more consistent, but the studies are short and small. The 2022 trial used a formula that also contained [phosphatidylserine](/supplements/phosphatidylserine) and vitamins C and D, so the magnesium may not deserve the credit. Nobody has shown that it prevents dementia.",
          "The claim that it is the only form to reach the brain comes mainly from animal research.",
        ],
      },
      {
        heading: "Check the elemental magnesium",
        paragraphs: [
          "A 2,000 mg serving of L-threonate usually contains only about 144 mg of actual magnesium. The rest is threonate. Glycinate gives you more magnesium for less money. One price comparison put 300 mg of actual magnesium at about $0.50 as glycinate and just over $2 as L-threonate. The adult limit from supplements is 350 mg a day, so count both if you take two forms.",
        ],
      },
      {
        heading: "Side effects",
        paragraphs: [
          "People tolerated it well in the trials. Avoid it if you have kidney disease unless your doctor agrees. It can block some antibiotics, thyroid medicine, and bone medicine, just like other forms. See [magnesium with medications](/guides/magnesium-with-medications) for the timing.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is L-threonate better than glycinate?",
        answer:
          "No trial has compared them for sleep or memory. Glycinate is cheaper and gives you more elemental magnesium.",
      },
      {
        question: "Can I take L-threonate and glycinate together?",
        answer:
          "You can, if the elemental magnesium from both stays at 350 mg a day or less. More than that can cause diarrhoea.",
      },
      {
        question: "How long does it take to work?",
        answer: "The trials lasted three to twelve weeks. If nothing has changed after that, it is not worth the money.",
      },
    ],
    citations: [
      pubmed("39252819", "Magnesium L-threonate and sleep — trial (2024)", "Better ring scores in 80 adults over 21 days"),
      pubmed("41601871", "Magnesium L-threonate, thinking, and sleep — trial (2025)", "Better thinking score, no difference in sleep on the ring"),
      pubmed("36558392", "Magnesium L-threonate formula and memory — trial (2022)", "Better memory scores with a mixed formula in 109 adults"),
      pubmed("26519439", "MMFS-01 in older adults — trial (2016)", "Better thinking score, sleep effect unclear"),
      { label: "Verified Supplement Data — L-threonate vs glycinate", url: "https://www.verifiedsupplementdata.com/magnesium/threonate-vs-glycinate/", supports: "Price for 300 mg of elemental magnesium" },
      ods("Magnesium", "Magnesium", "350 mg supplement limit and medicine interactions"),
    ],
    relatedSupplements: ["magnesium-glycinate", "l-theanine", "phosphatidylserine", "melatonin"],
    relatedGuides: ["which-magnesium", "best-supplements-for-sleep", "magnesium-with-medications"],
  },
];

export const BY_GUIDE: Record<string, Guide> = Object.fromEntries(
  GUIDES.map((g) => [g.slug, g]),
);
