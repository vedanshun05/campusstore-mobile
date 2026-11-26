import type { ImageSourcePropType } from 'react-native';

// Metro needs each bundled image path to be a literal.
export const catalogImages: Record<string, ImageSourcePropType | undefined> = {
  'lecture-supplies': require('../../assets/catalog/lecture-supplies.jpg'),
  'between-class-snacks': require('../../assets/catalog/between-class-snacks.jpg'),
  'study-desk': require('../../assets/catalog/study-desk.jpg'),
  'refill-essentials': require('../../assets/catalog/refill-essentials.jpg'),
};
