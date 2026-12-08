export type Writing = {
  title: string;
  outlet: string;
  date: string;
  url?: string;
  dek?: string;
  topics?: string[];
  category?: "op-ed" | "journal" | "substack";
  republishedIn?: { outlet: string; url: string }[];
};

export type Citation = {
  institution: string;
  title: string;
  date: string;
  url: string;
  dek?: string;
};

export type Project = {
  title: string;
  role: string;
  outlet: string;
  date: string;
  format?: string;
  url?: string;
  dek?: string;
};

export type Appearance = {
  outlet: string;
  title: string;
  date: string;
  url: string;
  format: "Television" | "Podcast" | "Radio" | "Panel" | "Interview" | "Press";
  dek?: string;
};
export const writings: Writing[] = [
  {
    title: "Forthcoming Article",
    outlet: "Naval War College Review",
    date: "Forthcoming",
    category: "journal",
    dek: "A journal article on maritime strategy and national security currently under review.",
  },
  {
    title: "Why There Was No Alternative to the JCPOA",
    outlet: "The National Interest",
    date: "2026",
    url: "https://nationalinterest.org/blog/middle-east-watch/why-there-was-no-alternative-to-the-jcpoa",
    category: "op-ed",
    dek: "Opponents promised a better deal than the JCPOA. What they delivered was enrichment at 60 percent, no inspectors, and war.",
  },
  {
    title: "Cracks in Civil-Military Trust are Widening",
    outlet: "Defense Opinion",
    date: "2026",
    url: "https://defenseopinion.com/the-cracks-in-civil-military-trust-are-widening/1222/",
    category: "op-ed",
    dek: "The state of U.S. civil-military relations is the most precarious it has been in many decades, with public confidence in the military falling sharply.",
  },
  {
    title: "Anchor Acquisition and Force Development on Targeting China's C4ISR",
    outlet: "Center for International Maritime Security",
    date: "2025",
    url: "https://cimsec.org/anchor-acquisition-and-force-development-on-targeting-chinas-c4isr/",
    category: "op-ed",
    dek: "U.S. Navy operational concepts must make targeting China's C4ISR architecture a core organizing principle for acquisition and force development.",
  },
  {
    title: "AusAID Can Take USAID's Place in the Pacific Islands",
    outlet: "The Strategist — ASPI",
    date: "2025",
    url: "https://www.aspistrategist.org.au/ausaid-can-take-usaids-place-in-the-pacific-islands/",
    category: "op-ed",
    dek: "Why Canberra is well-positioned to fill the development vacuum left by Washington across the Pacific.",
    republishedIn: [
      { outlet: "Pacific Islands News Association (PINA)", url: "https://pina.com.fj/2025/04/02/australia-can-take-usaids-place-in-the-pacific-islands/" },
      { outlet: "Island Times", url: "https://islandtimes.org/australia-can-take-usaids-place-in-the-pacific-islands/" },
      { outlet: "The Runway (Royal Australian Air Force)", url: "https://runway.airforce.gov.au/ausaid-can-take-usaids-place-in-the-pacific-islands" },
    ],
  },
  {
    title: "What a NATO-Skeptic U.S. Means for NATO Maritime Security",
    outlet: "The MOC — Center for Maritime Strategy",
    date: "2024",
    url: "https://centerformaritimestrategy.org/publications/what-a-nato-skeptic-u-s-means-for-nato-maritime-security/",
    category: "op-ed",
    dek: "Implications for the alliance's maritime posture as Washington's commitment to NATO comes into question.",
  },
  {
    title: "The Weakest Link: Single Points of Failure and Toward a National Cybersecurity",
    outlet: "The MOC — Center for Maritime Strategy",
    date: "2024",
    url: "https://centerformaritimestrategy.org/publications/the-weakest-link-single-points-of-failure-and-toward-a-national-cybersecurity/",
    category: "op-ed",
    dek: "How concentrated dependencies in critical infrastructure create systemic cybersecurity risks.",
  },
  {
    title: "Military Personnel Need Robust Financial Education More Than Ever",
    outlet: "The MOC — Center for Maritime Strategy",
    date: "2024",
    url: "https://centerformaritimestrategy.org/publications/military-personnel-need-robust-financial-education-more-than-ever/",
    category: "op-ed",
    dek: "The case for stronger financial literacy programs across the U.S. armed forces.",
  },
  {
    title: "Transition Assistance Programs for the Submarine Industrial Base Workforce",
    outlet: "The MOC — Center for Maritime Strategy",
    date: "2024",
    url: "https://centerformaritimestrategy.org/publications/transition-assistance-programs-for-the-submarine-industrial-base-workforce/",
    category: "op-ed",
    dek: "How targeted transition assistance can address chronic workforce shortfalls in the U.S. submarine industrial base.",
  },
  {
    title: "Apprenticeships Build the Arsenal of Democracy",
    outlet: "The MOC — Center for Maritime Strategy",
    date: "2024",
    url: "https://centerformaritimestrategy.org/publications/apprenticeships-build-the-arsenal-of-democracy/",
    category: "op-ed",
    dek: "Reviving apprenticeship pipelines to rebuild America's defense manufacturing workforce.",
  },
  {
    title: "The Pursuit of Life Without Work",
    outlet: "The Vocation Project (Substack)",
    date: "2024",
    url: "https://open.substack.com/pub/vocationproject/p/the-pursuit-of-life-without-work",
    category: "substack",
    dek: "A reflection on why a life freed from the necessity of work may not lead to fulfillment.",
  },
  {
    title:
      "Guest Opinion: The Affordable Care Act Insures Tens of Thousands of New York's College Students",
    outlet: "The Ithaca Times",
    date: "2024",
    url: "https://www.ithaca.com/opinion/guest_opinions/guest-opinion-the-affordable-care-act-insures-tens-of-thousands-of-new-york-s-college/article_bac74b34-fc0c-11ee-9f00-9354d0550bb5.html",
    category: "op-ed",
    dek: "The ACA's outsized role in protecting health coverage for New York's college student population.",
  },
  {
    title: "Prioritizing Dockworkers Upholds U.S. National Security",
    outlet: "The MOC — Center for Maritime Strategy",
    date: "2023",
    url: "https://centerformaritimestrategy.org/publications/prioritizing-dockworkers-upholds-u-s-national-security/",
    category: "op-ed",
    dek: "Why the people who move cargo through American ports are a national security asset.",
  },
  {
    title: "Resolving Maritime Border Dispute Opens Door for Increased Energy Security",
    outlet: "The MOC — Center for Maritime Strategy",
    date: "2023",
    url: "https://centerformaritimestrategy.org/publications/resolving-maritime-border-dispute-opens-door-for-increased-energy-security/",
    category: "op-ed",
    dek: "How settling contested waters can unlock new pathways for allied energy security.",
  },
  {
    title: "Subs to the Aussies: Impact of the AUKUS Partnership",
    outlet: "The MOC — Center for Maritime Strategy",
    date: "2023",
    url: "https://centerformaritimestrategy.org/publications/subs-to-the-aussies-impact-of-the-aukus-partnership/",
    category: "op-ed",
    dek: "Assessing the strategic and industrial implications of transferring Virginia-class submarines under AUKUS.",
  },
  {
    title: "What West Virginia v. EPA Means for IP",
    outlet: "Cornell Intellectual Property and Ethics Club",
    date: "2022",
    url: "https://www.cornellintellectualproperty.com/blog-1-1/what-west-virginia-v-environmental-protection-agency-means-for-ip",
    category: "op-ed",
    dek: "The major questions doctrine and its potential reach into intellectual property regulation.",
  },
  {
    title: "The Fractured GOP Under Trump",
    outlet: "The Viking — Central Catholic High School",
    date: "2018",
    url: "https://cchsviking.com/2255/opinion/the-fractured-gop-under-trump/",
    category: "op-ed",
    dek: "An early opinion piece on the realignment of the Republican party under Donald Trump.",
  },
];

