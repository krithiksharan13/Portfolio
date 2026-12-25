import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Mic } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import ImageStrip from "@/components/ImageStrip";
import type { Talk } from "@/data/talksData";

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const TalkCard = ({ title, type, event, date, description, link, images }: Talk) => (
  <motion.article
    variants={itemVariants}
    className="flex h-full flex-col rounded-xl border border-border/60 bg-card p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
  >
    <div className="mb-3 flex items-start justify-between gap-3">
      <Mic className="h-6 w-6 shrink-0 text-primary" aria-hidden />
      <Badge className="shrink-0 bg-primary/10 text-primary">{type}</Badge>
    </div>
    <h3 className="text-lg font-semibold leading-snug">{title}</h3>
    <p className="mt-1 text-sm text-foreground/60">
      {event} · {date}
    </p>
    <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80">{description}</p>
    <ImageStrip images={images} />
    {link && (
      <Link to={link} className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:underline">
        View project <ArrowRight className="ml-1 h-4 w-4" />
      </Link>
    )}
  </motion.article>
);

export default TalkCard;
