import { motion } from "framer-motion";
import { Award as AwardIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import ImageStrip from "@/components/ImageStrip";
import type { Honour } from "@/data/honoursData";

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const HonourCard = ({ title, placement, issuer, date, associatedWith, description, images }: Honour) => {
  return (
    <motion.article
      variants={itemVariants}
      className="flex h-full flex-col rounded-xl border border-border/60 bg-card p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <AwardIcon className="h-6 w-6 shrink-0 text-primary" aria-hidden />
        {placement && (
          <Badge className="shrink-0 bg-primary/10 text-primary">{placement}</Badge>
        )}
      </div>

      <h2 className="text-lg font-semibold leading-snug">{title}</h2>
      <p className="mt-1 text-sm text-foreground/60">
        {issuer} · {date}
      </p>
      {associatedWith && associatedWith !== issuer && (
        <p className="text-xs text-foreground/50">Associated with {associatedWith}</p>
      )}

      {description && (
        <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80">
          {description}
        </p>
      )}

      <ImageStrip images={images} />
    </motion.article>
  );
};

export default HonourCard;
