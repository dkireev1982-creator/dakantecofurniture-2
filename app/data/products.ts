// Описываем тип данных для товара
export interface Product {
  id: number;
  title: string;
  fabric: string;
  image: string;
  description: string;
  leadTime: string;
  price: number;
  availability: 'in_stock' | 'preorder' | 'out_of_stock';
  width: number;
  length: number;
  color: string;
  type: 'sofa' | 'armchair' | 'chair';
}

// Массив товаров
export const PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Кресло «Слейт»",
    fabric: "Ткань — эко-вельвет",
    image: "/img/slate.png",
    description: "Лаконичное кресло с глубоким серым оттенком. Мягкая, но упругая посадка, экологичная ткань без химической обработки. Черные ножки из массива дуба придают графичную строгость.",
    leadTime: "12–15 рабочих дней",
    price: 1200,
    availability: 'in_stock',
    width: 800,
    length: 900,
    color: '#E5E5E5',
    type: 'armchair'
  },
  {
    id: 2,
    title: "Кресло «Коралл»",
    fabric: "Ткань — велюр",
    image: "/img/corall.png",
    description: "Кресло с мягкой бледно-оранжевой окантовкой. Контрастные белые подушки дарят свежесть и лёгкость. Лаконичный силуэт, тёплый оттенок обводки и чистые плоскости создают уют.",
    leadTime: "14–20 рабочих дней",
    price: 850,
    availability: "in_stock",
    width: 750,
    length: 800,
    color: "#8E674F",
    type: "armchair"
  },
  {
    id: 3,
    title: "Стул «Аметист»",
    fabric: "Комбинированная ткань",
    image: "/img/ametist.png",
    description: "Округлой фиолетовой формы с бледно-оранжевой окантовкой и белыми подушками. Мягкая, но упругая посадка, экологичная ткань. Одна толстая белая ножка придаёт лёгкую графичность и устойчивость.",
    leadTime: "12–15 рабочих дней",
    price: 450,
    availability: "preorder",
    width: 500,
    length: 550,
    color: "#7E6D9C",
    type: "chair"
  },
  {
    id: 4,
    title: "Кресло «Флейм»",
    fabric: "Тепло в каждой детали",
    image: "/img/flame.png",
    description: "Лаконичное кресло с бледно-оранжевой окантовкой. Мягкая, но упругая посадка, экологичная ткань без химической обработки. Белые подушки освежают, а одна толстая белая ножка придаёт лёгкость.",
    leadTime: "12–15 рабочих дней",
    price: 920,
    availability: "in_stock",
    width: 820,
    length: 850,
    color: "#8E674F", 
    type: "armchair"
  },
  {
    id: 5,
    title: "Кресло «Мун»",
    fabric: "Мягкость без химии",
    image: "/img/mon.png",
    description: "Округлое кресло нежного фиолетового оттенка. Мягкая, но упругая посадка, экологичная ткань без химической обработки. Одна толстая белая ножка из массива дуба делает силуэт воздушным.",
    leadTime: "12–15 рабочих дней",
    price: 890,
    availability: "out_of_stock",
    width: 780,
    length: 800,
    color: "#7E6D9C",
    type: "armchair"
  },
  {
    id: 6,
    title: "Кресло «Пьюр»",
    fabric: "Строгость с заботой о природе",
    image: "/img/pyr.png",
    description: "Лаконичное кресло с глубоким серым оттенком. Мягкая, но упругая посадка, экологичная ткань без химической обработки. Черные ножки из массива дуба придают графичную строгость.",
    leadTime: "12–15 рабочих дней",
    price: 750,
    availability: "in_stock",
    width: 700,
    length: 750,
    color: "#E5E5E5",
    type: "armchair"
  },
  {
    id: 7,
    title: "Кресло «Дон»",
    fabric: "Уют, который дышит",
    image: "/img/don.png",
    description: "Тёплое кресло в бежево-песочном тоне. Мягкая, но упругая посадка, экологичная ткань без химической обработки. Толстые ножки из светлого дуба создают ощущение надёжности.",
    leadTime: "12–15 рабочих дней",
    price: 810,
    availability: "in_stock",
    width: 850,
    length: 880,
    color: "#C2BCAD",
    type: "armchair"
  },
  {
    id: 8,
    title: "Кресло «Эйр»",
    fabric: "Легкость в каждой линии",
    image: "/img/air.png",
    description: "Лёгкое кресло с дышащей поверхностью. Мягкая, но упругая посадка, экологичная ткань без химической обработки. Тонкие ножки из светлого дуба добавляют воздушности.",
    leadTime: "12–15 рабочих дней",
    price: 680,
    availability: "preorder",
    width: 650,
    length: 700,
    color: "#F3EFE6",
    type: "armchair"
  },
  {
    id: 9,
    title: "Кресло «Бриз»",
    fabric: "Свежесть без лишних деталей",
    image: "/img/breez.png",
    description: "Лаконичный диван в свежем серо-голубом оттенке. Мягкая, но упругая посадка, экологичная ткань без химической обработки. Тонкие ножки из массива дуба придают лёгкость.",
    leadTime: "12–15 рабочих дней",
    price: 1350,
    availability: "in_stock",
    width: 1400,
    length: 900,
    color: "#4270B7",
    type: "sofa"
  },
  {
    id: 10,
    title: "Кресло «Лаго»",
    fabric: "Мягкость, в которую хочется сесть",
    image: "/img/lago.png",
    description: "Просторный диван в тёплом бежевом тоне. Мягкая, но упругая посадка, экологичная ткань без химической обработки. Глубокие ножки из массива дуба дарят устойчивость и уют.",
    leadTime: "12–15 рабочих дней",
    price: 1420,
    availability: "in_stock",
    width: 1600,
    length: 950,
    color: "#F3EFE6",
    type: "sofa"
  },
  {
    id: 11,
    title: "Кресло «Сонет»",
    fabric: "Чистые линии для чистого дома",
    image: "/img/sonet.png",
    description: "Лаконичный диван с графичным силуэтом. Мягкая, но упругая посадка, экологичная ткань без химической обработки. Чёрные ножки из массива дуба подчёркивают строгость.",
    leadTime: "12–15 рабочих дней",
    price: 1250,
    availability: "preorder",
    width: 1300,
    length: 850,
    color: "#E5E5E5",
    type: "sofa"
  },
  {
    id: 12,
    title: "Кресло «Ария»",
    fabric: "Дышит вместе с вами",
    image: "/img/ariya.png",
    description: "Плавный диван в пыльно-розовом оттенке. Мягкая, но упругая посадка, экологичная ткань без химической обработки. Деревянные ножки из массива дуба добавляют теплоту.",
    leadTime: "12–15 рабочих дней",
    price: 1380,
    availability: "in_stock",
    width: 1500,
    length: 900,
    color: "#C2BCAD",
    type: "sofa"
  },
  {
    id: 13,
    title: "Кресло «Терра»",
    fabric: "Природа в каждом сантиметре",
    image: "/img/terra.png",
    description: "Надёжный диван в глубоком зелёном оттенке. Мягкая, но упругая посадка, экологичная ткань без химической обработки. Толстые ножки из массива дуба создают ощущение природной основательности.",
    leadTime: "12–15 рабочих дней",
    price: 1550,
    availability: "in_stock",
    width: 1800,
    length: 1000,
    color: "#859688",
    type: "sofa"
  }
  
];