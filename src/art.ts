import type { ImageMetadata } from "astro";

/**
 * Generic 3D illustrations for covers. They show the kind of product,
 * never the reviewed model, so pages label them as illustrations.
 *
 * To add one: put `name.webp` (480 px, ring 640) and `name-sm.webp` (half that) in
 * `src/assets/art/`, then map a post tag to it below.
 */
const files = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/art/*.webp",
  { eager: true }
);

type Stage = "mint" | "sky" | "lilac" | "peach" | "lemon";

export type Art = {
  name: string;
  label: string;
  stage: Stage;
  large: ImageMetadata;
  small: ImageMetadata;
};

// First match wins, so specific tags come before broad ones.
const byTag: [tag: string, name: string, label: string, stage: Stage][] = [
  ["robot-vacuums", "robot-vacuum", "Robot vacuum", "sky"],
  ["air-purifiers", "air-purifier", "Air purifier", "mint"],
  ["cookware", "pans", "Cast iron and steel pans", "peach"],
  ["paint-protection", "car-coating", "Car coating", "sky"],
  ["sleep-gear", "blanket", "Weighted blanket", "lemon"],
  ["dash-cams", "dash-cam", "Dash cam", "lilac"],
  ["home-office", "monitor-arm", "Monitor arm", "mint"],
  ["edc", "flashlight", "Everyday carry", "lemon"],
  ["serums", "serum", "Skincare serum", "mint"],
  ["sunscreen", "sunscreen", "Sunscreen", "sky"],
  ["red-light-therapy", "led-mask", "LED face mask", "peach"],
  ["home-decor", "projector", "Star projector", "lilac"],
  ["car-accessories", "tire-inflator", "Tire inflator", "peach"],
  ["automotive", "dash-cam", "Car gear", "lilac"],
  ["beauty", "serum", "Beauty", "peach"],
  ["kitchen", "pans", "Kitchen", "peach"],
  ["smart-home", "air-purifier", "Smart home", "sky"],
];

const fallback: (typeof byTag)[number] = ["", "ring", "Review", "sky"];

export function getArt(tags: string[] = []): Art {
  const [, name, label, stage] =
    byTag.find(([tag]) => tags.includes(tag)) ?? fallback;
  return { name, label, stage, ...getArtFiles(name) };
}

export function getArtFiles(name: string) {
  const large = files[`/src/assets/art/${name}.webp`]?.default;
  const small = files[`/src/assets/art/${name}-sm.webp`]?.default;
  if (!large || !small) throw new Error(`Missing illustration: ${name}`);
  return { large, small };
}
