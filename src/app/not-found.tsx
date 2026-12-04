import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { images } from "@/content/images.generated";
import { brand, chapterOf, copy, whatsappLink } from "@/content/site";
import { Wordmark } from "@/components/brand/Wordmark";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: `Page not found · ${brand.fullName}`,
  description: "This page does not exist. The stories, films and booking details are on the home page.",
};

// Anyone who reaches this page has met the site already: going home should not replay the
// curtain. The class covers the soft navigation home (Link); sessionStorage covers full loads.
const SEEN = "try{sessionStorage.setItem('sbk-seen','1');document.documentElement.classList.add('seen')}catch(e){}";

const LINKS = (["stories", "films", "contact"] as const).map((id) => chapterOf(id));

export default function NotFound() {
  const dark = images["ai-darkroom"];
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SEEN }} />
      <a
        href="#main"
        className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-full bg-bone px-4 py-2 text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-[max(12px,env(safe-area-inset-top))] z-(--z-nav) flex justify-center px-3">
        {/* Sized to its two controls: the home pill's width with its links taken out was
            mostly empty glass. */}
        <nav aria-label="Site" className="glass flex items-center gap-8 rounded-full border border-line py-1.5 pr-1.5 pl-5">
          <Link href="/" className="link-line inline-flex min-h-11 items-center [--line-at:6px]">
            <Wordmark decorative className="h-[24px] w-auto text-bone" />
            <span className="sr-only">{brand.name}, home</span>
          </Link>
          <ButtonLink
            href={whatsappLink("Hi Stories By Krishna! I'd like to check your availability.")}
            target="_blank"
            rel="noopener noreferrer"
            size="nav"
          >
            Book a date
            <span className="sr-only"> (WhatsApp, opens in a new tab)</span>
          </ButtonLink>
        </nav>
      </header>
      <main id="main" className="grain relative isolate grid min-h-svh place-items-center overflow-clip px-gutter py-28 text-center">
        <Image src={dark.src} alt="" fill sizes="100vw" aria-hidden className="-z-10 object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-ink/60" aria-hidden />
        <div>
          {/* The page's numeral, set like the chapter numerals (haldi, 8.3:1 on ink). */}
          <p className="text-[clamp(2.75rem,6vw,4.5rem)] leading-none text-haldi">
            <span lang="mr" aria-hidden>
              ४०४
            </span>
            <span className="sr-only">Error 404</span>
          </p>
          <h1 className="display mt-4 text-h1 font-[220]">{copy.notFound.title}</h1>
          <p className="mx-auto mt-5 max-w-[40ch] text-lead text-bone/80">{copy.notFound.lead}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href="/" variant="outline">
              {copy.notFound.link}
            </ButtonLink>
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-1 text-bone/75">
            {LINKS.map((c) => (
              <li key={c.id}>
                <a href={`/#${c.id}`} className="link-line inline-flex min-h-11 items-center hover:text-bone">
                  <span className="inline-flex items-baseline gap-2">
                    <span lang="mr" aria-hidden className="text-haldi">
                      {c.numeral}
                    </span>
                    {c.title}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}
