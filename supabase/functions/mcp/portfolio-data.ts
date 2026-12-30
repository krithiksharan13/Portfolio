// ---------------------------------------------------------------------------
// Portfolio content for the MCP server (read-only).
//
// SOURCE OF TRUTH for the website UI is `src/data/*` in this repo. This file is
// a plain-data mirror for the Deno edge function (which cannot import the React
// data modules - they pull in image assets and JSX). Keep the two in sync when
// content changes; there is no build step linking them yet.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Krithik Sharan S A",
  headline: "A Data Analyst who transforms numbers into narratives.",
  location: "Leeds, England",
  currentRoles: [
    "Market Research Analyst at INOOKEY (Birmingham, UK)",
    "Shift Manager at I am Doner (Leeds, UK)",
    "MSc Data Science and Analytics graduate (Distinction), University of Leeds",
  ],
  links: {
    website: "https://krithiksharan.vercel.app",
    email: "krithiksharan13@gmail.com",
    linkedin: "https://www.linkedin.com/in/krithiksharan",
    github: "https://github.com/krithiksharan13",
  },
};

export const about =
  "Krithik Sharan is a data analyst drawn to structure and clarity - where others see chaos, he sees patterns. His path into data science started with a love of probability and a desire to solve real-world problems, and has taken him through fintech, business intelligence, and risk analytics. A project he is proud of: digitising decades of investment data at Radiant Ventures, blending data migration, change management, and human connection - building master tables from scratch and helping financial veterans adopt new workflows. He has hands-on experience with SQL, Python, Power BI, R, and a background in risk assessment, A/B testing, and UI design, delivering insights that reduced losses, accelerated decisions, and improved retention. He completed an MSc in Data Science and Analytics at the University of Leeds with Distinction in November 2026, going deeper into research and machine learning. Outside work he is a completionist gamer (RPGs, FPS, puzzles) and a keen sportsman - he captained his school's first football, volleyball, and basketball teams in South Tamil Nadu and later played university-level volleyball. He is based in Leeds, England and is happy to talk over coffee or a plate of biryani.";

export const professionalExperiences = [
  {
    role: "Market Research Analyst",
    company: "INOOKEY - Birmingham, United Kingdom",
    duration: "January 2026 - Present",
    description: "Remote internship turning market data into insight for sales, marketing and leadership teams.",
    achievements: [
      "Automated 3+ web scraping and ETL pipelines using Python and n8n, eliminating repetitive manual data collection.",
      "Built 30+ interactive Power BI and Tableau dashboards for sales, marketing, and leadership teams.",
      "Reduced reporting turnaround time by 60% through automated data ingestion and dashboard refresh pipelines.",
      "Increased customer acquisition by 25% by delivering data-driven market insights and opportunity analysis.",
    ],
  },
  {
    role: "Student Consultant",
    company: "Aevum Foundry AI - London, United Kingdom",
    duration: "August 2026 - September 2026",
    description: "Remote consultancy placement with a UK start-up building private, on-device AI for education, completed in a team of five as the work experience part of my MSc.",
    achievements: [
      "Led product development on a feasibility study into affordable, privacy-first assistive communication (AAC) for people who can't reliably speak or type.",
      "Assessed symbol-based, eye-gaze, gesture, silent-speech and muscle-based inputs, and benchmarked established providers such as Tobii Dynavox, Smartbox and PRC-Saltillo.",
      "Identified affordability and portability as the market gap, with UK eye-gaze devices costing from about £4,700 to over £8,000.",
      "Turned an open brief into a clear direction, steering the concept from a physical device to a software-only platform that runs on tablets schools already own.",
      "Designed the architecture for the Aevum Passport & Dynamic AAC Keyboard: an offline-first, traceable rule-based engine with encrypted on-device profiles, portable through the Open Board Format.",
      "Built UK GDPR, the ICO Children's Code, and symbol and voice licensing into the concept from the start.",
      "Sized the need in England at 538,547 pupils with EHC plans and 24,499 schools, and presented the final pitch to the client on 24 September 2026.",
    ],
  },
  {
    role: "AI Automation Engineer",
    company: "INOOKEY - Birmingham, United Kingdom",
    duration: "November 2025 - January 2026",
    description:
      "Working with N8N automations and workflows based on client requirements.",
    achievements: [
      "Working with N8N automations and workflows based on client requirements",
      "Automated 2 client-facing workflows using n8n, resulting in a 30% reduction in manual effort and 25% faster process turnaround.",
      "Identified 8+ critical business and technical weak spots by developing a Business Risk & Loophole Assessment Report for a major project, improving overall risk visibility.",
      "Conducted competitor market analysis across ~10 competitors, uncovering 3+ market gaps and proposing 2 strategic recommendations to support product positioning.",
    ],
  },
  {
    role: "Data Analyst-BI Developer",
    company: "Radiant Ventures",
    duration: "November 2024 - September 2025",
    description:
      "Investment risk professional who reduced client losses by 25% through data-driven A/B testing and portfolio analysis, and cut workflow redundancy by 40% through cross-functional collaboration.",
    achievements: [
      "Designed and executed A/B tests on risk communication involving over 250 users and ₹30+ Lakh in investments, resulting in a 25% reduction in investment losses and increased preference for low-risk products.",
      "Conducted portfolio audits and flagged anomalies for 15+ clients; completed over 100 investment risk assessments.",
      "Collaborated with Sales, Product, and Compliance teams to reduce workflow redundancy by 40% and improve team throughput by 10%.",
      "Contributed insights that influenced product strategy, compliance, and investment design, reducing overall losses by 5%.",
      "Analyzed risk profiles for 100+ investment opportunities, accelerating decision-making by 10%.",
      "Migrated investment data from physical formats to digital systems.",
      "Designed and delivered 10+ reports and interactive dashboards, contributing to a 15% reduction in turnaround time for investment reviews.",
    ],
  },
  {
    role: "Data Analyst Intern",
    company: "Unified Mentor",
    duration: "January 2024 - June 2024",
    description:
      "Led exploratory data analysis that improved trend detection by 10%, built dashboards enhancing insight delivery by 15%, and contributed ideas that accelerated decisions by 20%.",
    achievements: [
      "Spearheaded exploratory data analysis, contributing to a 10% increase in identifying revenue-generating trends, patterns, and anomalies.",
      "Crafted visualizations, reports, and dashboards, resulting in a 15% improvement in communicating actionable insights to stakeholders.",
      "Offered ideas in brainstorming sessions that led to 20% faster decision-making and a 5% reduction in error margin.",
    ],
  },
  {
    role: "Junior Data Analyst Intern",
    company: "Shopup",
    duration: "2022 - 2023",
    description:
      "Assisted in data collection, cleaning, and preliminary analysis. Developed skills in SQL, Python, and data visualization tools.",
    achievements: [
      "Provided 50+ reports to stakeholders and the finance team for the yearly audit using SQL, BigQuery and Metabase.",
      "Used Python to generate reports, extract data from Metabase, and email them to 8+ departments.",
      "Increased data-extraction efficiency by 20% using SQL queries.",
      "Documented and updated nearly 500+ reports, decreasing cost of execution by 5%.",
      'Worked on the basics of a user/stakeholder portal called "infinity portal" using GoLang (internship project).',
    ],
  },
];

