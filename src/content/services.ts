// What we capture: services seen in the studio's own posts and highlights.
// Descriptors stay factual; no prices, durations or package claims.
import type { ImageId } from "./images.generated";

export type Service = {
  numeral: string;
  title: string;
  line: string;
  /** Longer copy for the mobile accordion. */
  body: string;
  /** Photo from their work; absent rows render typographically. */
  image?: ImageId;
  /** Shown instead of a photo when no studio-credited still exists. */
  glyph?: string;
};

export const services: Service[] = [
  {
    numeral: "१",
    title: "Weddings",
    line: "The ceremony and the rituals around it.",
    body: "Photographs and film of the wedding day: the ceremony, the rituals and both families.",
    image: "ig-14",
  },
  {
    numeral: "२",
    title: "Pre-wedding shoots",
    line: "Outdoor days and night shoots, planned around the two of you.",
    body: "Gardens, lakes and rooftops by day; lanterns and low light after dark.",
    image: "ig-15",
  },
  {
    numeral: "३",
    title: "Engagement & ring ceremonies",
    line: "The rings, the families, the first photographs together.",
    body: "Ring ceremonies and engagement portraits, indoors at the venue or outside.",
    image: "ig-16",
  },
  {
    numeral: "४",
    title: "Haldi & mehndi",
    line: "Turmeric, henna and the people who bring them.",
    body: "Close-up detail of the mehndi and the colour of the haldi, plus the family around it.",
    image: "ig-17",
  },
  {
    numeral: "५",
    title: "Bridal & groom portraits",
    line: "Portraits in daylight or a single beam of light.",
    body: "Bridal portraits in your wedding clothes and jewellery, and the groom's own set.",
    image: "ig-19",
  },
  {
    numeral: "६",
    title: "Maternity",
    line: "Maternity and baby-shower shoots.",
    body: "Outdoor and indoor maternity shoots, and the celebrations that come with them.",
    image: "ig-20",
  },
  {
    numeral: "७",
    title: "Save-the-date & invitation films",
    line: "Short films for your countdown and your लग्नपत्रिका.",
    body: "Save-the-date reels and invitation films to share with family before the day.",
    glyph: "लग्नपत्रिका",
  },
  {
    numeral: "८",
    title: "Films & reels",
    line: "Wedding highlights and cinematic reels.",
    body: "Highlight films and reels cut from the day, sized for sharing.",
    image: "film-01",
  },
];

export type Film = {
  /** The couple, when the reel names them. */
  names?: string;
  /** The studio's own caption line for the reel. */
  line?: string;
  /** Ceremony, place (where the reel is tagged with one) and month. */
  meta: string;
  video: string;
  poster: ImageId;
  reelUrl: string;
};

/**
 * Set like the story cards: the couple first, then the studio's own caption line, then
 * ceremony, place and month. Places are the reels' own location tags. All clips are 16:9
 * (two reels were posted sideways and are shown upright).
 */
export const films: Film[] = [
  {
    names: "Ganesh & Shruti",
    line: "A royal beginning to a forever written in love",
    meta: "Wedding film · Rajura · May 2026",
    video: "/videos/film-ganesh-shruti.mp4",
    poster: "film-01",
    reelUrl: "https://www.instagram.com/reel/DY9oZC3zjhm/",
  },
  {
    names: "Ganesh & Shruti",
    line: "Love sealed with a promise",
    meta: "Engagement · Samrat Celebration · December 2025",
    video: "/videos/film-ganesh-shruti-engagement.mp4",
    poster: "film-02",
    reelUrl: "https://www.instagram.com/reel/DScvAVqkwY5/",
  },
  {
    line: "Two souls, one promise",
    meta: "Engagement story · July 2026",
    video: "/videos/film-two-souls.mp4",
    poster: "film-03",
    reelUrl: "https://www.instagram.com/reel/DaseDujztAk/",
  },
  {
    names: "Rutuj & Priyal",
    meta: "Engagement · October 2026",
    video: "/videos/film-rutuj-priyal.mp4",
    poster: "film-04",
    reelUrl: "https://www.instagram.com/reel/De6wrHZTwkD/",
  },
  {
    names: "Akshay & Pranali",
    meta: "Engagement story · Ghugus · February 2026",
    video: "/videos/film-akshay-pranali.mp4",
    poster: "film-05",
    reelUrl: "https://www.instagram.com/reel/DUsHMvik0bT/",
  },
];
