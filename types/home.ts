export type CategoryTileArt =
  | "snacks"
  | "chocolates"
  | "groceries"
  | "personal-care"
  | "baby"
  | "fresh";

export interface CategoryTile {
  label: string;
  href: string;
  art: CategoryTileArt;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  text: string;
}
