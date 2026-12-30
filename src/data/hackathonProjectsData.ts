import sharkninjaPresentation from '@/assets/hackathon/sharkninja-presentation.webp';
import moneyballAward from '@/assets/hackathon/moneyball-award.webp';
import leedshackTeam from '@/assets/hackathon/leedshack-team.webp';
import leedshackAthena from '@/assets/hackathon/leedshack-athena.webp';
import sharkninjaTeam from '@/assets/hackathon/sharkninja-team.webp';
import sharkninjaCohort from '@/assets/hackathon/sharkninja-cohort.webp';
import aiInTheBoxCertificate from '@/assets/hackathon/ai-in-the-box-certificate.webp';
import browCodeTeam from '@/assets/hackathon/brow-code-team.webp';

export interface HackathonProjectImage {
  src: string;
  alt: string;
}

export interface HackathonProjectSection {
  heading: string;
  items: string[];
}

export interface HackathonProject {
  title: string;
  description: string;
  githubUrl?: string;
  liveUrl?: string;
  isWinner?: boolean;
  position?: string;
  tools?: string[];
  sections?: HackathonProjectSection[];
  people?: { heading: string; names: string[] };
  images?: HackathonProjectImage[];
}

export const hackathonProjects: HackathonProject[] = [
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
    position: "3rd Place",
    sections: [
      {
        heading: "What it does",
        items: [
          "Undervalued Board: ranks players by the gap between model value and market value, with filters and shortlist export.",
          "Find Similar: suggests affordable players who are statistically similar to a star, with a side-by-side radar.",
          "Scouting Report: a player's profile, value history and an AI-written report grounded only in the numbers shown.",
          "Backtest: season-by-season evidence that the signal works.",
        ],
      },
      {
        heading: "How it was built",
        items: [
          "Joined Understat performance data to Transfermarkt values with strict name matching, covering 98.8% of player-seasons with 900+ minutes.",
          "LightGBM value model reaching R² 0.85 on log market value, with every prediction made out-of-fold and grouped by player.",
          "Cosine similarity on standardised per-90 profiles for player comparisons.",
          "Walk-forward backtest against a control group matched on season, age band and value quintile.",
        ],
      },
      {
        heading: "Results",
        items: [
          "+38% value growth against comparable players and a 68% hit rate across 125 picks.",
          "A naive scout picking on expected goals and assists alone (npxG + xA per 90) managed +6% and 56%.",
          "Each of the five seasons' shortlists beat its peers.",
          "About 45% of the model's signal comes from team strength and league: the market pays for the badge.",
        ],
      },
      {
        heading: "Limitations",
        items: [
          "Understat has no defensive actions, so defenders are judged only on ball progression.",
          "The 2019/20 results are flattered by the post-COVID market rebound; the other four seasons still beat their peers by 25% to 34%.",
          "Market values are crowd estimates, not transfer fees.",
        ],
      },
    ],
    people: {
      heading: "Team",
      names: [
        "Krithik Sharan S A",
        "Uday Kiran Reddy Mule",
      ],
    },
    images: [
      { src: moneyballAward, alt: "Third Place Honors announcement from Devpost" },
    ],
  },
  {
    title: 'SharkNinja JailbreakEDU AI Hackathon',
    description:
      'Collaborated with a multidisciplinary team to develop an AI-driven solution for a real-world business challenge set by SharkNinja. Recognised among the top-performing teams through iterative problem-solving, mentorship, and final pitching. Selected as one of 28 students from across EMEA for the event at the company\'s Battersea office in London, 27-28 July 2026. Associated with the University of Leeds.',
    position: 'Top 5',
    images: [
      { src: sharkninjaPresentation, alt: 'With my team at the SharkNinja JailbreakEDU AI Hackathon' },
      { src: sharkninjaTeam, alt: "Krithik's team with their certificates at the SharkNinja JailbreakEDU showcase" },
      { src: sharkninjaCohort, alt: 'The full SharkNinja JailbreakEDU AI Hackathon cohort' },
    ],
  },
  {
    title: 'AI in the Box Hackathon',
    description:
      'Built "Brow-Code?" with Team WASD - a unified development environment that merges an AI-powered C++ learning playground with a real-time multiplayer JavaScript battle arena, all running in-browser on BrowserPod. Reached the Top 10 finalist round.',
    position: 'Top 10 Finalist',
    githubUrl: 'https://github.com/krithiksharan13/Brow-Code',
    liveUrl: 'https://brow-code.vercel.app',
    tools: [
      'Vite',
      'React',
      'Google Gemini 2.5 Flash',
      'BrowserPod',
      'JSCPP',
      'WebSockets',
      'Node.js',
    ],
    sections: [
      {
        heading: 'Learn - AI C++ playground',
        items: [
          'AI code generation: describe a problem in plain English and Gemini writes the C++.',
          'Instant in-browser execution via BrowserPod and JSCPP - no local toolchain.',
          'Algorithm visualiser: steps through complex logic as a sequence of readable states.',
          'AI debugger: identifies the error line, explains the cause, and proposes a fix.',
        ],
      },
      {
        heading: 'Game - multiplayer JS battle arena',
        items: [
          'Multiplayer rooms: create a room, share the link, and battle head-to-head.',
          'Algorithmic JavaScript puzzles - solve faster than your opponent to win rounds.',
          'Sandboxed execution in an isolated Node.js VM for safe judging.',
        ],
      },
      {
        heading: 'The brief',
        items: [
          'AI in the Box Hackathon 2026 at Helix, University of Leeds (2-3 May), run by the Leeds AI Society with Leaning Technologies.',
          'Rule #1: every project must run on BrowserPod - an in-browser WebAssembly compute sandbox.',
          'Judged on creativity, technical sophistication, impact, and design/UX.',
        ],
      },
    ],
    people: {
      heading: 'Team WASD',
      names: [
        'Krithik Sharan Suresh Alagianayagi',
        'Uday Kiran Reddy Mule',
        'Haritej Karimisetti',
        'Asjad Moiz Khan',
      ],
    },
    images: [
      { src: browCodeTeam, alt: 'Team WASD demoing Brow-Code? at the AI in the Box Hackathon' },
      { src: aiInTheBoxCertificate, alt: 'AI in the Box Hackathon certificate of participation' },
    ],
  },
  {
    title: "The Carbon Reality Project - Data & AI Hackathon 2026",
    description: "An interactive dashboard asking whether countries are really cutting emissions or just moving them abroad. It combines 380+ energy and emissions files covering 231 countries, and compares the emissions each country produces with those it consumes. Built for the Earth, Environment & Climate track at the University of Leeds.",
    githubUrl: "https://github.com/krithiksharan13/Data-and-AI-Hackathon-2026",
    liveUrl: "https://illusionofclimateprogression.netlify.app/",
    tools: ["Python", "Pandas", "NumPy", "Plotly.js", "Jupyter Notebook"],
    sections: [
      {
        heading: "What we built",
        items: [
          "Carbon outsourcing map showing the gap between production-based and consumption-based emissions.",
          "Carbon Accountability Score (0-100) combining consumption, outsourcing and GDP per capita, adjusted for real reductions.",
          "Hidden Emissions Index flagging countries whose domestic emissions fell while consumption emissions stayed flat or rose.",
          "Energy explorer with a yearly slider (1990-2023) comparing fossil fuels, renewables and CO₂.",
        ],
      },
      {
        heading: "How it was built",
        items: [
          "Reshaped and merged 380+ EIA files into one country-year dataset with standardised energy units.",
          "Added consumption-based emissions from Our World in Data and carbon budgets from the Global Carbon Project.",
          "Engineered features for decoupling, CO₂ intensity, per-capita emissions and renewable share.",
        ],
      },
      {
        heading: "What we found",
        items: [
          "Falling domestic emissions can hide pollution that has moved abroad through trade.",
          "Renewable growth alone doesn't guarantee lower emissions: many countries add clean capacity without retiring fossil fuels.",
        ],
      },
    ],
    people: {
      heading: "Team",
      names: ["Krithik Sharan Suresh Alagianayagi", "Uday Kiran Reddy Mule", "Haritej Karimisetti", "Asjad Moiz Khan"],
    },
  },
  {
    title: "LeedsHack 2026: Athena",
    description: "A student-led reimagining of Minerva, the University of Leeds' learning platform, paired with a refreshed mobile app. Athena brings timetables, learning, attendance and community into one dashboard, with gamified progress and early alerts for students at risk of disengaging. An academic prototype, not affiliated with the University.",
    githubUrl: "https://github.com/krithiksharan13/The-Aegis",
    liveUrl: "https://6988763ced27c437aed64f48--cute-kringle-0d5701.netlify.app",
    tools: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "Tailwind CSS"],
    sections: [
      {
        heading: "What we built",
        items: [
          "A dashboard-first web platform for modules, assignments, timetables and student services.",
          "Attendance check-in verified by QR code, location and campus Wi-Fi to prevent remote sign-ins.",
          "Gamified learning with XP and streaks, plus an AI assistant that guides without giving answers away.",
          "Weighted risk scoring that helps staff spot struggling students early.",
        ],
      },
    ],
    people: {
      heading: "Team Athena",
      names: ["Krithik Sharan Suresh Alagianayagi", "Uday Kiran Reddy Mule", "Haritej Karimisetti", "Asjad Moiz Khan"],
    },
    images: [
      { src: leedshackTeam, alt: "At LeedsHack 2026 with Team Athena" },
      { src: leedshackAthena, alt: "The Athena student dashboard" },
    ],
  },
  {
    title: 'CheerpJ 2025',
    description:
      'This is a submission of CheerPJ Hackathon 2025. This project is a fully interactive GameBoy-style web console built using only HTML, CSS, and vanilla JavaScript. It is capable of running Java .jar games directly inside the browser using CheerpJ 3.0, without requiring any local Java installation. The UI simulates the classic handheld console, including a power button, LED indicator, startup animation, cartridge loading, and fully functional A/B, D-Pad, Start, and Select buttons. The project also includes a built-in game loader for .jar files.',
    githubUrl: 'https://github.com/krithiksharan13/CheerPJ-2025',
    liveUrl: 'https://cheer-pj-2025.vercel.app/',
    isWinner: true,
  },
  {
    title: 'AETHRA GLOBAL IDEATHON 2025: VoiceCity',
    description:
      'VoiceCity is our submission for the Aethra Global Ideathon 2025, a project dedicated to reimagining urban accessibility through community-driven data and AI-powered technology. We were finalists among 250+ submissions and received an honorable mention.',
    githubUrl: 'https://github.com/krithiksharan13/AETHRA-GLOBAL-IDEATHON-2025',
    liveUrl: 'https://aethra-global-ideathon-2025.onrender.com/',
    position: 'Finalist - Honorable Mention',
  },
  {
    title: "Spooky Maze - Escape the Alchemist's Study",
    description:
      'Our submission to the Horror Hacks Hackathon - A beginner friendly hackathon centered all about Halloween! Spooky Maze is an AI-powered, web-based, point-and-click puzzle horror game. We challenged ourselves to create a heart-pounding psychological experience using minimal design and eerie ambiance, all within a browser. The game tests a simple question: Can logic survive panic?',
    githubUrl: 'https://github.com/krithiksharan13/Horror-Hacks-Hackathon-2025',
    liveUrl: 'https://horror-hacks-hackathon-2025.onrender.com/',
    position: 'Honorable Mention',
  },
  {
    title: 'Polyglot Harmony AI Bot',
    description:
      'Our submission to the Hack4Unity Hackathon - A beginner friendly hackathon centered around creating an app or software that will create more unity between people! We came in 5th amidst 90+ Submissions. Polyglot Harmony AI Bot was created to help people communicate naturally, in their own voice, without linguistic friction. A tool that understands how we speak - not how a textbook expects us to.',
    githubUrl: 'https://github.com/krithiksharan13/Hack4Unity-Polyglot-Harmony-AI-Bot',
    liveUrl: 'https://polyglot-harmony-ai-bot.onrender.com/',
    position: '5th',
  },
  {
    title: 'DevOne Hack',
    description:
      'This project was built and submitted as part of the DevOne Hack hackathon. This repository was created to push the project to GitHub for the hackathon submission. This repository contains the code and assets for my personal portfolio website, built to showcase my skills, experience, and projects.',
    githubUrl: 'https://github.com/krithiksharan13/Portfolio',
    liveUrl: 'https://krithiksharan.vercel.app/',
  },
];
