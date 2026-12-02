import Image from "next/image";
import { images, type ImageId } from "@/content/images.generated";
import { brand, contact } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";

const TILES: { id: ImageId; href: string }[] = [
  { id: "ig-43", href: "https://www.instagram.com/p/DfKK8HXiGFE/" },
  { id: "ig-44", href: "https://www.instagram.com/reel/De6wrHZTwkD/" },
  { id: "ig-45", href: "https://www.instagram.com/reel/DaseDujztAk/" },
  { id: "ig-46", href: "https://www.instagram.com/p/DadNIpsChQx/" },
  { id: "ig-47", href: "https://www.instagram.com/p/DaKeIkLiruV/" },
  { id: "ig-48", href: "https://www.instagram.com/p/DaCZ4bSE4Hm/" },
  { id: "ig-49", href: "https://www.instagram.com/reel/DY9oZC3zjhm/" },
  { id: "ig-50", href: "https://www.instagram.com/p/DYrhu2lE2XY/" },
];

/** The 8 newest studio-authored posts, each linking to Instagram. Server-rendered, CSS-only hover. */
export function InstagramStrip() {
  return (
    <section id="instagram" aria-labelledby="instagram-title" className="px-gutter py-section">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id="instagram-title"
            className="display text-[clamp(1.5rem,8vw,5rem)] leading-none font-[220] [overflow-wrap:anywhere] lg:text-[clamp(2rem,5.5vw,5rem)]"
          >
            {brand.handle}
          </h2>
          <ButtonLink href={contact.instagram} target="_blank" rel="noopener noreferrer" variant="outline">
            Follow the stories
          </ButtonLink>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-2 lg:mt-14 lg:grid-cols-4 lg:gap-3">
          {TILES.map(({ id, href }) => {
            const img = images[id];
            return (
              <li key={id}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="View"
                  aria-label={`${img.alt} (Instagram, opens in a new tab)`}
                  className="group relative block aspect-[4/5] overflow-hidden bg-ink-2"
                >
                  <Image
                    src={img.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    placeholder="blur"
                    blurDataURL={img.blurDataURL}
                    className="object-cover transition-transform duration-500 ease-(--ease-out-quint) group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-0 grid place-items-center bg-ink/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/brands/instagram.svg" alt="" width={36} height={36} className="size-9" loading="lazy" />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
