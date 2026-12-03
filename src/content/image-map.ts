// Types only: client sections receive just the images they need as props from the
// server page, so the full generated map (with its blur placeholders) never ships as JS.
import type { ImageId, SiteImage } from "./images.generated";

export type ImageMap = Partial<Record<ImageId, SiteImage>>;
export type { ImageId, SiteImage };