export const projects: Project[] = [
  {
    title: "FP4A NextGen Briefing Book — Tariffs",
    role: "Contributing Writer",
    outlet: "Foreign Policy for America",
    date: "2026",
    format: "Policy Memo",
    dek: "Contributed to FP4A's Briefing Book Initiative, a project designed to equip 2026 Congressional candidates with practitioner-oriented foreign policy guidance. Authored content for the tariffs policy brief, one of 14 two-page memos covering major U.S. foreign policy priorities, developed in collaboration with Senior Advisors and topic coordinators. Acknowledged by name in the final publication. Available upon request.",
  },
  {
    title:
      "Pier Review: Leveraging the Allied Maritime Industrial Base for U.S. Shipbuilding",
    role: "Contributor",
    outlet: "Center for Maritime Strategy",
    date: "2025",
    format: "Policy Report",
    url: "https://centerformaritimestrategy.org/publications/pier-review/",
    dek: "Year-long research project comparing the shipbuilding industries of U.S. allies and partners to identify best practices and encourage collaboration. Authored the South Korea chapter and accompanied ADM James Foggo, USN (ret.) on shipyard visits and interviews in Korea. Acknowledged by name in the final report.",
  },
  {
    title: "Bunches of Boroughs: Consolidating Municipalities in Allegheny County",
    role: "Author",
    outlet: "Cornell Policy Group (formerly Roosevelt Institute)",
    date: "Spring 2022",
    format: "Policy Memo",
    dek: "Policy proposal examining the case for municipal consolidation in Allegheny County, Pennsylvania as a mechanism for improving governance and fiscal efficiency. Available upon request.",
  },
  {
    title:
      "Introducing Opioid Fatality Harm-Reduction Methods in West Virginia",
    role: "Author",
    outlet: "Cornell Policy Group (formerly Roosevelt Institute)",
    date: "Fall 2021",
    format: "Policy Memo",
    dek: "Policy proposal recommending harm-reduction interventions to address the opioid crisis in West Virginia. Available upon request.",
  },
];

