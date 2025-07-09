import type { SelectOption } from '@/components/common/select-input';

export const images = {
  clothLongt: {
    path: '/images/cloth_longt.png',
    alt: 'ロングTシャツのイラストです。',
    key: 'clothLongt',
    label: 'ロングTシャツ',
  },
  yuzukosyou: {
    path: '/images/cooking_yuzukosyou.png',
    alt: '柚子胡椒のイラストです。',
    key: 'yuzukosyou',
    label: '柚子胡椒',
  },
  saunaHat: {
    path: '/images/ofuro_sauna_hat.png',
    alt: 'サウナハットのイラストです。',
    key: 'saunaHat',
    label: 'サウナハット',
  },
  sasumata: {
    path: '/images/buki_sasumata.png',
    alt: 'さすまたのイラストです。',
    key: 'sasumata',
    label: 'さすまた',
  },
  tshirtDaidaizome: {
    path: '/images/tshirt_daidaizome.png',
    alt: 'タイダイ染めのTシャツのイラストです。',
    key: 'tshirtDaidaizome',
    label: 'タイダイ染めのTシャツ',
  },
};

export function convertImagesToSelectOptions(): readonly SelectOption[] {
  return Object.values(images).map((image) => ({
    value: image.key,
    label: image.label,
  }));
}