export const otherExperiences = [
  {
    role: "Shift Manager",
    company: "I am Doner - Leeds, United Kingdom",
    duration: "April 2026 - Present",
    description: "Part-time role running shifts, staffing and daily operations.",
    achievements: [
      "Manage a team of 6, building the weekly rota in Deputy and Excel around individual limits of 20 hours for students and 30 hours for other staff.",
      "Run 4 shifts (29 hours) per week, with full responsibility for opening and closing the store.",
      "Track sales through the Flipdish kiosk system, with takings of up to £2,400 per shift.",
      "Coordinate up to 300 orders per shift and 30-40 per hour at peak, across in-store, Uber Eats, Just Eat, Deliveroo and Flipdish.",
      "Monitor stock levels daily and report shortages to the owners to inform purchasing.",
      "Trained 2 new employees to work independently within a month.",
      "Reduced customer wait times and brought staff no-shows to near zero.",
    ],
  },
  {
    role: "PGT Faculty Officer - Engineering and Physical Sciences",
    company: "Leeds University Union - University of Leeds",
    duration: "November 2025 - June 2026",
    description: "Represented postgraduate taught students across all Engineering and Physical Sciences (EPS) departments.",
    achievements: [
      "Independently established the EPS Social Media Team Pilot Programme and launched the official EPS Student Community Instagram, a faculty-wide channel supporting 100+ students.",
      "Represented students in Office for Students (OfS) meetings, Education Summit 2026, LUU Strategy Meetings, Faculty Officer Senate, and academic alignment and timetabling discussions.",
      "Presented student feedback in FTSEC, ISAB, focus groups and engagement consultations, informing faculty and university decision-making.",
      "Served as a nominee, scoring panel member and judge for the EPS Partnership Awards across multiple categories.",
      "Contributed student perspectives to the National Student Survey (NSS), and feedback and testing to the Student App and UniLeeds App.",
      "Led promotion of the Leeds University Union elections and contributed to LeadLUU campaign content to increase student participation.",
      "Volunteered with The Diversity Blog at LUU's World Unite Festival 2026, promoting inclusivity and student engagement.",
      "Received the Academic Rep of the Year award (EPS Partnership Awards) and a Special Recognition Award (LUU School Rep Celebration).",
    ],
  },
  {
    role: "Event Head - EGN Build-a-thon 2026",
    company: "EGN Ministries - Leeds, United Kingdom",
    duration: "March 2026 - April 2026",
    description: "Led a 2-track Build-a-thon (Hackathon + Pitchathon) end to end, from planning to final presentations.",
    achievements: [
      "Managed 30+ registered teams and around 44 participants, with 12 finalist teams presenting on event day.",
      "Designed the full event flow, including the agenda, judging framework and evaluation criteria.",
      "Secured and coordinated 2 sponsors (EGN Ministries and Featherless AI), managing partnerships, prizes and participant credits.",
      "Onboarded and coordinated 3 industry judges, streamlining evaluation with structured rubrics and scoring sheets.",
      "Built submission workflows that handled entries from 18+ teams across both tracks.",
      "Led participant communication across email and Discord, and hosted and moderated the live event for 3+ hours.",
      "Coordinated venue setup and a 4-person organising team, then ran post-event feedback, 300+ media files and certificates for 30+ recipients.",
    ],
  },
  {
    role: "Freelance UI Designer",
    company: "Org Linked",
    duration: "December 2024",
    description:
      "Helped design the UI of the first version of their official website using Figma.",
    achievements: [
      "Designed a custom user interface tailored to client requirements for a seamless experience across platforms.",
      "Translated complex requirements into an engaging, functional UI, contributing to a 25% boost in user satisfaction.",
      "Focused on clean, maintainable, responsive design.",
    ],
  },
  {
    role: "Freelance Frontend Developer",
    company: "Barani TV",
    duration: "February 2023 - May 2023",
    description:
      "Developed the first version of the responsive website interface for Barani TV, a press and multimedia company in Tirunelveli, using TypeScript, Tailwind CSS, and HTML.",
    achievements: [
      "Developed 100% of the frontend using TypeScript (60%), Tailwind CSS (30%), and HTML (10%).",
      "Created modular, reusable UI components, reducing future development effort by 40%.",
      "Achieved 95%+ responsiveness and cross-browser compatibility.",
      "Delivered a Google Lighthouse Performance Score of 90+.",
    ],
  },
  {
    role: "Design and Marketing Head",
    company: "ProcodeIT",
    duration: "August 2021 - May 2022",
    description:
      "Revived the dormant department coding club by organizing events, building a social media presence, and posting regular content.",
    achievements: [
      "Taught the basics of Premiere Pro to 20+ students virtually.",
      "Created the club's social media presence.",
      "Helped organize 10+ events; created 40+ posters and 10+ invitations.",
      "Grew the club from 20 members to 250+.",
    ],
  },
  {
    role: "Information Technology Intern",
    company: "Ramco Cements Pvt Ltd.",
    duration: "January 2022 - February 2022",
    description:
      "Learned company operations and logistics, assisting with documentation, integrity checking, and analysis.",
    achievements: [
      "Delivered support for team-based IT projects, improving efficiency by 10%.",
      "Completed 25+ assigned tasks ahead of schedule.",
      "Developed internal documentation that reduced miscommunication and errors by 15%.",
    ],
  },
  {
    role: "Video Editor & Media Coordinator",
    company: "TEDxYouth@Vannarpettai",
    duration: "December 2019 - May 2020",
    description:
      "Led video production, sponsor coordination, and live streaming for one of South Tamil Nadu's first TEDx events.",
    achievements: [
      "Edited all event videos (talks, promos, sponsor reels) to TEDx brand standards.",
      "Coordinated with 6+ speakers and team members to finalize video content.",
      "Managed sponsor video integration and communication.",
      "Ran end-to-end live streaming on BigBlueButton.",
      "Played a key role in launching one of South Tamil Nadu's first TEDx events.",
    ],
  },
];

