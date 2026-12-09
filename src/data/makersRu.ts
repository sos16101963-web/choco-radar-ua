import type { MakerRuTranslation } from '@/lib/homePreviewData';
import { MAKERS_RU_PART_1 } from './makersRuPart1';
import { MAKERS_RU_PART_2 } from './makersRuPart2';

export const MAKERS_RU: Record<string, MakerRuTranslation> = {
  ...MAKERS_RU_PART_1,
  ...MAKERS_RU_PART_2,
};
