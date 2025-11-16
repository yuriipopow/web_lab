// Масив варіантів (товарів) для каталогу
// Поля: id, name, height_cm, material, price_uah, image, type
// type: 'live' | 'artificial'

const variants = [
  {
    id: 'tree-1',
    name: 'Ялинка "Казка"',
    height_cm: 180,
    material: 'Сосна (натуральна)',
    price_uah: 2500,
    image: 'https://placehold.co/600x400/22c55e/FFF?text=Казка',
    type: 'live'
  },
  {
    id: 'tree-2',
    name: 'Ялиця "Преміум"',
    height_cm: 200,
    material: 'Ялиця (натуральна)',
    price_uah: 4200,
    image: 'https://placehold.co/600x400/16a34a/FFF?text=Преміум',
    type: 'live'
  },
  {
    id: 'tree-3',
    name: 'Сосна "Лісова"',
    height_cm: 160,
    material: 'Сосна (натуральна)',
    price_uah: 1800,
    image: 'https://placehold.co/600x400/15803d/FFF?text=Лісова',
    type: 'live'
  },
  {
    id: 'tree-4',
    name: 'Ялинка "Альпійська"',
    height_cm: 210,
    material: 'PVC + PE голки',
    price_uah: 5500,
    image: 'https://placehold.co/600x400/3b82f6/FFF?text=Альпійська',
    type: 'artificial'
  },
  {
    id: 'tree-5',
    name: 'Ялинка "Срібна"',
    height_cm: 190,
    material: 'PVC (висока щільність)',
    price_uah: 4800,
    image: 'https://placehold.co/600x400/64748b/FFF?text=Срібна',
    type: 'artificial'
  },
  {
    id: 'tree-6',
    name: 'Ялинка "Кристал"',
    height_cm: 230,
    material: 'PE преміум',
    price_uah: 7200,
    image: 'https://placehold.co/600x400/0ea5e9/FFF?text=Кристал',
    type: 'artificial'
  }
];

export default variants;
