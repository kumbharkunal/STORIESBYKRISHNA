// Selected stories: couples named in the studio's own posts (first names only),
// with the event, place tag and month/year of the real post.
// Only posts authored or caption-credited by @storiesbykrishnaa.in are used.
import type { ImageId } from "./images.generated";

export type Story = {
  names: string[];
  event: string;
  place?: string;
  date: string;
  image: ImageId;
  postUrl: string;
};

export const stories: Story[] = [
  {
    names: ["Ganesh", "Shruti"],
    event: "Wedding",
    place: "Rajura",
    date: "April 2026",
    image: "ig-06",
    postUrl: "https://www.instagram.com/p/DXvpFhYE-MK/",
  },
  {
    names: ["Rutuj", "Priyal"],
    event: "Engagement",
    place: "Wani",
    date: "October 2026",
    image: "ig-08",
    postUrl: "https://www.instagram.com/p/DfKK8HXiGFE/",
  },
  {
    names: ["Sakshi", "Rushikesh"],
    event: "Wedding",
    place: "Chandrapur",
    date: "November 2025",
    image: "ig-07",
    postUrl: "https://www.instagram.com/p/DRthlyjk7rV/",
  },
  {
    names: ["Bhupeshwer", "Akshta"],
    event: "Engagement",
    date: "July 2026",
    image: "ig-09",
    postUrl: "https://www.instagram.com/p/DadNIpsChQx/",
  },
  {
    names: ["Priya"],
    event: "Haldi portraits",
    date: "June 2026",
    image: "ig-12",
    postUrl: "https://www.instagram.com/p/DaCZ4bSE4Hm/",
  },
  {
    names: ["Akshay", "Pranali"],
    event: "Engagement",
    place: "Ghugus",
    date: "February 2026",
    image: "ig-10",
    postUrl: "https://www.instagram.com/p/DUSeRyGk0Bz/",
  },
  {
    names: ["Rohan", "Nandini"],
    event: "Pre-wedding",
    date: "May 2026",
    image: "ig-11",
    postUrl: "https://www.instagram.com/p/DYRIFWlE0qf/",
  },
  {
    names: ["Mayur", "Dipali"],
    event: "Wedding",
    place: "Warora",
    date: "October 2025",
    image: "ig-13",
    postUrl: "https://www.instagram.com/p/DPlyI7zExTl/",
  },
];
