/** Per-site wording and layout for the home page and post covers. */
export const brand = {
  short: "goods",
  homeTitle: "buying guides for home, beauty, car and everyday carry",
  headline: "Buy the one you won’t have to replace.",
  intro:
    "Buying guides for the things you use at home, on your skin, in the car and in your pocket.",
  searchHint: "Try “dash cam”",
  latestHeading: "Latest guides",
  footerText: "Buying guides for home, beauty, car and everyday carry.",
  /** "stage": object on a coloured stage. "duel": two names head to head. */
  coverStyle: "stage" as "stage" | "duel",
  /** Illustrations floating around the ring; each links to its review. */
  scene: ["projector", "robot-vacuum", "serum", "dash-cam", "flashlight"],
  topics: [
    { label: "Home living", tag: "home-living" },
    { label: "Beauty and care", tag: "beauty" },
    { label: "Automotive", tag: "automotive" },
    { label: "Everyday carry", tag: "edc" },
  ],
  network: [
    { label: "OkeyReview", href: "https://okeyreview.com/" },
    { label: "OkeyReview Tech", href: "https://tech.okeyreview.com/" },
  ],
};
