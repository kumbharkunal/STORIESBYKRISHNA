// Single source of truth for copy, contact details and flags.
// Anything not verified on the studio's public profiles is marked TODO(client)
// and is either left out of the UI or worded neutrally. See `todos` below.

export const flags = {
  /** Flip to true once the client approves using their photographs publicly. */
  indexable: false,
  /** No official Facebook page was found. TODO(client): confirm and add the URL. */
  showFacebook: false,
} as const;

export const brand = {
  name: "Stories By Krishna",
  fullName: "Stories By Krishna Ghodmare",
  founder: "Krishna Ghodmare",
  /** TODO(client): base city unconfirmed (Wani is the most-tagged place). */
  region: "Maharashtra, India",
  bio: "Capturing moments that last a lifetime.",
  handle: "@storiesbykrishnaa.in",
} as const;

export const contact = {
  phoneDisplay: "+91 99219 04785",
  tel: "tel:+919921904785",
  /** TODO(client): confirm this number is on WhatsApp. */
  whatsappNumber: "919921904785",
  instagram: "https://www.instagram.com/storiesbykrishnaa.in/",
  instagramDm: "https://ig.me/m/storiesbykrishnaa.in",
  threads: "https://www.threads.com/@storiesbykrishnaa.in",
  /** TODO(client): showing the personal account is the client's call. */
  personalInstagram: "https://www.instagram.com/kriishhhnaa_/",
} as const;

export type Social = {
  name: "Instagram" | "WhatsApp" | "Threads" | "Facebook";
  href: string;
  /** Original brand SVG from thesvg.org, unmodified. */
  icon: string;
  /** Variant for bone (light) backgrounds when the default doesn't read. */
  iconOnLight?: string;
  enabled: boolean;
};

export const socials: Social[] = [
  { name: "Instagram", href: contact.instagram, icon: "/brands/instagram.svg", enabled: true },
  {
    name: "WhatsApp",
    href: `https://wa.me/${contact.whatsappNumber}`,
    icon: "/brands/whatsapp.svg",
    enabled: true,
  },
  {
    name: "Threads",
    href: contact.threads,
    icon: "/brands/threads-dark.svg",
    iconOnLight: "/brands/threads-light.svg",
    enabled: true,
  },
  // TODO(client): add the Facebook page URL if one exists.
  { name: "Facebook", href: "", icon: "/brands/facebook.svg", enabled: flags.showFacebook },
];

/** Chapters follow the page order, so the Devanagari numerals count something real. */
export const chapters = [
  { id: "story", numeral: "१", title: "The Promise" },
  { id: "stories", numeral: "२", title: "Stories" },
  { id: "services", numeral: "३", title: "What we capture" },
  { id: "films", numeral: "४", title: "Films" },
  { id: "contact", numeral: "५", title: "Your story" },
] as const;