export const minorExperiences = [
  {
    role: "Achievers House Captain",
    company: "Pushpalatha Vidya Mandir",
    duration: "June 2017 - February 2018",
    description:
      "Led the Achiever's House (Blue Team) to a second-place finish in the inter-house competitions.",
    achievements: [
      "Overall Male Individual Champion in the Super Senior Category.",
      "Gold medals in Shot Put, Discus Throw and Javelin Throw (Super Senior Sports Meet 2017-2018).",
      "International English Olympiad - International Rank 134.",
      "International Mathematics Olympiad - State Rank 24.",
    ],
  },
  {
    role: "Under-19 Football Team Captain",
    company: "Pushpalatha Vidya Mandir",
    duration: "2016-2017",
    description:
      "Captained the school football team in the Under-19 category, winning first place in the South Tamil Nadu cluster matches.",
    achievements: [
      "Best Defender of the tournament.",
      "100% penalty goal conversion award.",
      "Gold medal for the 2nd year in a row.",
    ],
  },
  {
    role: "Other Responsibilities",
    company: "Pushpalatha Vidya Mandir",
    duration: "",
    description: "",
    achievements: [
      "10th Grade English Club President",
      "9th Grade Environmental Club Secretary",
      "10th Grade Junior Sports Captain for the Achiever's House (Blue).",
    ],
  },
];

