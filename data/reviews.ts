import type { Citation, Review } from "@/lib/types";

/**
 * Reviews of branded products. These pages name real companies, so every
 * statement about a product must match a listed source. Say "we found no
 * trial" rather than "there is no trial", and date every price.
 */
const CHECKED = "2026-12-26";

const pubmed = (id: string, label: string, supports: string): Citation => ({
  label,
  url: `https://pubmed.ncbi.nlm.nih.gov/${id}/`,
  supports,
});

const TURMERIC_LIVER = pubmed(
  "36252717",
  "Turmeric liver injury — Drug-Induced Liver Injury Network (2023)",
  "Ten US cases, five hospital stays and one death; three of the seven products tested contained black pepper",
);

const CURCUMIN_COCHRANE = pubmed(
  "43051256",
  "Cochrane — turmeric for osteoarthritis (2026)",
  "Knee pain 0.72 points lower than placebo on a 10-point scale, below the 1.5 points counted as meaningful; no hip trials",
);

export const REVIEWS: Review[] = [
  {
    slug: "omega-xl",
    product: "OmegaXL",
    company: "Great HealthWorks",
    title: "Does Omega XL work for joint pain?",
    metaTitle: "Does Omega XL work? Trials, omega-3s and cost",
    description:
      "The mussel oil in Omega XL beat placebo for knee pain in one trial of 80 people. See who paid for it, how little omega-3 it has, and what month two costs.",
    summary:
      "It might help knee pain a little, but the proof is thin. In one trial of 80 people, the type of mussel oil in Omega XL eased knee pain more than a placebo. A company behind that oil helped pay for the study, and we found no large independent trial that confirms it.",
    verdict:
      "There are real trials behind the oil in Omega XL, which is a good sign. But the two that matter most were small and partly paid for by a company behind the oil. If you try it, give it about two months, check the price of the second order first, and stop if nothing changes. Do not take it if you are allergic to shellfish.",
    evidence: "limited",
    gradeFor: "easing joint pain",
    reviewed: CHECKED,
    facts: [
      ["Serving", "2 softgels, with 300 mg of an oil blend"],
      ["Main ingredient", "Green-lipped mussel oil (PCSO-524)"],
      ["Also contains", "Olive oil and vitamin E"],
      ["Allergy", "Shellfish"],
      ["Price", "$49.95 first order, then monthly auto-ship"],
    ],
    sections: [
      {
        heading: "What is in Omega XL?",
        paragraphs: [
          "Two softgels contain 300 mg of a blend: oil from New Zealand green-lipped mussels, olive oil, and vitamin E. The label does not say how much of the blend is mussel oil.",
          "A published trial does describe capsules of the same branded extract, PCSO-524. Each 150 mg capsule had 50 mg of mussel oil and about 100 mg of olive oil, and 8.6 percent of the capsule was EPA and DHA, the two main omega-3s. If Omega XL is made the same way, a 300 mg serving has about 26 mg of EPA and DHA. The company’s own comparison uses standard fish oil that is 30 percent EPA and DHA, so one 1,000 mg capsule of that has about 300 mg.",
        ],
      },
      {
        heading: "Does Omega XL work?",
        paragraphs: [
          "The best evidence is a six-month trial in Hong Kong. Eighty people with knee arthritis took Lyprinol, another brand of this mussel oil, or capsules of olive oil. They took four capsules a day for two months and then two. Both groups improved, but the Lyprinol group had more pain relief. Scores for physical function were not clearly different.",
          "A later trial of 50 people found that PCSO-524 beat fish oil over 12 weeks. It had no placebo group, and it used 1,200 mg a day, which is four times one Omega XL serving. Pharmalink, a company that supplied the capsules, helped pay for both trials.",
          "Not every trial agrees. In New Zealand, 80 people with moderate to severe hip or knee arthritis took a different green-lipped mussel extract or a placebo for 12 weeks, and pain was no different between the groups. A 2021 review combined five trials and found a moderate improvement in pain, but said that the evidence was limited by the number and quality of the studies.",
        ],
        table: {
          headers: ["Study", "Daily amount", "Result for pain"],
          rows: [
            ["Hong Kong, 80 people, 6 months", "4 capsules, then 2 after two months", "Better than olive oil"],
            ["Poland, 50 people, 12 weeks", "1,200 mg", "Better than a small dose of fish oil"],
            ["New Zealand, 80 people, 12 weeks", "600 mg of a different mussel extract", "No better than placebo"],
          ],
        },
      },
      {
        heading: "Is it better than fish oil?",
        paragraphs: [
          "That has not been shown for the amounts of fish oil that people usually take. In the trial that compared them, the fish oil group also took only 1,200 mg of oil a day, which is a small dose. [Fish oil](/supplements/fish-oil) is not a proven fix for worn joints either: a 2017 review of marine oils found no clear benefit in osteoarthritis.",
          "In 2015 an advertising industry review body, the National Advertising Division, looked at Omega XL’s ads. It found reasonable support for several claims, including decades of joint pain research. It recommended that the company drop or change others, including “no known drug interactions.” The company disagreed with some of this but said that it would take the advice into account. In 2021 the FDA sent the company a warning letter about statements on its website that the agency considered drug claims, according to ConsumerLab.",
        ],
      },
      {
        heading: "Side effects and who should skip it",
        paragraphs: [
          "Green-lipped mussel is a shellfish, so skip Omega XL if you have a shellfish allergy. Trials have generally reported few side effects. There is one published case of acute hepatitis in a 76-year-old woman who was taking Lyprinol, another brand of this mussel oil. One case does not show how common that is.",
          "If you take a blood thinner or have surgery planned, ask your pharmacist or doctor first.",
        ],
      },
      {
        heading: "What Omega XL costs",
        paragraphs: [
          "On 26 December 2026 the company’s website offered one bottle plus two free for $49.95. The small print says that the discount is for the first order only and comes with a monthly auto-ship subscription, and that later orders can have different prices and quantities. Check the price of the second order before you pay for the first one.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does Omega XL really work for joint pain?",
        answer:
          "It may help some people a little. The same type of mussel oil eased knee pain more than a placebo in a six-month trial of 80 people. That trial was partly paid for by a company behind the oil, and a trial of a different mussel extract found no pain benefit.",
      },
      {
        question: "How much omega-3 is in Omega XL?",
        answer:
          "The label does not give the EPA and DHA amounts. Based on the make-up of the capsules in a published trial, we estimate about 26 mg in a 300 mg serving. A standard 1,000 mg fish oil capsule has about 300 mg.",
      },
      {
        question: "Can I take Omega XL if I am allergic to shellfish?",
        answer: "No. Its main ingredient is oil from green-lipped mussels, which are shellfish.",
      },
      {
        question: "Does Omega XL help hip pain?",
        answer:
          "We found no trial of Omega XL itself for hip pain. A different green-lipped mussel extract was tested in people with hip or knee arthritis, and their pain was no better than with a placebo after 12 weeks.",
      },
    ],
    citations: [
      { label: "OmegaXL — company website", url: "https://www.omegaxl.com", supports: "Price, auto-ship terms and the fish oil comparison, read 26 December 2026" },
      { label: "OmegaXL label amounts — HelloPharmacist", url: "https://hellopharmacist.com/drug-supplement-interactions/supplements/omegaxl-by-great-healthworks-130372", supports: "300 mg blend in 2 softgels; mussel oil amount not listed" },
      { label: "OmegaXL review — WellnessVerge", url: "https://www.wellnessverge.com/omegaxl-review", supports: "The blend is mussel oil, olive oil and vitamin E, with no EPA or DHA amounts on the label" },
      pubmed("23739042", "PCSO-524 versus fish oil in osteoarthritis (2013)", "1,200 mg a day for 12 weeks, no placebo group, partly funded by Pharmalink; also gives the capsule contents"),
      { label: "Lyprinol for knee osteoarthritis — Hong Kong trial (2004)", url: "https://hub.hku.hk/handle/10722/79430", supports: "80 people, six months: more pain relief than placebo, no clear difference in physical function" },
      { label: "Lyprinol for knee osteoarthritis — full paper", url: "https://www.researchgate.net/publication/237554547_Treatment_of_knee_osteoarthritis_with_LyprinolR_lipid_extract_of_the_green-lipped_mussel_-_a_double-_blind_placebo-controlled_study", supports: "Capsules per day, and part funding by Pharmalink" },
      pubmed("33738701", "Green-lipped mussel for osteoarthritis — review (2021)", "Moderate effect across five trials, with limited number and quality of studies"),
      pubmed("28830491", "BioLex mussel extract for hip and knee osteoarthritis (2017)", "No difference in pain compared with placebo"),
      pubmed("28067815", "Marine oils for arthritis pain — meta-analysis (2017)", "No clear benefit in osteoarthritis"),
      { label: "National Advertising Division decision on Omega XL (2015)", url: "https://bbbprograms.org/media/newsroom/decisions/nad-recommends-great-healthworks-modify-discontinue-certain-claims-for-omega-xl-finds-advertiser-can", supports: "Which advertising claims were supported and which were not" },
      { label: "ConsumerLab — FDA warns seller of Omega XL (2021)", url: "https://www.consumerlab.com/recalls/14592/fda-warns-seller-of-omega-xl/", supports: "Report of the FDA warning letter" },
      pubmed("25954550", "Hepatitis in a patient taking Lyprinol — case report (2012)", "One case in a 76-year-old woman"),
    ],
    relatedSupplements: ["fish-oil", "krill-oil", "glucosamine"],
  },
  {
    slug: "relief-factor",
    product: "Relief Factor",
    company: "Relief Factor",
    title: "Does Relief Factor work?",
    metaTitle: "Does Relief Factor work? Ingredients vs trials",
    description:
      "We found no published trial of Relief Factor itself. Here is how its turmeric, fish oil, resveratrol and icariin did in pain studies, and what it costs.",
    summary:
      "There is no good proof that it does. We found no published trial of Relief Factor itself. Its fish oil, turmeric and resveratrol have each been tested for arthritis pain, and the results are mostly small or no better than placebo.",
    verdict:
      "We would skip it. It costs $84.95 a month after the first order, and no trial that we could find shows that this mix relieves pain. If you want to try one of its ingredients, buying that ingredient alone will tell you more about whether it helps. Check with a pharmacist first if you take a blood thinner.",
    evidence: "limited",
    gradeFor: "easing everyday aches and joint pain",
    reviewed: CHECKED,
    facts: [
      ["Serving", "1 packet: 2 capsules and 2 softgels"],
      ["Starting dose", "3 packets a day, then 2 or 1"],
      ["Main ingredients", "Fish oil, turmeric, epimedium, resveratrol"],
      ["Allergy", "Fish"],
      ["Price", "$84.95 a month on auto-ship, or $98.95 once"],
    ],
    sections: [
      {
        heading: "What is in Relief Factor?",
        paragraphs: [
          "Each packet has four main ingredients plus black pepper extract, which helps the body absorb turmeric. These are the amounts on the company’s product page, next to what trials of each ingredient found.",
        ],
        table: {
          headers: ["Ingredient", "In one packet", "What pain trials found"],
          rows: [
            ["EPA and DHA from fish oil", "900 mg", "No clear benefit in osteoarthritis"],
            ["Turmeric extract", "253 mg", "Knee pain 0.7 points lower than placebo on a 10-point scale"],
            ["Japanese knotweed (resveratrol)", "71 mg", "No better than placebo in a trial of 142 people"],
            ["Epimedium (icariin)", "200 mg", "We found no completed human pain trial"],
            ["Black pepper extract", "5 mg", "Included for absorption"],
          ],
        },
      },
      {
        heading: "Does Relief Factor really work?",
        paragraphs: [
          "The website says that it can “reduce or even eliminate” pain. The product page does not cite a trial of the product, and we found none on PubMed. ConsumerLab also reports that no clinical studies show that the combination reduces any specific type of pain. That leaves the evidence for each ingredient.",
          "Fish oil: a 2017 review found that marine oils helped pain a little in rheumatoid arthritis, but not clearly in osteoarthritis. In a two-year trial of 202 people with knee arthritis, 4.5 g of omega-3 a day was no better than 0.45 g.",
          "Turmeric: a 2026 Cochrane review found little to no difference in knee arthritis pain. An earlier review that counted more trials was more positive, but said that the trials disagreed and could be biased. [Our curcumin page](/supplements/curcumin) has more on this.",
          "Resveratrol: in the largest trial that we found, 142 people with knee arthritis took resveratrol or a placebo. Pain fell by almost the same amount in both groups. A smaller trial did find a benefit, but people took 500 mg a day together with a prescription anti-inflammatory. A Relief Factor packet has 71 mg of extract.",
        ],
      },
      {
        heading: "Why do some people say it helped?",
        paragraphs: [
          "Joint pain rises and falls, and people often start a new product when the pain is at its worst. In the resveratrol trial, the placebo group’s pain also dropped by about 15 points on a 100-point scale over three months. Many people will feel better after starting a product even if the product did nothing. A trial with a placebo group is how you tell the difference, and we could not find one for Relief Factor.",
        ],
      },
      {
        heading: "Side effects and drug interactions",
        paragraphs: [
          "The company says that people occasionally notice mild stomach discomfort. Three packets a day add up to 2.7 g of EPA and DHA. The NIH says that high doses of omega-3s may cause bleeding problems when taken with warfarin or similar drugs, so ask a pharmacist or doctor first if you take a blood thinner.",
          "Turmeric products have been linked to rare but serious liver injury. A US research network described ten cases, and some of those products also contained black pepper, as Relief Factor does. Stop taking it and call a doctor if you notice dark urine, yellow skin or eyes, or unusual tiredness.",
        ],
      },
      {
        heading: "What Relief Factor costs",
        paragraphs: [
          "On 26 December 2026 the first auto-ship order was $17.76, and later orders were $84.95 a month plus shipping. A one-time purchase was $98.95 plus shipping. A box has 60 packets, so at the starting dose of three a day it lasts 20 days. The company says that you can skip, change or cancel at any time.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does Relief Factor work for arthritis?",
        answer:
          "We found no trial of Relief Factor in people with arthritis. Its fish oil, turmeric and resveratrol have been tested in osteoarthritis, and the benefits were small, unclear, or no better than placebo.",
      },
      {
        question: "Can I take Relief Factor with blood thinners?",
        answer:
          "Ask your pharmacist or doctor first. Three packets a day contain 2.7 g of omega-3s, and the NIH says that high doses may cause bleeding problems with warfarin and similar drugs.",
      },
      {
        question: "How much is Relief Factor a month?",
        answer:
          "It was $84.95 a month plus shipping on auto-ship when we checked on 26 December 2026. The $17.76 price is for the first order only.",
      },
      {
        question: "Is there a cheaper alternative to Relief Factor?",
        answer:
          "Turmeric extract and fish oil are both sold separately. That does not make them proven pain treatments, but it lets you test one at a time.",
      },
    ],
    citations: [
      { label: "Relief Factor — product page", url: "https://www.relieffactor.com/products/relief-factor", supports: "Ingredient amounts, directions, claims, allergy statement and prices, read 26 December 2026" },
      { label: "Relief Factor — support page", url: "https://www.relieffactor.com/support", supports: "What is in a packet, and mild stomach discomfort" },
      { label: "ConsumerLab — Relief Factor", url: "https://www.consumerlab.com/answers/relief-factor-for-pain-relief/relief-factor/", supports: "No clinical studies of the combination" },
      CURCUMIN_COCHRANE,
      pubmed("33511486", "Turmeric extracts for knee osteoarthritis — meta-analysis (2021)", "Better than placebo across 11 trials, with large disagreement between them"),
      pubmed("28067815", "Marine oils for arthritis pain — meta-analysis (2017)", "Benefit in rheumatoid arthritis, not clear in osteoarthritis"),
      pubmed("26353789", "High-dose versus low-dose fish oil for knee osteoarthritis (2016)", "The high dose was no better"),
      pubmed("39137167", "ARTHROL — resveratrol for knee osteoarthritis (2024)", "Pain fell 15.7 points with resveratrol and 15.2 with placebo"),
      pubmed("30160612", "Resveratrol added to meloxicam for knee osteoarthritis (2018)", "Less pain with 500 mg a day alongside the drug"),
      pubmed("34918702", "Icariin for knee osteoarthritis — review protocol (2021)", "A plan for a review, not a finished trial"),
      { label: "NIH Office of Dietary Supplements — Omega-3 Fatty Acids", url: "https://ods.od.nih.gov/factsheets/Omega3FattyAcids-HealthProfessional/", supports: "Bleeding caution with warfarin and similar drugs" },
      TURMERIC_LIVER,
    ],
    relatedSupplements: ["curcumin", "fish-oil", "resveratrol", "horny-goat-weed"],
  },
  {
    slug: "provitalize",
    product: "Provitalize",
    company: "BB Company (also sold as Better Body Co.)",
    title: "Does Provitalize work for menopause weight, hot flashes or hip pain?",
    metaTitle: "Does Provitalize work? Weight, hot flashes, hips",
    description:
      "One Provitalize probiotic reduced belly fat a little in two trials, but not in a study of menopause. Its maker also warns against taking it with NSAIDs.",
    summary:
      "One of its probiotics has reduced belly fat a little in two trials, but those trials were not about menopause. We found no trial of Provitalize itself, and nothing that shows it helps hip pain. The company says not to take it with NSAIDs, which include ibuprofen, or with blood thinners.",
    verdict:
      "We would not pay $53 a month for it. The belly fat result is real but small, it came from fermented milk, and it faded after people stopped. The evidence for hot flashes is one early turmeric trial of 40 women at a higher dose. If hot flashes are the problem, a doctor can offer treatments with much better proof.",
    evidence: "limited",
    gradeFor: "menopause weight gain and symptoms",
    reviewed: CHECKED,
    facts: [
      ["Serving", "2 capsules every morning"],
      ["Probiotics", "Three strains, in a 400 mg blend with fiber"],
      ["Also contains", "Turmeric, moringa, curry leaf, black pepper"],
      ["Do not mix with", "NSAIDs, COX-2 inhibitors or blood thinners"],
      ["Price", "$53 for 30 days, less in bundles"],
    ],
    sections: [
      {
        heading: "What is in Provitalize?",
        paragraphs: [
          "Two capsules contain a 400 mg blend of three probiotics and a prebiotic fiber, plus plant extracts. Probiotics are normally measured in live bacteria (CFU). The product page that we read did not give a CFU count, so you can’t compare it with the amounts used in trials.",
        ],
        table: {
          headers: ["Ingredient", "In 2 capsules", "What we found"],
          rows: [
            ["L. gasseri SBT2055", "Part of a 400 mg blend", "Two trials found less belly fat"],
            ["B. breve IDCC 4401", "Part of the same blend", "Safety studies only, no weight trial"],
            ["B. lactis R101-8", "Part of the same blend", "One laboratory cell study, no human trial"],
            ["Turmeric extract", "350 mg", "One small trial for hot flashes, at a higher dose"],
            ["Moringa leaf extract", "350 mg", "Not reviewed here for menopause"],
            ["Curry leaf", "150 mg", "Not reviewed here for menopause"],
          ],
        },
      },
      {
        heading: "Does Provitalize help you lose weight?",
        paragraphs: [
          "The company points to two Japanese trials of L. gasseri SBT2055, and they are real. In the first, 87 adults drank 200 g of fermented milk a day for 12 weeks. The group whose milk contained the probiotic lost about 1.1 kg (2.4 pounds), and their deep belly fat fell by 4.6 percent. In the second, with 210 adults, deep belly fat fell by about 8 percent.",
          "There are three limits. The trials were run by the dairy company that developed the strain. The people were chosen because they had a lot of belly fat, not because they were in menopause. And in the second trial, the effect shrank within four weeks of stopping. An 8 percent drop in deep belly fat is also not an 8 percent drop in weight.",
        ],
      },
      {
        heading: "Does it help hot flashes?",
        paragraphs: [
          "The most relevant study is of turmeric. In a 2026 pilot trial, 40 women took 1,000 mg of curcuminoids a day or a placebo for 12 weeks. The turmeric group had about seven fewer hot flashes a week than the placebo group, but overall menopause scores were not clearly different. Provitalize has 350 mg of turmeric extract, about a third of that dose. The researchers said that larger trials are needed.",
          "A different probiotic mix slightly improved menopause symptoms in a 2026 trial, but it had none of the strains in Provitalize. Probiotic results apply to the strain that was tested.",
        ],
      },
      {
        heading: "Does Provitalize help hip pain?",
        paragraphs: [
          "We found no trial that shows it. The only ingredient with much joint research is turmeric, and a 2026 Cochrane review found that it made little to no difference to knee pain. That review found no trials in hips at all. See [what the trials found for hip and knee pain](/guides/best-supplements-for-joint-pain).",
          "If your hip hurts, you may already be taking ibuprofen or naproxen. Those are NSAIDs, and the disclaimer on the company’s own page says not to take Provitalize with them.",
        ],
      },
      {
        heading: "Side effects and cost",
        paragraphs: [
          "The company says that some people have mild bloating at first. Its disclaimer says that Provitalize should not be taken with NSAIDs, COX-2 inhibitors or blood thinners. Its FAQ is softer and says to ask a doctor first if you take any of those. Turmeric products have been linked to rare but serious liver injury, and some of those products also contained black pepper extract, as this one does.",
          "One bottle was $53 on the company’s website and $49.99 at The Vitamin Shoppe when we checked on 26 December 2026. The company advertises a 90-day money-back guarantee, and it suggests trying the product for at least three months, so read the refund terms before you start.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does Provitalize really work?",
        answer:
          "We found no trial of Provitalize itself. One of its three probiotic strains reduced belly fat a little in two Japanese trials, but those were not studies of menopause.",
      },
      {
        question: "Does Provitalize help with hip pain?",
        answer:
          "We found no trial that shows it. Its turmeric has been studied for knee arthritis, with little to no benefit over placebo in a 2026 Cochrane review, and that review found no hip trials.",
      },
      {
        question: "Can I take Provitalize with ibuprofen?",
        answer:
          "The disclaimer on the company’s product page says no. It says not to take Provitalize with NSAIDs, which include ibuprofen and naproxen, or with blood thinners. Ask your doctor if you already take one.",
      },
      {
        question: "How long does Provitalize take to work?",
        answer:
          "The company says that most women need at least four to six weeks. The belly fat trials of its main probiotic lasted 12 weeks.",
      },
    ],
    citations: [
      { label: "Provitalize — company product page", url: "https://thebbco.com/products/provitalize", supports: "Ingredients, claims, warnings, price and guarantee, read 26 December 2026" },
      { label: "BB Company — Is Provitalize worth it?", url: "https://thebbco.com/blogs/health-articles/is-provitalize-worth-it", supports: "The company’s suggested trial period" },
      { label: "The Vitamin Shoppe — Provitalize", url: "https://www.vitaminshoppe.com/p/provitalize-60-capsules/bb2-16411", supports: "Ingredient amounts and retail price" },
      pubmed("20216555", "L. gasseri SBT2055 and belly fat — first trial (2010)", "87 adults, 12 weeks: 4.6% less visceral fat and 1.1 kg lost"),
      pubmed("23614897", "L. gasseri SBT2055 and belly fat — second trial (2013)", "210 adults: about 8% less visceral fat, which faded after stopping"),
      pubmed("34024895", "B. breve IDCC 4401 — safety evaluation (2021)", "Genetic and laboratory safety tests, not a weight trial"),
      pubmed("33135616", "B. animalis R101-8 — cell study (2021)", "Laboratory cells, not people"),
      pubmed("41877056", "Curcuminoids for hot flashes — pilot trial (2026)", "40 women, 1,000 mg a day, about seven fewer hot flashes a week than placebo"),
      pubmed("42549656", "A different probiotic mix for menopause symptoms (2026)", "Small improvement; none of the Provitalize strains"),
      CURCUMIN_COCHRANE,
      TURMERIC_LIVER,
      pubmed("38691368", "Women’s Health Initiative trials — review (JAMA 2024)", "Hormone therapy is effective for moderate to severe hot flashes"),
    ],
    relatedSupplements: ["probiotics", "curcumin", "black-cohosh"],
  },
  {
    slug: "nervive",
    product: "Nervive Nerve Relief",
    company: "Procter & Gamble",
    title: "Does Nervive work for nerve pain?",
    metaTitle: "Does Nervive work? The 50% claim vs the trials",
    description:
      "Nervive says its dose cut nerve discomfort by 50%. In a trial of the same dose, placebo cut symptoms by 32%. See what else the studies found.",
    summary:
      "It may help a little in the short term, mainly if your nerve pain comes from diabetes. Its main ingredient, alpha-lipoic acid, beat placebo in a five-week trial. But a 2024 Cochrane review found that it probably makes little or no difference after six months.",
    verdict:
      "Nervive has a real, studied ingredient at a studied dose. The benefit over a placebo is much smaller than “50%” sounds, and it may not last. One tablet a day did as well as three in the trial. New numbness, burning or tingling needs a doctor first, because some causes can be treated.",
    evidence: "limited",
    gradeFor: "easing nerve pain",
    reviewed: CHECKED,
    facts: [
      ["Dose", "3 tablets a day for 7 days, then 1"],
      ["Main ingredient", "Alpha-lipoic acid, 600 mg per tablet"],
      ["Also contains", "Vitamins B1, B6 and B12, turmeric, ginger"],
      ["Take care if", "You have diabetes or take ALA already"],
      ["Price", "$19.47 for 30 tablets at H-E-B, October 2026"],
    ],
    sections: [
      {
        heading: "What is in Nervive Nerve Relief?",
        paragraphs: [
          "Each tablet has 600 mg of [alpha-lipoic acid](/supplements/alpha-lipoic-acid), or ALA. This is the ingredient that has been studied for nerve pain. The rest is a small amount of three B vitamins and 30 mg of a turmeric and ginger blend.",
        ],
        table: {
          headers: ["Ingredient", "In one tablet", "Notes"],
          rows: [
            ["Alpha-lipoic acid", "600 mg", "The dose used in trials"],
            ["Vitamin B1", "1.2 mg", "100% of the daily value"],
            ["Vitamin B6", "1.7 mg", "100% of the daily value"],
            ["Vitamin B12", "2.4 mcg", "100% of the daily value"],
            ["Turmeric and ginger", "30 mg in total", "A very small amount"],
          ],
        },
      },
      {
        heading: "What does the 50% claim mean?",
        paragraphs: [
          "Nervive’s website says that its amount of ALA reduces occasional nerve discomfort by 50 percent on average after four weeks. The page that we read did not name the study.",
          "A well-known trial, SYDNEY 2, tested the same dose for five weeks in 181 people who had nerve damage from diabetes. Symptoms fell by 51 percent with 600 mg of ALA. They also fell by 32 percent with a placebo. So the ALA group did better, but a large part of the improvement also happened without it.",
        ],
        table: {
          headers: ["SYDNEY 2 group", "Drop in symptoms after 5 weeks"],
          rows: [
            ["Placebo", "32%"],
            ["ALA 600 mg (1 tablet)", "51%"],
            ["ALA 1,200 mg", "48%"],
            ["ALA 1,800 mg (3 tablets)", "52%"],
          ],
        },
      },
      {
        heading: "Do you need three tablets a day?",
        paragraphs: [
          "Nervive’s directions say to take three tablets a day for the first seven days, for results in as little as seven days. In SYDNEY 2, 1,800 mg worked about as well as 600 mg, and nausea, vomiting and dizziness became more common as the dose went up. The researchers concluded that 600 mg once a day was the best balance. A 2023 review did see a trend toward more relief at higher doses, so this is not fully settled.",
          "The first week also uses 21 tablets, so a box of 30 lasts 16 days.",
        ],
      },
      {
        heading: "Does the benefit last?",
        paragraphs: [
          "Probably not much. A 2024 Cochrane review looked only at trials that lasted at least six months. It found that ALA probably has little or no effect on nerve symptoms at six months. The 2023 review was more positive: across ten trials, symptom scores improved, but nerve tests did not.",
          "Nearly all of this research is in people with diabetes. Nervive is advertised for “occasional age-related” nerve discomfort, and we found much less evidence for that.",
        ],
      },
      {
        heading: "Do the B vitamins help?",
        paragraphs: [
          "They can help if you are low in one of them. The amounts here match a normal daily intake, not a treatment for a deficiency. A 2026 review of B vitamins for diabetic nerve damage found mixed results and no clear effect on general pain scores.",
          "A lack of vitamin B12 can itself cause numbness and tingling, and people who take metformin are more likely to be low. Ask for a blood test before you rely on a supplement. See [vitamin B12](/supplements/vitamin-b12).",
        ],
      },
      {
        heading: "Side effects and who should be careful",
        paragraphs: [
          "The company lists stomach upset and nausea, and says to go down to one tablet a day if you have them. It also says to stop and call your doctor if you feel dizzy, shaky or sweaty. Those can be signs of low blood sugar. ALA can lower blood sugar, and there are rare reports of an immune reaction to it that causes repeated low blood sugar, even in people without diabetes.",
          "Talk to a doctor or pharmacist first if you take diabetes medicine. Do not combine Nervive with another product that contains ALA.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does Nervive really work for neuropathy?",
        answer:
          "It may ease symptoms for a few weeks. In a trial of its main ingredient at the same dose, symptoms fell 51 percent, compared with 32 percent on a placebo. A 2024 Cochrane review found that the ingredient probably makes little or no difference at six months.",
      },
      {
        question: "Does Nervive work for sciatica?",
        answer:
          "We did not find a trial of Nervive for sciatica. Most trials of its main ingredient were in people with nerve damage from diabetes, which is a different problem.",
      },
      {
        question: "Is it better to take three Nervive tablets a day?",
        answer:
          "The label suggests three a day for the first week only. In a five-week trial, 1,800 mg worked about as well as 600 mg and caused more nausea, vomiting and dizziness.",
      },
      {
        question: "Can I take Nervive with diabetes medicine?",
        answer:
          "Ask your doctor or pharmacist first. Alpha-lipoic acid can lower blood sugar, which can add to the effect of diabetes medicine.",
      },
    ],
    citations: [
      { label: "Nervive Nerve Relief — product page", url: "https://www.nervivehealth.com/en-us/products/nerve-relief", supports: "Directions, the 50% claim and side effects" },
      { label: "Nervive — frequently asked questions", url: "https://www.nervivehealth.com/en-us/faqs", supports: "600 mg of ALA, and the advice to stop if dizzy, shaky or sweaty" },
      { label: "iHerb — Nervive Nerve Relief label", url: "https://ca.iherb.com/pr/nervive-nerve-relief-30-tablets/120248", supports: "Supplement facts for 3 tablets, and warnings" },
      { label: "H-E-B — Nervive Nerve Relief", url: "https://www.heb.com/product-detail/nervive-nerve-relief-tablets-with-alpha-lipoic-acid-b-vitamins-turmeric-ginger-reduces-occasional-nerve-discomfort-in-as-little-as-7-days/4895503", supports: "Price, directions and warnings" },
      pubmed("17065669", "SYDNEY 2 — oral alpha-lipoic acid in diabetic nerve damage (2006)", "Symptom scores by dose, compared with placebo"),
      pubmed("38205823", "Cochrane — alpha-lipoic acid for diabetic nerve damage (2024)", "Probably little or no effect on symptoms at six months"),
      pubmed("37630823", "Oral alpha-lipoic acid — meta-analysis (2023)", "Symptoms improved across ten trials; nerve tests did not"),
      pubmed("42452619", "B vitamins for diabetic nerve damage — meta-analysis (2026)", "Mixed results, no clear effect on general pain scores"),
      pubmed("42662728", "Alpha-lipoic acid and insulin autoimmune syndrome — review (2026)", "Rare cases of repeated low blood sugar"),
      { label: "NIH Office of Dietary Supplements — Vitamin B12", url: "https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/", supports: "Nerve symptoms from deficiency, and metformin" },
    ],
    relatedSupplements: ["alpha-lipoic-acid", "vitamin-b12", "vitamin-b6"],
  },
  {
    slug: "cholesfree",
    product: "CholesFREE Plus with Natto",
    company: "Eu Yan Sang",
    title: "CholesFree review: does it work, and is it safe?",
    metaTitle: "CholesFree review: it contains a natural statin",
    description:
      "CholesFree is red yeast rice, which can lower LDL cholesterol because it contains lovastatin, a statin. Here is what to know before you take it.",
    summary:
      "It probably can lower cholesterol, because it contains a statin. Eu Yan Sang’s CholesFREE is mostly red yeast rice, which naturally contains lovastatin, a prescription cholesterol drug. The product page does not say how much, so you can’t know what dose you are taking.",
    verdict:
      "Treat CholesFree like a medicine, not a food supplement. Red yeast rice does lower LDL cholesterol, but you would be taking an unknown dose of a statin without the blood tests that normally go with it. If your cholesterol is high, ask a doctor about a regular statin. Never add this to a statin that you already take unless your doctor agrees.",
    evidence: "moderate",
    gradeFor: "red yeast rice lowering LDL cholesterol",
    reviewed: CHECKED,
    facts: [
      ["Dose", "1 or 2 capsules, twice a day after meals"],
      ["Red yeast rice", "620 mg per capsule"],
      ["Fermented natto", "30 mg per capsule"],
      ["Statin amount", "Not given on the product page"],
      ["Price", "S$42.90 regular price for 60 capsules"],
    ],
    sections: [
      {
        heading: "What is in CholesFree?",
        paragraphs: [
          "Each capsule of CholesFREE Plus with Natto has 620 mg of red yeast rice and 30 mg of fermented natto. The recommended one or two capsules twice a day add up to 1,240 to 2,480 mg of red yeast rice. Eu Yan Sang describes the version with natto as a Singapore-only formula, so check the label if you buy it somewhere else.",
          "Eu Yan Sang’s page states that the formula contains naturally occurring lovastatin. In red yeast rice this substance is also called monacolin K. It is the same molecule as the one in the prescription drug lovastatin.",
        ],
      },
      {
        heading: "Does CholesFree lower cholesterol?",
        paragraphs: [
          "We found no published trial of CholesFree itself, but [red yeast rice](/supplements/red-yeast-rice) has been studied a lot. A 2024 review of 14 trials found that it lowered LDL, the “bad” cholesterol, by about 36 mg/dL (0.9 mmol/L) on average. A 2015 review of products with a known amount of monacolin K found a similar drop, which was about the same as with the statins in those trials.",
          "The result depends on how much monacolin K is in the capsule. A US study tested 28 brands of red yeast rice. Two had none that could be detected, and the rest ranged from 0.09 to 5.48 mg per 1,200 mg, a difference of more than 60 times. CholesFree was not singled out in that summary, and we don’t know where it falls.",
        ],
      },
      {
        heading: "Is CholesFree safe?",
        paragraphs: [
          "Because it contains a statin, it can cause the same problems as a statin. The US National Center for Complementary and Integrative Health lists muscle, kidney and liver damage as possible side effects of red yeast rice with significant amounts of monacolin K. In 2018 the European food safety agency could not identify a level of monacolins from red yeast rice that it considered safe.",
          "Some red yeast rice products also contain citrinin, a contaminant that can damage the kidneys. Eu Yan Sang says that its process removes unwanted by-products of fermentation. We have not seen test results for the finished product.",
          "The natto in it contains nattokinase, which can affect blood clotting. In an eight-week trial, people who took nattokinase had longer clotting times than people who took a placebo.",
        ],
      },
      {
        heading: "Who should not take it",
        paragraphs: [
          "Eu Yan Sang’s own page says that it is not recommended for these groups, and says to ask a doctor before combining it with other cholesterol medicine or blood thinners.",
        ],
        table: {
          headers: ["If this is you", "What the company says"],
          rows: [
            ["Pregnant, breastfeeding or planning a pregnancy", "Not recommended"],
            ["Under 18", "Not recommended"],
            ["Liver disease, now or in the past", "Not recommended"],
            ["Surgery planned or recent", "Not recommended"],
            ["Taking a statin or other cholesterol medicine", "Ask a doctor first"],
            ["Taking a blood thinner", "Ask a doctor first; bleeding risk can rise"],
            ["Muscle pain or weakness while taking it", "Stop and see a doctor"],
          ],
        },
      },
      {
        heading: "What CholesFree costs",
        paragraphs: [
          "On 26 December 2026, 60 capsules had a regular price of S$42.90 on Eu Yan Sang’s Singapore website and were on sale for S$31.92. That is 15 to 30 days of capsules, depending on whether you take four a day or two.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does CholesFree contain a statin?",
        answer:
          "Yes. Eu Yan Sang says that the formula contains naturally occurring lovastatin, which comes from the red yeast rice. Lovastatin is also a prescription cholesterol drug.",
      },
      {
        question: "Can I take CholesFree with my statin?",
        answer:
          "Not unless your doctor agrees. It would mean taking two statins at once, which can raise the risk of muscle and liver problems.",
      },
      {
        question: "Does CholesFree really work?",
        answer:
          "It probably can. Red yeast rice lowered LDL cholesterol by about 36 mg/dL on average across 14 trials. We found no published trial of CholesFree itself, and the product page does not say how much of the active ingredient it has.",
      },
      {
        question: "What are the side effects of CholesFree?",
        answer:
          "Red yeast rice can cause the same side effects as statins, including muscle, kidney and liver damage, along with stomach upset. Stop taking it and see a doctor if you have muscle pain or weakness.",
      },
    ],
    citations: [
      { label: "Eu Yan Sang — CholesFREE Plus with Natto", url: "https://www.euyansang.com.sg/en/cholesfree-plus-with-natto-60s-888842511506.html", supports: "Ingredients, dose, lovastatin statement, cautions and price, read 26 December 2026" },
      { label: "NCCIH — Red Yeast Rice", url: "https://www.nccih.nih.gov/health/red-yeast-rice", supports: "Monacolin K is identical to lovastatin; side effects, citrinin and the 2018 European opinion" },
      pubmed("38794691", "Red yeast rice — meta-analysis (2024)", "LDL about 36 mg/dL lower across 14 trials"),
      pubmed("25897793", "Red yeast rice — meta-analysis (2015)", "LDL 1.02 mmol/L lower than placebo; similar to statins; safety uncertain"),
      pubmed("28641460", "Red yeast rice strength — 28 US brands tested (2017)", "Monacolin K varied more than 60-fold"),
      pubmed("31070609", "Nattokinase and blood clotting — trial (2019)", "Longer clotting times than placebo after eight weeks"),
    ],
    relatedSupplements: ["red-yeast-rice", "coq10", "niacin"],
  },
];

export const BY_REVIEW: Record<string, Review> = Object.fromEntries(
  REVIEWS.map((r) => [r.slug, r]),
);