export const nav = [
  { label: "Stories", href: "#stories" },
  { label: "Services", href: "#services" },
  { label: "Films", href: "#films" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

/** Mobile menu: the chapter list, plus About between Films and Your story. */
export const menu = [
  { label: "The Promise", href: "#story", numeral: "१" },
  { label: "Stories", href: "#stories", numeral: "२" },
  { label: "What we capture", href: "#services", numeral: "३" },
  { label: "Films", href: "#films", numeral: "४" },
  { label: "Behind the lens", href: "#about", numeral: "" },
  { label: "Your story", href: "#contact", numeral: "५" },
] as const;

/** The studio's own Marathi caption (8 May 2026), split over two lines instead of a dash. */
export const marathiLine = {
  lines: ["सात वचने, एक नातं", "जन्मोजन्मीची साथ"],
  translation: "Seven vows, one bond, together across lifetimes.",
  // TODO(client): native-speaker check before launch.
} as const;

export const copy = {
  hero: {
    dateline: "Wedding & pre-wedding photography and films · Maharashtra, India",
    title: "Stories",
    byline: "by Krishna Ghodmare",
    primaryCta: "Book your date",
    secondaryCta: "View stories",
  },
  manifesto: {
    // TODO(client): tone check. The antarpat is the cloth held between the couple
    // during the mangalashtak, lowered at the first look.
    text: "The hush before the antarpat falls, and a glance nobody else caught. We follow your wedding as it happens and hand it back as a story you can keep.",
    /** The inline image pill sits after this word. */
    pillAfter: "caught.",
  },
  stories: {
    note: "Couples who appear on our Instagram, with the month each story was posted.",
  },
  services: {
    cta: "Ask about this",
  },
  films: {
    note: "Highlights and reels, as posted on Instagram.",
    watch: "Watch on Instagram",
  },
  about: {
    name: "Krishna Ghodmare",
    // TODO(client): confirm title (founder? lead photographer?). His own bio says "Wedding Photographer".
    role: "Wedding photographer",
    paragraphs: [
      "Krishna photographs and films weddings as Stories By Krishna, and shoots on Sony Alpha.",
      "Recent shoots took him to Wani, Warora, Chandrapur, Ghugus, Rajura and Amravati.",
    ],
    personalLink: "@kriishhhnaa_",
  },
  process: {
    // TODO(client): confirm the steps and what is delivered. No durations or prices on purpose.
    title: "How it works",
    steps: [
      { title: "Inquire", body: "Send your date and city on WhatsApp, or message us on Instagram." },
      { title: "Plan the day", body: "We talk through the rituals, the timings and the places you care about." },
      { title: "The day", body: "We photograph and film it as it happens." },
      { title: "Delivery", body: "You receive your edited photographs and film." },
    ],
  },
  gallery: { title: "Gallery", pause: "Pause gallery", play: "Play gallery" },
  instagram: { cta: "Follow the stories" },
  inquiry: {
    title: "Let's tell your story",
    // Their own line from captions: "Book your special dates with us".
    lead: "Book your special dates.",
    submit: "Send on WhatsApp",
    note: "Opens WhatsApp with your details filled in. Nothing is stored on this site.",
    direct: "Or reach us directly",
  },
  footer: {
    // Their own caption line.
    line: "Collecting moments, not things.",
    smallPrint: "© 2026 Stories By Krishna · Maharashtra, India",
    backToTop: "Back to top",
  },
  notFound: {
    title: "This frame never developed.",
    link: "Back to the stories",
  },
} as const;

export const eventTypes = [
  "Wedding",
  "Pre-wedding",
  "Engagement / ring ceremony",
  "Haldi / mehndi",
  "Maternity",
  "Portraits",
  "Save-the-date film",
  "Other",
] as const;

/** Everything that needs the client's confirmation before the site goes public. */
export const todos = [
  { item: "Indexing", note: "Site ships with robots noindex. Flip flags.indexable after sign-off on photo use." },
  { item: "Base city", note: "Unconfirmed; UI says Maharashtra, India. Wani is the most-tagged place." },
  { item: "WhatsApp", note: "Assumed that 9921904785 is on WhatsApp." },
  { item: "Phone", note: "One caption (Dec 2025) gives 9921904747; the bio and other captions give 9921904785." },
  { item: "Krishna's title", note: "UI says Wedding photographer (his own bio). Founder/lead title unconfirmed." },
  { item: "Personal account", note: "Whether to link @kriishhhnaa_ and show any photo of Krishna." },
  { item: "Marathi", note: "Native-speaker check of the Marathi line and the antarpat reference." },
  { item: "Process", note: "Confirm the four steps and the deliverables; no durations or prices shown." },
  { item: "Collab posts", note: "Sets posted by @gs__photoworks_ without a studio credit are not used (e.g. Rohan & Dipali night shoot)." },
  { item: "Facebook", note: "No official page found; icon hidden." },
  { item: "Originals", note: "Instagram files are 1080-1440 px; ask for original high-res photos and films." },
  { item: "Fonts", note: "Studio should download its own Zodiak and Satoshi from fontshare.com (ITF FFL 2.0)." },
  { item: "Not shown", note: "Years in business, prices, team, address, reviews, awards, counts: none verified, none shown." },
] as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${contact.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