export const portfolioProjects = [
  {
    title: "Blinkit Analysis SQL Project",
    description:
      "Analyzed Blinkit's sales, customer satisfaction, and inventory to extract actionable insights for optimization.",
    tools: ["SQL", "Exploratory Data Analysis"],
    githubUrl:
      "https://github.com/krithiksharan13/BlinkIt-Analysis---SQL-Project.git",
  },
  {
    title: "A/B Testing Analysis: Mutual Fund Risk Label Impact",
    description:
      "A comprehensive A/B testing workflow assessing the impact of visual risk labels on user behaviour in mutual fund selection.",
    tools: ["A/B Testing", "Statistical Analysis", "Python", "Data Visualization"],
    githubUrl:
      "https://github.com/krithiksharan13/A_B-Testing-Analysis-Mutual-Fund-Risk-Label-Impact.git",
  },
  {
    title: "Mutual Fund Risk Indicator",
    description:
      "Machine learning to classify Indian mutual funds into risk categories based on historical performance.",
    tools: ["Python", "Machine Learning", "Streamlit"],
    githubUrl:
      "https://github.com/krithiksharan13/Mutual_Fund_Risk_Predictor.git",
  },
  {
    title: "FnP Sales Analysis",
    description:
      "An Excel dashboard for Ferns and Petals uncovering insights on revenue, customers, and product performance.",
    tools: ["Excel", "DAX", "Data Visualization"],
    githubUrl:
      "https://github.com/krithiksharan13/FnP-Sales-Analysis---Excel-Dashboard.git",
  },
  {
    title: "Quantium Data Analytics Virtual Experience",
    description:
      "Analyzed supermarket chip purchase data to understand customer behaviour and evaluate a new store-layout trial.",
    tools: ["Python", "Pandas", "Matplotlib", "PowerPoint"],
    githubUrl: "https://github.com/krithiksharan13/Quantium-Virtual-Internship.git",
  },
  {
    title: "Amazon Sales Data Dashboard",
    description:
      "Exploratory data analysis of sales trends, profitability, and regional performance on Amazon.",
    tools: ["Power BI", "Python", "Excel", "Jupyter Notebook"],
    githubUrl:
      "https://github.com/krithiksharan13/Unified_Mentor_Amazon_Sales_Dashboard.git",
  },
  {
    title: "BCG GenAI Job Simulation",
    description:
      "An AI-powered financial chatbot interpreting company performance from 10-K filings using NLP.",
    tools: ["Python", "Pandas", "NLP", "Jupyter Notebook", "Prompt Engineering"],
    githubUrl:
      "https://github.com/krithiksharan13/BCG-GenAI-Job-Simulation-Forage.git",
  },
  {
    title: "Accenture Data Analytics & Visualization",
    description:
      "Applied data analytics and visualization to help a social media company improve its content strategy.",
    tools: ["Excel", "Data Cleaning", "Data Modeling", "Data Visualization"],
    githubUrl:
      "https://github.com/krithiksharan13/Accenture-Data-Analytics-and-Visualization---Forage.git",
  },
  {
    title: "Heart Rate Diagnose Data Analysis",
    description:
      "Analysis of medical data to derive insights from patients with heart-related problems.",
    tools: ["Python", "Pandas", "Excel", "Tableau"],
    githubUrl:
      "https://github.com/krithiksharan13/Unified_Mentor_Heart_Rate_Analysis.git",
  },
  {
    title: "British Airways Data Science Internship",
    description:
      "Analyzed customer reviews and built predictive models to forecast customer buying behaviour for British Airways.",
    tools: ["Python", "Jupyter Notebook", "Pandas", "Scikit-learn"],
    githubUrl:
      "https://github.com/krithiksharan13/British-Airways-Data-Science---Forage.git",
  },
  {
    title: "TATA Data Visualization Internship",
    description:
      "Power BI dashboards analyzing retail sales data to support C-level decision-making.",
    tools: ["Power BI", "Data Analysis", "Business Strategy"],
    githubUrl: "https://github.com/krithiksharan13/TCS-Virtual-Internship.git",
  },
  {
    title: "PwC Switzerland Power BI Experience",
    description:
      "Power BI dashboards for call centre, customer retention, and D&I to drive strategic business decisions.",
    tools: ["Power BI", "Trend Analysis", "Customer Churn Analysis"],
    githubUrl: "https://github.com/krithiksharan13/PwC-Switzerland-Power-BI.git",
  },
];

export const hackathonProjects = [
  {
    title: "Moneyball Scout - AQX Sports Analytics Data Bowl 4.0",
    description: "A scouting tool that prices every regular player in Europe's Big 5 football leagues (19,400 player-seasons, 2019/20 to 2025/26) and flags the ones the transfer market undervalues. In a walk-forward backtest, its picks grew in value 38% more than comparable players over two years. Took 3rd place in a data bowl with 208 participants.",
    githubUrl: "https://github.com/krithiksharan13/moneyball-scout",
    liveUrl: "https://moneyball-scout-i4jmrkyytwz3guryvenkpg.streamlit.app/",
    tools: [
      "Python",
      "LightGBM",
      "Machine Learning",
      "Streamlit",
      "Plotly",
      "Google Gemini",
    ],
    result: "3rd Place",
  },
  {
    title: "SharkNinja JailbreakEDU AI Hackathon",
    description:
      "Collaborated with a multidisciplinary team to develop an AI-driven solution for a real-world business challenge set by SharkNinja. Recognised among the top-performing teams. Selected as one of 28 students from across EMEA for the event at the company's Battersea office in London, 27-28 July 2026. Associated with the University of Leeds.",
    result: "Top 5",
  },
  {
    title: "AI in the Box Hackathon",
    description:
      "Built 'Brow-Code?' with Team WASD: a unified development environment merging an AI-powered C++ learning playground (Gemini code generation, in-browser execution, algorithm visualiser, AI debugger) with a real-time multiplayer JavaScript battle arena, all running in-browser on BrowserPod. AI in the Box Hackathon 2026 (Leeds AI Society x Leaning Technologies, University of Leeds). Reached the Top 10 finalist round.",
    githubUrl: "https://github.com/krithiksharan13/Brow-Code",
    liveUrl: "https://brow-code.vercel.app",
    tools: ["Vite", "React", "Google Gemini 2.5 Flash", "BrowserPod", "JSCPP", "WebSockets", "Node.js"],
    result: "Top 10 Finalist",
  },
  {
    title: "The Carbon Reality Project - Data & AI Hackathon 2026",
    description: "An interactive dashboard asking whether countries are really cutting emissions or just moving them abroad. It combines 380+ energy and emissions files covering 231 countries, and compares the emissions each country produces with those it consumes. Built for the Earth, Environment & Climate track at the University of Leeds.",
    githubUrl: "https://github.com/krithiksharan13/Data-and-AI-Hackathon-2026",
    liveUrl: "https://illusionofclimateprogression.netlify.app/",
    tools: ["Python", "Pandas", "NumPy", "Plotly.js", "Jupyter Notebook"],
    result: "Submission",
  },
  {
    title: "LeedsHack 2026: Athena",
    description: "A student-led reimagining of Minerva, the University of Leeds' learning platform, paired with a refreshed mobile app. Athena brings timetables, learning, attendance and community into one dashboard, with gamified progress and early alerts for students at risk of disengaging. An academic prototype, not affiliated with the University.",
    githubUrl: "https://github.com/krithiksharan13/The-Aegis",
    liveUrl: "https://6988763ced27c437aed64f48--cute-kringle-0d5701.netlify.app",
    tools: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "Tailwind CSS"],
    result: "Submission",
  },
  {
    title: "CheerpJ 2025",
    description:
      "A fully interactive GameBoy-style web console built with only HTML, CSS, and vanilla JavaScript, capable of running Java .jar games in the browser via CheerpJ 3.0. CheerpJ Hackathon 2025 winner.",
    githubUrl: "https://github.com/krithiksharan13/CheerPJ-2025",
    liveUrl: "https://cheer-pj-2025.vercel.app/",
    result: "Winner",
  },
  {
    title: "AETHRA GLOBAL IDEATHON 2025: VoiceCity",
    description:
      "Reimagining urban accessibility through community-driven data and AI-powered technology. Finalist among 250+ submissions, with an honorable mention.",
    githubUrl: "https://github.com/krithiksharan13/AETHRA-GLOBAL-IDEATHON-2025",
    liveUrl: "https://aethra-global-ideathon-2025.onrender.com/",
    result: "Finalist - Honorable Mention",
  },
  {
    title: "Spooky Maze - Escape the Alchemist's Study",
    description:
      "An AI-powered, web-based, point-and-click puzzle horror game built for the Horror Hacks Hackathon.",
    githubUrl: "https://github.com/krithiksharan13/Horror-Hacks-Hackathon-2025",
    liveUrl: "https://horror-hacks-hackathon-2025.onrender.com/",
    result: "Honorable Mention",
  },
  {
    title: "Polyglot Harmony AI Bot",
    description:
      "A tool that helps people communicate naturally in their own voice, without linguistic friction. Hack4Unity Hackathon - 5th of 90+ submissions.",
    githubUrl:
      "https://github.com/krithiksharan13/Hack4Unity-Polyglot-Harmony-AI-Bot",
    liveUrl: "https://polyglot-harmony-ai-bot.onrender.com/",
    result: "5th place",
  },
  {
    title: "DevOne Hack",
    description:
      "The portfolio website itself, built and submitted for the DevOne Hack hackathon.",
    githubUrl:
      "https://github.com/krithiksharan13/Portfolio",
    liveUrl: "https://krithiksharan.vercel.app/",
    result: "Submission",
  },
];

