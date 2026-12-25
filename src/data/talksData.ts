import genioPanel from '@/assets/talks/genio-panel.webp';
import lasrPresenting from '@/assets/talks/lasr-presenting.webp';
import lasrDiscussion from '@/assets/talks/lasr-discussion.webp';
export interface Talk {
  title: string;
  /** Format tag, e.g. "Panel" or "Research Poster". */
  type: string;
  event: string;
  date: string;
  description: string;
  /** Internal route with more detail. */
  link?: string;
  images?: { src: string; alt: string }[];
}

export const talks: Talk[] = [
  {
    title: "Panel Talk: The Learner Experience",
    type: "Panel",
    event: "Genio Town Hall",
    date: "2026",
    description: "Joined a panel of students from different universities in front of 100+ Genio employees, discussing higher education, student life, balancing studies and how AI is shaping the way we learn. My first panel discussion, invited by one of the judges I met at LeedsHack 2026.",
    images: [
      { src: genioPanel, alt: "On the student panel at Genio's Town Hall" },
    ],
  },
  {
    title: "Forecasting the Beautiful Game",
    type: "Research Poster",
    event: "Leeds Annual Statistical Research Workshop (LASR), University of Leeds",
    date: "29-30 June 2026",
    description: "Presented a research poster on Bayesian inference and graphical models for World Cup 2026 prediction, covering the methodology, the 50,000-run tournament simulation and forecast calibration.",
    link: "/portfolio/forecasting-the-beautiful-game-world-cup-2026-prediction",
    images: [
      { src: lasrPresenting, alt: "Presenting my research poster at LASR 2026" },
      { src: lasrDiscussion, alt: "Discussing the poster with an attendee" },
    ],
  },
];
