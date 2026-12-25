import iqcCertificate from '@/assets/competitions/iqc-certificate.webp';
import iqcLeaderboard from '@/assets/competitions/iqc-leaderboard.webp';
import worldquantGold from '@/assets/competitions/worldquant-gold.webp';
import simventureCertificate from '@/assets/competitions/simventure-certificate.webp';
import memoirWinner from '@/assets/competitions/memoir-winner.webp';
import memoirCertificate from '@/assets/competitions/memoir-certificate.webp';
import memoirWorking from '@/assets/competitions/memoir-working.webp';
import memoirGroup from '@/assets/competitions/memoir-group.webp';

export interface Competition {
  title: string;
  position: string;
  issuer: string;
  date: string;
  summary: string;
  details: string[];
  highlights: string[];
  closingNote: string;
  images?: { src: string; alt: string }[];
  people?: { heading: string; names: string[] };
}

export const competitions: Competition[] = [
  {
    title: "International Quant Championship 2026",
    position: "32nd in the UK",
    issuer: "WorldQuant BRAIN",
    date: "May - Jun 2026",
    summary: "Qualified for Stage 2 of WorldQuant BRAIN's global quantitative finance competition, finishing 32nd among UK teams and 4,382nd worldwide.",
    details: [
      "Placed in the top 20% of teams globally in Stage 1.",
      "Developed and submitted 19 high-scoring alphas as a team over three weeks.",
      "Climbed from 82nd to 32nd in the UK and from 14,355th to 4,382nd globally.",
      "Ranked 22nd in the UK and around 1,050th globally before the final evaluation on WorldQuant's hidden dataset.",
    ],
    highlights: [
      "Alpha research, signal design and rapid iteration",
      "Hands-on lesson in overfitting, robustness and out-of-sample validation",
    ],
    closingNote: "Our alphas did well on the training data but generalised less well to unseen data - a reminder that models need to do more than fit.",
    people: {
      heading: "Team",
      names: [
        "Krithik Sharan Suresh Alagianayagi",
        "Uday Kiran Reddy Mule",
        "Harini Pandourangam",
      ],
    },
    images: [
      { src: iqcCertificate, alt: "International Quant Championship 2026 certificate - Top 20% of teams globally in Stage 1" },
      { src: iqcLeaderboard, alt: "Final Stage 2 leaderboard position" },
    ],
  },
  {
    title: "WorldQuant Challenge",
    position: "Gold Level",
    issuer: "WorldQuant BRAIN",
    date: "2026",
    summary: "Reached Gold level in the individual challenge, earning the opportunity to join the WorldQuant BRAIN program as a consultant and to compete in the International Quant Championship.",
    details: [
      "Started with almost no background in quantitative finance, learning through workshops, online lectures and tutorials.",
      "Built, tested and submitted trading signals (alphas) across many iterations to progress from Level 1 to Gold.",
    ],
    highlights: [
      "Quantitative research and data-driven thinking",
      "Persistence through repeated testing and refinement",
    ],
    closingNote: "More than the certification itself, I'm grateful for everything I learned about quantitative research and persistence.",
    images: [
      { src: worldquantGold, alt: "WorldQuant Challenge Gold Level certificate" },
    ],
  },
  {
    title: "SimVenture Evolve! 26",
    position: "£1M+ Valuation",
    issuer: "SimVenture",
    date: "2026",
    summary: "Competed with team Shift Happens against more than 150 teams worldwide in a business simulation, building a bicycle company valued at over £1 million.",
    details: [
      "Ran the company quarter by quarter over five simulated years, across R&D, product design, pricing, production, staffing, marketing, sales, finance and sustainability.",
      "Recovered from a first bike that launched at £899 to zero orders by using customer research to move into the Leisure segment and reprice.",
      "Invested in R&D and automation, scaling to roughly 800 bikes a quarter.",
    ],
    highlights: [
      "Nearly £100K profit a quarter by the final year",
      "Finished debt-free",
      "Kept sustainability above the 75% minimum throughout",
    ],
    closingNote: "The biggest lesson was to let the data make the decision: focus groups and customer research changed everything for us.",
    images: [
      { src: simventureCertificate, alt: "SimVenture Evolve! 2026 Certificate of Achievement" },
    ],
  },
  {
    title: 'Innovate, Validate, Pitch! Mini Business Bootcamp (Tech & Innovation)',
    position: '🥇 1st Place',
    issuer: 'Spark, Discover Enterprise - University of Leeds',
    date: 'Feb 2026',
    summary:
      'Awarded First Place in a competitive pitch-off as part of a half-day enterprise bootcamp for students in the Faculty of Engineering and Physical Sciences.',
    details: [
      'Co-developed and pitched Memoir\', an innovative wedding-related business concept, progressing from idea generation to validation and final presentation within four hours.',
      'The pitch was evaluated by James Chandler, entrepreneur and Leeds graduate, based on creativity, commercial awareness, feasibility, and persuasion.',
    ],
    highlights: [
      'Strong value proposition and market understanding',
      'Clear business model articulation',
      'Persuasive delivery and teamwork under time pressure',
      'Practical application of entrepreneurial frameworks',
    ],
    closingNote:
      'This experience strengthened my skills in enterprise thinking, rapid validation, structured pitching, and collaborative problem-solving.',
    images: [
      { src: memoirWinner, alt: 'Receiving the 1st place certificate' },
      { src: memoirCertificate, alt: 'Certificate of Achievement - Team Memoir' },
      { src: memoirWorking, alt: 'Working on the business model canvas' },
      { src: memoirGroup, alt: 'Group photo with all participants' },
    ],
  },
];