export const honours = [
  {
    title: "Special Recognition Award",
    issuer: "Leeds University Union",
    date: "May 2026",
    associatedWith: "University of Leeds",
    description:
      "Nominated by fellow colleagues who work towards improving the student experience at the University of Leeds.",
  },
  {
    title: "Academic Rep of the Year (Faculty of EPS) - Winner",
    issuer: "University of Leeds",
    date: "Apr 2026",
    associatedWith: "University of Leeds",
    description:
      "Awarded for outstanding contribution to student representation, following nomination by 10+ students and staff. Recognised for engaging with peers and university stakeholders, advocating student perspectives, and driving academic improvements.",
  },
];

export const talks = [
  {
    title: "Panel Talk: The Learner Experience",
    type: "Panel",
    event: "Genio Town Hall",
    date: "2026",
    description: "Joined a panel of students from different universities in front of 100+ Genio employees, discussing higher education, student life, balancing studies and how AI is shaping the way we learn. My first panel discussion, invited by one of the judges I met at LeedsHack 2026.",
  },
  {
    title: "Forecasting the Beautiful Game",
    type: "Research Poster",
    event: "Leeds Annual Statistical Research Workshop (LASR), University of Leeds",
    date: "29-30 June 2026",
    description: "Presented a research poster on Bayesian inference and graphical models for World Cup 2026 prediction, covering the methodology, the 50,000-run tournament simulation and forecast calibration.",
  },
];

