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

export default function Home() {
  return (
    <>
      <a
        href="#story"
        className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-full bg-bone px-4 py-2 text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <Preloader />
      <PillNav />
      <main>
        <Hero />
        <Manifesto />
        <SelectedStories />
        <Services />
        <Films />
        <BehindTheLens />
        <Process />
        <GalleryWall />
        <InstagramStrip />
        <Inquiry />
      </main>
      <Footer />
      <SmoothScroll />
      <ClientExtras />
    </>
  );
}
