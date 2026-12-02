import Image from "next/image";
import Link from "next/link";
import { images } from "@/content/images.generated";
import { copy } from "@/content/site";

export default function NotFound() {
  const dark = images["ai-darkroom"];
  return (
    <main className="grain relative isolate grid min-h-svh place-items-center overflow-clip px-gutter text-center">
      <Image src={dark.src} alt="" fill sizes="100vw" aria-hidden className="-z-10 object-cover opacity-40" />
      <div className="absolute inset-0 -z-10 bg-ink/60" aria-hidden />
      <div>
        <p className="caption text-sindoor-soft">404</p>
        <h1 className="display mt-4 text-h1 font-[220]">{copy.notFound.title}</h1>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-11 items-center rounded-full border border-bone/30 px-6 text-bone/90 hover:border-bone/70"
        >
          {copy.notFound.link}
        </Link>
      </div>
    </main>
  );
}