export const academicProjects = [
  {
    title: "Bayesian Networks for Software Vulnerability Risk",
    tag: "Postgraduate",
    subtitle: "MSc Dissertation | School of Mathematics, University of Leeds, August 2026",
    overview: "My MSc dissertation models software vulnerabilities as a joint probability distribution instead of predicting a single severity score. Combining topics learned from vulnerability descriptions with weakness categories and CVSS metrics, the Bayesian Network can work from partial evidence, reason backwards from severity to likely causes, and quantify its uncertainty.",
    methods: [
      "Cleaned National Vulnerability Database records from 2010 to 2026 and filtered them to CVSS v3.x",
      "Latent Dirichlet Allocation to extract 30 topics from free-text vulnerability descriptions",
      "Bayesian Network linking topics, weakness categories (CWE) and CVSS metrics to severity",
      "Compared a domain-knowledge network with one learned from the data by hill-climbing",
      "Benchmarked against OLS regression, multinomial logistic regression and Random Forest",
    ],
    tools: [
      "R",
      "bnlearn",
      "topicmodels",
      "ggplot2",
      "Python",
      "Pandas",
    ],
    results: [
      "Built the analysis on 234,470 vulnerability records",
      "SQL injection was the most severe weakness group, with 49% of records rated Critical, while 90% of cross-site scripting records were rated Medium",
      "The network answers partial-evidence, backward and what-if queries that the benchmark models were not built to handle",
      "Found and fixed two weakness-mapping errors affecting more than 19,000 records before modelling",
    ],
    githubUrl: "https://github.com/krithiksharan13/MSc-Dissertation",
  },
  {
    title: "Forecasting the Beautiful Game: World Cup 2026 Prediction",
    tag: "Postgraduate",
    subtitle: "Research Poster | Leeds Annual Statistical Research Workshop (LASR) 2026",
    overview: "A research poster on forecasting international football tournaments with Bayesian inference and probabilistic graphical models. It moves beyond single predictions to calibrated probabilities that explicitly quantify uncertainty.",
    methods: [
      "Extended Dixon-Coles goal model, fitted to over a decade of international match data",
      "Bayesian updating of team strength, expressed as a probabilistic graphical model",
      "50,000 simulations of the FIFA World Cup 2026",
      "Calibration check on held-out matches",
    ],
    tools: [
      "Python",
      "SciPy",
      "PyMC",
      "Pandas",
      "Matplotlib",
    ],
    results: [
      "Estimated tournament-winning probabilities for the leading contenders, including a pre-tournament 12.32% for Argentina",
      "Produced a transparent, interpretable framework that extends to other decisions under uncertainty",
      "Presented at LASR 2026, University of Leeds, on 29-30 June 2026",
    ],
    githubUrl: "https://github.com/krithiksharan13/LASR-Academic-Poster",
  },
  {
    title: "Leeds Crime Patterns: A Comparative Analysis of Student Areas",
    tag: "Postgraduate",
    subtitle: "Group Data Analysis Project | University of Leeds",
    overview:
      "Examined 12 months of street-level crime data in Leeds to identify whether student-heavy wards exhibit a statistically distinct crime profile compared to city-centre and other residential areas.",
    methods: ["Choropleth mapping", "Comparative statistics", "Temporal analysis"],
    tools: ["Python 3.9+", "Pandas", "GeoPandas", "Matplotlib"],
    results: [
      "City-centre wards are outliers due to commercial crime (e.g. shoplifting).",
      "Student residential wards show higher proportional burglary and vehicle crime.",
      "Clear seasonal 'October spike' aligned with the university population's return.",
    ],
    githubUrl: "https://github.com/krithiksharan13/leeds-crime-patterns",
  },
  {
    title: "Dog Rehoming Time Analysis",
    tag: "Postgraduate",
    subtitle: "Coursework: R Statistics | University of Leeds",
    overview:
      "A statistical investigation into whether dog breed influences rehoming time in animal shelters, using classical probability modelling and inference.",
    methods: [
      "Distribution fitting: Exponential, Gamma, Lognormal",
      "Confidence intervals and hypothesis testing",
      "Pairwise breed comparisons",
    ],
    tools: ["R", "Base R graphics", "Classical statistical inference"],
    results: [
      "Rehoming time is right-skewed and non-normal.",
      "Gamma and Lognormal models fit best.",
      "Mean rehoming time is below 27 weeks.",
      "Breed does not significantly affect rehoming time.",
    ],
    githubUrl:
      "https://github.com/krithiksharan13/A-Statistical-Investigation-of-the-Rehoming-Time-of-Shelter-Dogs-",
  },
  {
    title: "Global Climate Attitudes Modelling",
    tag: "Postgraduate",
    subtitle: "Machine Learning Project | UNDP Peoples' Climate Vote 2024 Dataset",
    overview:
      "Supervised and unsupervised learning on the UNDP Peoples' Climate Vote 2024 dataset to analyse global climate attitudes.",
    methods: [
      "Feature engineering (68 features)",
      "Binary classification",
      "K-Means clustering on country-level aggregates",
    ],
    tools: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
    results: [
      "Logistic Regression achieved 82.8% accuracy.",
      "Attitudes dominate predictive power over demographics.",
      "K-Means clustering revealed a strong Global North-South divide.",
    ],
    githubUrl:
      "https://github.com/krithiksharan13/global-climate-attitudes-modelling",
  },
  {
    title: "Crowd Detection for Social Distance Monitoring",
    tag: "Undergraduate",
    subtitle:
      "Final Year B.Tech Project - Information Technology | SSN College of Engineering, June 2022",
    overview:
      "An AI-based surveillance system that automatically detects violations of social distancing norms from CCTV video feeds using deep learning and computer vision.",
    methods: [
      "YOLOv3 (COCO-trained) for object detection",
      "Perspective transformation and Euclidean distance calculations",
    ],
    tools: ["Python 3.9.1", "OpenCV", "NumPy", "SciPy", "Google Colab"],
    results: [
      "Improved accuracy via dynamic thresholding.",
      "Effective performance on PETS2009 and real-world CCTV footage.",
      "Outputs generated in both original and bird's-eye views.",
    ],
    githubUrl:
      "https://github.com/krithiksharan13/Crowd-Detection-for-Social-Distance-Monitoring",
  },
];

