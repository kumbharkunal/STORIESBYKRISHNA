import clsx from "clsx";

type Chapter = { numeral: string; title: string };

/** Section heading with its Devanagari chapter numeral inline (no kicker label above). */
export function ChapterHeading({
  id,
  chapter,
  className,
  onPaper = false,
  size = "h2",
  as: Tag = "h2",
}: {
  id?: string;
  chapter: Chapter;
  className?: string;
  onPaper?: boolean;
  /** Type size: h2 for section titles, h1 where the title is a name (Behind the lens). */
  size?: "h1" | "h2";
  as?: "h2" | "h3";
}) {
  return (
    <Tag
      id={id}
      className={clsx("flex items-baseline gap-[0.35em] leading-none", size === "h1" ? "text-h1" : "text-h2", className)}
    >
      <span
        lang="mr"
        aria-hidden
        className={clsx("leading-none", size === "h1" ? "text-[0.5em]" : "text-[0.62em]", onPaper ? "text-sindoor" : "text-haldi")}
      >
        {chapter.numeral}
      </span>
      <span className={clsx("display", size === "h1" ? "font-[220]" : "font-[300]")}>{chapter.title}</span>
    </Tag>
  );
}
