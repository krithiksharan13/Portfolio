import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export interface StripImage {
  src: string;
  alt: string;
}

/** Row of photo thumbnails that open full size in a dialog. */
const ImageStrip = ({ images = [] }: { images?: StripImage[] }) => {
  const [preview, setPreview] = useState<StripImage | null>(null);
  if (images.length === 0) return null;

  return (
    <>
      <div className="mt-5 flex flex-wrap gap-3">
        {images.map((img) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setPreview(img)}
            className="overflow-hidden rounded-md border border-border/50 transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            aria-label={`View: ${img.alt}`}
          >
            <img src={img.src} alt={img.alt} loading="lazy" className="h-24 w-32 object-cover object-top" />
          </button>
        ))}
      </div>

      <Dialog open={!!preview} onOpenChange={(o) => !o && setPreview(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="text-base font-normal text-foreground/70">{preview?.alt}</DialogTitle>
          </DialogHeader>
          {preview && (
            <img src={preview.src} alt={preview.alt} className="max-h-[75vh] w-full rounded-md object-contain" />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ImageStrip;
