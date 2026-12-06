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