export const competitions = [
  {
    title: "International Quant Championship 2026",
    position: "32nd in the UK",
    issuer: "WorldQuant BRAIN",
    date: "May - Jun 2026",
    summary: "Qualified for Stage 2 of WorldQuant BRAIN's global quantitative finance competition, finishing 32nd among UK teams and 4,382nd worldwide.",
    highlights: [
      "Placed in the top 20% of teams globally in Stage 1.",
      "Developed and submitted 19 high-scoring alphas as a team over three weeks.",
      "Climbed from 82nd to 32nd in the UK and from 14,355th to 4,382nd globally.",
      "Ranked 22nd in the UK and around 1,050th globally before the final evaluation on WorldQuant's hidden dataset.",
      "Alpha research, signal design and rapid iteration",
      "Hands-on lesson in overfitting, robustness and out-of-sample validation",
    ],
  },
  {
    title: "WorldQuant Challenge",
    position: "Gold Level",
    issuer: "WorldQuant BRAIN",
    date: "2026",
    summary: "Reached Gold level in the individual challenge, earning the opportunity to join the WorldQuant BRAIN program as a consultant and to compete in the International Quant Championship.",
    highlights: [
      "Started with almost no background in quantitative finance, learning through workshops, online lectures and tutorials.",
      "Built, tested and submitted trading signals (alphas) across many iterations to progress from Level 1 to Gold.",
      "Quantitative research and data-driven thinking",
      "Persistence through repeated testing and refinement",
    ],
  },
  {
    title: "SimVenture Evolve! 26",
    position: "£1M+ Valuation",
    issuer: "SimVenture",
    date: "2026",
    summary: "Competed with team Shift Happens against more than 150 teams worldwide in a business simulation, building a bicycle company valued at over £1 million.",
    highlights: [
      "Ran the company quarter by quarter over five simulated years, across R&D, product design, pricing, production, staffing, marketing, sales, finance and sustainability.",
      "Recovered from a first bike that launched at £899 to zero orders by using customer research to move into the Leisure segment and reprice.",
      "Invested in R&D and automation, scaling to roughly 800 bikes a quarter.",
      "Nearly £100K profit a quarter by the final year",
      "Finished debt-free",
      "Kept sustainability above the 75% minimum throughout",
    ],
  },
  {
    title:
      "Innovate, Validate, Pitch! Mini Business Bootcamp (Tech & Innovation)",
    position: "1st Place",
    issuer: "Spark, Discover Enterprise - University of Leeds",
    date: "Feb 2026",
    summary:
      "First place in a competitive pitch-off as part of a half-day enterprise bootcamp for students in the Faculty of Engineering and Physical Sciences.",
    highlights: [
      "Co-developed and pitched 'Memoir', a wedding-related business concept, from idea to validation to final presentation in four hours.",
      "Evaluated by James Chandler, entrepreneur and Leeds graduate, on creativity, commercial awareness, feasibility, and persuasion.",
      "Strengthened skills in enterprise thinking, rapid validation, structured pitching, and collaborative problem-solving.",
    ],
  },
];

export const certificateCategories = [
  {
    name: "Data Analytics",
    certificates: [
      { title: "Learning ChatGPT for Business Analysis", issuer: "LinkedIn Learning", date: "Feb 2026", url: "https://www.linkedin.com/learning/certificates/c980b5a9af5a3bf960575b2a8f6d16b92beba28486d4709c06106636fdf174b0" },
      { title: "Introduction to Web APIs", issuer: "LinkedIn Learning", date: "Jan 2026", url: "https://www.linkedin.com/learning/certificates/01327d0af6d0fc52305231982697cec33e46c8d4baf19e873cf06c7892e8fe79" },
      { title: "Learning SQL Programming", issuer: "LinkedIn Learning", date: "Jan 2026", url: "https://www.linkedin.com/learning/certificates/50b26602e2fc5c3da6d823caddd77636158986a6783742e4ad90fd7c1bc9f921" },
      { title: "R for Data Science: Analysis and Visualization", issuer: "LinkedIn Learning", date: "Jan 2026", url: "https://www.linkedin.com/learning/certificates/84de22107f4440021bca067a9232bcd4fa2b268d6462d0ac76d351f61d0316d5" },
      { title: "2025 Complete SQL Bootcamp from Zero to Hero in SQL", issuer: "Udemy", date: "May 2024" },
      { title: "Data Analyst Skillpath: Zero to Hero in Excel, SQL & Python", issuer: "Udemy", date: "Jul 2024" },
    ],
  },
  {
    name: "AI",
    certificates: [
      { title: "What is Generative AI", issuer: "LinkedIn Learning", date: "Feb 2026", url: "https://www.linkedin.com/learning/certificates/202bb94a3aa0774ee71a506a8105a4cde867d0315f9486e841fdd561cd7007b1" },
      { title: "Artificial Intelligence Creating Video From Photo", issuer: "Udemy", date: "Apr 2025" },
      { title: "Professional Logo Production With Artificial Intelligence", issuer: "Udemy", date: "Apr 2025" },
    ],
  },
  {
    name: "Forage",
    certificates: [
      { title: "Accenture North America - Data Analytics and Visualization Job Simulation", issuer: "Forage", date: "Apr 2025" },
      { title: "British Airways - Data Science Job Simulation", issuer: "Forage", date: "Apr 2025" },
      { title: "Commonwealth Bank - Introduction to Data Science Job Simulation", issuer: "Forage", date: "Mar 2025" },
      { title: "PwC Switzerland - Power BI Job Simulation", issuer: "Forage", date: "Mar 2025" },
      { title: "BCG - GenAI Job Simulation", issuer: "Forage", date: "Mar 2025" },
      { title: "Deloitte Australia - Data Analytics Job Simulation", issuer: "Forage", date: "Feb 2025" },
      { title: "Quantium - Data Analytics Job Simulation", issuer: "Forage", date: "Feb 2025" },
      { title: "Tata Group - Data Visualisation Job Simulation", issuer: "Forage", date: "Feb 2025" },
    ],
  },
  {
    name: "Academic",
    certificates: [
      { title: "Intelligent Mobility: Applied Computer Vision and Deep Learning", issuer: "SSN College of Engineering", date: "Jan 2022" },
      { title: "Computer Graphics", issuer: "NPTEL", date: "Dec 2020" },
      { title: "Programming in Java", issuer: "NPTEL", date: "Nov 2021" },
      { title: "Mastering Data Structures & Algorithms using C and C++", issuer: "Udemy", date: "Dec 2023" },
    ],
  },
  {
    name: "Non-Academic",
    certificates: [
      { title: "The Complete Adobe After Effects Bootcamp: Basic to Advanced", issuer: "Udemy", date: "May 2023" },
    ],
  },
];

