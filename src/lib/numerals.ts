const DIGITS = "०१२३४५६७८९";

/** 12 → "१२". Devanagari digits: the page's one numbering system (see chapters in site.ts). */
export const deva = (n: number) => String(n).replace(/\d/g, (d) => DIGITS[Number(d)]);
