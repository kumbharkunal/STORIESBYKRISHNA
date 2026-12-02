import clsx from "clsx";

type Chapter = { numeral: string; title: string };

/** Section heading with its Devanagari chapter numeral inline (no kicker label above). */
export function ChapterHeading({
  id,
  chapter,
  className,
  onPaper = false,
  as: Tag = "h2",
}: {
  id?: string;
  chapter: Chapter;
  className?: string;
  onPaper?: boolean;
  as?: "h2" | "h3";
}) {
  return (
    <Tag id={id} className={clsx("flex items-baseline gap-[0.35em] text-h2 leading-none", className)}>
      <span
        lang="mr"
        aria-hidden
        className={clsx("text-[0.62em] leading-none", onPaper ? "text-sindoor" : "text-haldi")}
      >
        {chapter.numeral}
      </span>
      <span className="display font-[300]">{chapter.title}</span>
    </Tag>
  );
}
