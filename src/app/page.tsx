import { Preloader } from "@/components/sections/Preloader";
import { PillNav } from "@/components/nav/PillNav";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { SelectedStories } from "@/components/sections/SelectedStories";
import { Services } from "@/components/sections/Services";
import { Films } from "@/components/sections/Films";
import { BehindTheLens } from "@/components/sections/BehindTheLens";
import { Process } from "@/components/sections/Process";
import { GalleryWall } from "@/components/sections/GalleryWall";
import { InstagramStrip } from "@/components/sections/InstagramStrip";
import { Inquiry } from "@/components/sections/Inquiry";
import { Footer } from "@/components/sections/Footer";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { ClientExtras } from "@/components/providers/ClientExtras";
import { images, type ImageId } from "@/content/images.generated";
import type { ImageMap } from "@/content/image-map";
import { stories } from "@/content/stories";
import { films, services } from "@/content/services";
import { GALLERY_ROW_A, GALLERY_ROW_B } from "@/content/gallery";
import { brand, contact, siteUrl } from "@/content/site";

// Server-side: each client section gets only its own images (serialised into the HTML once),
// so the full generated map never becomes part of the JavaScript bundle.
const pick = (ids: ImageId[]): ImageMap => Object.fromEntries(ids.map((id) => [id, images[id]]));

// Structured data: verified facts only (name, phone, region, public profiles). No address,
// founding year or reviews: those are TODO(client).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#studio`,
      name: brand.fullName,
      alternateName: brand.name,
      description: "Wedding and pre-wedding photography and films in Maharashtra, India.",
      url: siteUrl,
      image: `${siteUrl}/opengraph-image`,
      telephone: contact.phoneDisplay,
      areaServed: { "@type": "State", name: "Maharashtra" },
      sameAs: [contact.instagram, contact.threads],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: brand.fullName,
      inLanguage: "en-IN",
      publisher: { "@id": `${siteUrl}/#studio` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {/* Skips the header into <main>, which starts with the hero (its h1 and booking
          links); it used to jump to the first chapter and skip those too. */}
      <a
        href="#main"
        className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-full bg-bone px-4 py-2 text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <Preloader />
      <PillNav />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero img={pick(["ig-01", "ig-02", "ig-03", "ig-04"])} />
        <Manifesto img={pick(["ig-18", "ai-darkroom"])} />
        <SelectedStories img={pick(stories.map((s) => s.image))} />
        <Services img={pick(services.flatMap((s) => (s.image ? [s.image] : [])))} />
        <Films img={pick(films.map((f) => f.poster))} />
        <BehindTheLens img={pick(["ai-camera-still-life"])} />
        <Process img={pick(["ai-ritual-flatlay"])} />
        <GalleryWall img={pick([...GALLERY_ROW_A, ...GALLERY_ROW_B])} />
        <InstagramStrip />
        <Inquiry img={pick(["ai-bokeh-lights", "ai-marigold-petals"])} />
      </main>
      <Footer img={pick(["ai-paithani-silk"])} />
      <SmoothScroll />
      <ClientExtras />
    </>
  );
}