export const appearances: Appearance[] = [
  {
    outlet: "Center for Maritime Strategy",
    title: "Learning from Allied Foreign Shipyards and Utilizing AI",
    date: "2026",
    url: "https://centerformaritimestrategy.org/publications/learning-from-allied-foreign-shipyards-and-utilizing-ai-pier-review-study/",
    format: "Podcast",
    dek: "Discussed my research and first-hand observations from shipyard visits in South Korea as part of the Pier Review study, exploring how allied shipyard practices and AI can inform U.S. shipbuilding.",
  },
  {
    outlet: "American Defense Alliance",
    title: "U.S. Navy Imperatives – Shipbuilding and Fleet Readiness",
    date: "2026",
    url: "https://www.youtube.com/watch?v=vr--hSHaq4k",
    format: "Panel",
    dek: "Panelist at the 2026 Navy & Marine Corps Procurement Conference in Norfolk, Virginia, discussing U.S. Navy shipbuilding and fleet readiness imperatives.",
  },
  {
    outlet: "Center for Maritime Strategy",
    title: "Pier Review: Washington D.C. Report Launch",
    date: "2026",
    url: "https://www.youtube.com/watch?v=ufL8abk6FfY",
    format: "Panel",
    dek: "Served as a panelist at the Washington D.C. launch of Pier Review at the Navy League Building, discussing my contributions to the report — including the South Korea chapter and shipyard visits with ADM James Foggo III — alongside the CMS team.",
  },
  {
    outlet: "AI+ Expo (SCSP)",
    title: "Automation and Innovation in Allied Shipbuilding",
    date: "2026",
    url: "https://vimeo.com/1192722193",
    format: "Panel",
    dek: "Joined the Center for Maritime Strategy panel to share findings from Pier Review, drawing on my research and shipyard visits in South Korea to discuss how allied automation, robotics, and AI practices can strengthen U.S. shipbuilding.",
  },
  {
    outlet: "PBS NewsHour",
    title:
      "College Campuses Become Focus of Debate Over What Constitutes Free Speech",
    date: "2023",
    url: "https://www.pbs.org/newshour/show/college-campuses-become-focus-of-debate-over-what-constitutes-free-speech",
    format: "Television",
    dek: "Featured in a national broadcast segment on the contested boundaries of campus free expression.",
  },
  {
    outlet: "Cornell Daily Sun",
    title: "ChatGPT Generates Buzz Regarding Concerns of Academic Integrity",
    date: "2023",
    url: "https://cornellsun.com/2023/01/30/chatgpt-generates-buzz-regarding-concerns-of-academic-integrity/",
    format: "Press",
    dek: "Quoted on the implications of generative AI tools for university academic integrity policies.",
  },
  {
    outlet: "Cornell Daily Sun",
    title:
      "Campus Residential Advisors Discuss Experiences, Concerns Over Compensation",
    date: "2022",
    url: "https://cornellsun.com/2022/11/17/campus-residential-advisors-discuss-experiences-concerns-over-compensation/",
    format: "Press",
    dek: "Quoted on the working conditions and compensation structure for Cornell residential advisors.",
  },
  {
    outlet: "Pittsburgh Tribune-Review",
    title:
      "Shaler Eagle Scout Reserves Seat for Americans Who Are MIA",
    date: "2018",
    url: "https://archive.triblive.com/local/hampton-shaler/shaler-eagle-scout-reserves-seat-for-americans-who-are-mia/",
    format: "Press",
    dek: "Local coverage of an Eagle Scout project honoring American service members missing in action.",
  },
  {
    outlet: "Pittsburgh Tribune-Review",
    title: "St. Sebastian STEM Class Makes Learning Fun for Students",
    date: "2015",
    url: "https://archive.triblive.com/news/st-sebastian-stem-class-makes-learning-fun-for-students/",
    format: "Press",
    dek: "Local coverage of a community STEM education initiative.",
  },
];

export const citations: Citation[] = [
  {
    institution: "European Parliamentary Research Service",
    title:
      "Briefing cited \"AusAID Can Take USAID's Place in the Pacific Islands\"",
    date: "2025",
    url: "https://www.europarl.europa.eu/thinktank/en/document/EPRS_BRI(2025)772875",
    dek: "EPRS briefing on Pacific aid policy citing the ASPI Strategist piece.",
  },
  {
    institution: "National Indigenous Times",
    title: "US Support to Maintain Foreign Aid for Pacific Nations",
    date: "2025",
    url: "https://nit.com.au/16-04-2025/17434/us-support-to-maintain-foreign-aid-for-pacific-nations",
    dek: "Quoted directly from the ASPI Strategist article 'AusAID Can Take USAID's Place in the Pacific Islands'.",
  },
];
