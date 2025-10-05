import { THighlightSlug } from "@/app/(home-highlight)/constants";
import Container from "@/components/container";
import Image from "@/components/image";
import type { FC } from "react";

type SectionGalleryProps = {
  slug?: THighlightSlug;
};

const SectionGallery: FC<SectionGalleryProps> = ({ slug }) => {
  const highlights = {
    "egg-freezing": [
      "/images/il-highlights-ef-1.webp",
      "/images/il-highlights-ef-2.webp",
      "/images/il-highlights-ef-3.webp",
      "/images/il-highlights-ef-4.webp",
      "/images/il-highlights-ef-5.webp",
    ],
    ivf: [
      "/images/il-highlights-ivf-1.webp",
      "/images/il-highlights-ivf-2.webp",
      "/images/il-highlights-ivf-3.webp",
      "/images/il-highlights-ivf-4.webp",
      "/images/il-highlights-ivf-5.webp",
    ],
    menopause: [
      "/images/il-highlights-menopause-1.webp",
      "/images/il-highlights-menopause-2.webp",
      "/images/il-highlights-menopause-3.webp",
      "/images/il-highlights-menopause-4.webp",
      "/images/il-highlights-menopause-5.webp",
    ],
  };

  const images = highlights[slug || "egg-freezing"] || highlights["egg-freezing"];

  return (
    <section className="bg-neutral-n200">
      <Container className="px-4 py-7.5 desktop:px-30 desktop:py-10 space-y-4">
        {/* Desktop */}
        <div className="hidden desktop:grid grid-cols-12 gap-4">
          <div className="col-span-2 row-span-2 object-cover rounded-2xl w-full h-full">
            <Image src={images[0]} alt="" className="w-full h-full" />
          </div>
          <div className="col-span-5 row-span-2 object-cover rounded-2xl w-full h-full">
            <Image src={images[1]} alt="" className="w-full h-full" />
          </div>
          <div className="col-span-2 row-span-2 object-cover rounded-2xl w-full h-full">
            <Image src={images[2]} alt="" className="w-full h-full" />
          </div>

          <div className="col-span-3 row-span-1 object-cover rounded-2xl w-full h-full">
            <Image src={images[3]} alt="" className="w-full h-full" />
          </div>
          <div className="col-span-3 row-span-1 object-cover rounded-2xl w-full h-full">
            <Image src={images[4]} alt="" className="w-full h-full" />
          </div>
        </div>

        {/* Mobile */}
        <div className="grid desktop:hidden grid-cols-2 gap-6">
          <div className="col-span-1 row-span-2 object-cover rounded-2xl w-full h-full">
            <Image src={images[2]} alt="" className="w-full h-full" />
          </div>

          <div className="col-span-1 row-span-1 object-cover rounded-2xl w-full h-full">
            <Image src={images[3]} alt="" className="w-full h-full" />
          </div>
          <div className="col-span-1 row-span-1 object-cover rounded-2xl w-full h-full">
            <Image src={images[4]} alt="" className="w-full h-full" />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SectionGallery;
