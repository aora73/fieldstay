import { EXTRA_STAYS } from "./stays-extra";
import {
  ATTRIBUTES,
  CATEGORIES,
  SUBSECTIONS,
  type AttributeId,
  type CategoryId,
  type Stay,
} from "./stay-model";

export {
  ATTRIBUTES,
  CATEGORIES,
  SUBSECTIONS,
  type AttributeId,
  type CategoryId,
  type ScoreRow,
  type Stay,
  type StayPhoto,
} from "./stay-model";

export const STAYS: Stay[] = [
  ...EXTRA_STAYS,
];

export function categoryById(id: string) {
  return CATEGORIES.find((c) => c.id === id);
}

export function stayBySlug(slug: string) {
  return STAYS.find((s) => s.slug === slug);
}

export function subsectionsFor(category: CategoryId) {
  return SUBSECTIONS.filter((s) => s.category === category);
}

export function subsectionById(id: string) {
  return SUBSECTIONS.find((s) => s.id === id);
}

export function attributeById(id: string) {
  return ATTRIBUTES.find((a) => a.id === id);
}

const GROUPS = ["Practical", "Comfort", "Setting", "Camp craft", "Who and rules"] as const;

export function attributesByGroup() {
  return GROUPS.map((group) => ({
    group,
    items: ATTRIBUTES.filter((a) => a.group === group),
  }));
}

export type SortKey = "score" | "name";

export function filterStays(input: {
  q?: string;
  category?: string;
  subsection?: string;
  attrs?: string[];
  state?: string;
  sort?: SortKey;
}) {
  const q = (input.q ?? "").trim().toLowerCase();
  const attrs = input.attrs ?? [];
  let list = STAYS.filter((stay) => {
    if (input.category && stay.category !== input.category) return false;
    if (input.state && stay.state !== input.state) return false;
    if (input.subsection && stay.subsection !== input.subsection && !stay.also.includes(input.subsection)) {
      return false;
    }
    if (attrs.length > 0 && !attrs.every((id) => stay.attributes.includes(id as AttributeId))) return false;
    if (!q) return true;
    const labels = stay.attributes.map((id) => attributeById(id)?.label ?? id);
    const sub = subsectionById(stay.subsection);
    const hay = [
      stay.name,
      stay.aka ?? "",
      stay.region,
      stay.address,
      stay.summary,
      stay.verdict,
      stay.category,
      sub?.label ?? "",
      ...labels,
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
  list = [...list].sort((a, b) => {
    if (input.sort === "name") return a.name.localeCompare(b.name);
    return b.score - a.score;
  });
  return list;
}