export const volunteering = [
  {
    role: "Academic Mentor",
    company: "IntoUniversity - East Centre, Leeds",
    duration: "December 2025 - May 2026",
    description: "Mentored and tutored secondary school students in science and maths, and guided them on university choices.",
    achievements: [
      "Shared advice and experience to help young people think about their future aspirations.",
      "Built meaningful connections with students through friendly, supportive mentoring.",
      "Recognised at the University of Leeds Volunteering Celebration 2025/26 for this work.",
    ],
  },
  {
    role: "LeadLUU Publicity Team Volunteer",
    company: "Leeds University Union",
    duration: "March 2026",
    description: "Helped publicise LeadLUU 2026, the Leeds University Union student leader elections, and encouraged students to vote.",
    achievements: [
      "Proactively signposted students to the elections, explaining when, where and how to vote during the 16-18 March voting period.",
      "Shared campaign flyers directing students to online voting by QR code and in-person voting at the LeadLUU Hub.",
      "Encouraged students to take part in choosing the leaders who represent them.",
    ],
  },
  {
    role: "Student Volunteer - World Unite Festival 2026",
    company: "Leeds University Union",
    duration: "March 2026",
    description: "Volunteered as a Faculty Officer on The Diversity Blog stall at LUU's spring festival celebrating cultures across campus.",
    achievements: [
      "Supported the development and coordination of blog content highlighting inclusive perspectives and student voices, in a segment organised by LUU's Education Officer.",
      "Assisted with event logistics and on-the-ground delivery of the festival.",
    ],
  },
  {
    role: "Event Volunteer - Leeds Economics Conference 2026",
    company: "Leeds Economics Society",
    duration: "March 2026",
    description: "Supported the running of a student conference on economics, finance and policy.",
    achievements: [
      "Helped with venue setup and coordination before panel discussions and keynote sessions.",
      "Supported speakers and attendees during the event.",
      "Captured photo and video content for event promotion and society media.",
    ],
  },
  {
    role: "Self-Organized Volunteer Educator for Government School Rural Children",
    company: "Independent Initiative",
    duration: "November 2024 - August 2025",
    description:
      "Teaching 10-15 students from Classes 6 to 10 from local government schools as a personal initiative.",
    achievements: [
      "Covered Maths, Science, Computer Basics, and English using relatable examples and interactive methods.",
      "Mentored students on spoken English, communication, and confidence-building.",
      "Worked to bridge learning gaps and spark interest in STEM and language skills.",
    ],
  },
  {
    role: "Volunteer Educator & Animal Welfare Advocate",
    company: "InAmigos Foundation",
    duration: "February 2024 - March 2024",
    description:
      "Contributed to education and animal welfare initiatives through online teaching and community service.",
    achievements: [
      "Taught 10+ children through online platforms.",
      "Fed stray animals and arranged vaccinations.",
      "Collected and recycled 50kg+ of plastics.",
    ],
  },
  {
    role: "Active Volunteer & Event Organizer",
    company: "SSN YRC",
    duration: "June 2019 - July 2021",
    description:
      "Participated in community well-being initiatives.",
    achievements: [
      "Coordinated blood donation camps.",
      "Contributed to village help camps for underserved communities.",
      "Participated in lake- and beach-cleaning rallies.",
    ],
  },
  {
    role: "Chief Video Editor",
    company: "TEDxYouth@Vannarpettai",
    duration: "May 2020 - April 2021",
    description:
      "Led video production and editing for one of South Tamil Nadu's first TEDx events.",
    achievements: [
      "Edited all event videos to TEDx brand standards.",
      "Coordinated with 6+ speakers to finalize content.",
      "Ran end-to-end live streaming on BigBlueButton.",
    ],
  },
];

export const education = [
  {
    institution: "The University of Leeds",
    location: "Leeds, England",
    degree: "Master of Science in Data Science and Analytics with Work Experience",
    duration: "September 2025 - November 2026",
    grade: "Distinction",
    coreModules: [
      "Data Science",
      "Learning Skills through Case Studies",
      "Dissertation in Data Science and Analytics",
    ],
    electiveModules: [
      "Machine Learning",
      "Programming for Data Science",
      "Big Data and Consumer Analytics",
      "Statistical Learning",
      "Statistical Theory and Methods",
      "Business Analytics and Decision Science",
    ],
  },
  {
    institution: "SSN College of Engineering",
    location: "Chennai, Tamil Nadu",
    degree: "Bachelor of Technology in Information Technology",
    duration: "2018 - 2022",
    grade: "GPA: 8.2",
    coreModules: [
      "Problem Solving and Programming in Python",
      "Database Management Systems and Applications",
      "Advanced Data Structures",
      "Artificial Intelligence Concepts and Algorithms",
      "Big Data Engineering",
      "Machine Learning Fundamentals",
    ],
    electiveModules: [
      "Fundamentals of Digital Image Processing",
      "Real Time Embedded Systems",
      "Reactive Programming",
      "Introduction to Deep Learning",
      "Programming in Java",
      "Professional Ethics",
    ],
  },
  {
    institution: "Pushpalatha Vidya Mandir",
    location: "Tirunelveli, Tamil Nadu",
    degree: "Senior Secondary Education (CBSE)",
    duration: "Grades 11 & 12",
    grade: "95.4%",
  },
  {
    institution: "Pushpalatha Vidya Mandir",
    location: "Tirunelveli, Tamil Nadu",
    degree: "Secondary Level of Education (CBSE)",
    duration: "Grades 9 & 10",
    grade: "CGPA: 10",
  },
];
