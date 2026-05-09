import type { Product, Category, Review } from '../types';

export const categories: Category[] = [
  { id: 'clothing', name: '服装', icon: 'Shirt', image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400' },
  { id: 'accessories', name: '配饰', icon: 'Watch', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400' },
  { id: 'bags', name: '箱包', icon: 'Briefcase', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400' },
  { id: 'shoes', name: '鞋履', icon: 'Footprints', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400' },
  { id: 'home', name: '家居', icon: 'Home', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400' },
  { id: 'beauty', name: '美妆', icon: 'Sparkles', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400' },
];

export const products: Product[] = [
  {
    id: 'prod-001',
    name: '精纺羊毛大衣',
    price: 2999,
    originalPrice: 3999,
    category: '服装',
    categoryId: 'clothing',
    description: '采用100%澳洲美利奴羊毛，经典双排扣设计，简约而不简单。适合商务场合和日常穿搭，展现优雅气质。面料细腻柔软，穿着舒适保暖，是冬季衣橱不可或缺的经典单品。',
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: '经典黑', hex: '#1a1a1a' },
      { name: '驼色', hex: '#c9a76c' },
      { name: '深灰', hex: '#4a4a4a' },
    ],
    stock: 50,
    rating: 4.8,
    reviewCount: 128,
    isNew: false,
    isFeatured: true,
    createdAt: '2024-01-15',
  },
  {
    id: 'prod-002',
    name: '真丝衬衫',
    price: 899,
    originalPrice: 1199,
    category: '服装',
    categoryId: 'clothing',
    description: '选用高品质桑蚕丝面料，触感丝滑柔顺，光泽柔和自然。简约的版型设计，适合各种身形，无论是单穿还是作为内搭都非常出色。',
    images: [
      'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=800',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800',
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: '珍珠白', hex: '#f5f2ed' },
      { name: '香槟金', hex: '#e8d5b7' },
      { name: '雾霾蓝', hex: '#6b8ba4' },
    ],
    stock: 80,
    rating: 4.6,
    reviewCount: 86,
    isNew: true,
    isFeatured: true,
    createdAt: '2024-02-01',
  },
  {
    id: 'prod-003',
    name: '皮质手提包',
    price: 1899,
    category: '箱包',
    categoryId: 'bags',
    description: '精选意大利头层牛皮，纹理自然细腻。五金配件采用镀金工艺，不易褪色。大容量设计，可容纳日常所需物品，是通勤和出行的理想选择。',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800',
    ],
    sizes: ['One Size'],
    colors: [
      { name: '经典黑', hex: '#1a1a1a' },
      { name: '焦糖色', hex: '#a0522d' },
      { name: '酒红色', hex: '#722f37' },
    ],
    stock: 35,
    rating: 4.9,
    reviewCount: 156,
    isNew: false,
    isFeatured: true,
    createdAt: '2024-01-20',
  },
  {
    id: 'prod-004',
    name: '机械腕表',
    price: 4599,
    originalPrice: 5999,
    category: '配饰',
    categoryId: 'accessories',
    description: '瑞士机芯，走时精准，蓝宝石玻璃表镜耐磨防刮。316L精钢表壳，佩戴舒适。简约大三针设计，适合商务和休闲场合。',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800',
    ],
    sizes: ['One Size'],
    colors: [
      { name: '银色', hex: '#c0c0c0' },
      { name: '玫瑰金', hex: '#c9a76c' },
      { name: '黑色', hex: '#1a1a1a' },
    ],
    stock: 20,
    rating: 4.7,
    reviewCount: 92,
    isNew: true,
    isFeatured: true,
    createdAt: '2024-02-10',
  },
  {
    id: 'prod-005',
    name: '羊绒围巾',
    price: 699,
    category: '配饰',
    categoryId: 'accessories',
    description: '100%内蒙古羊绒，轻盈柔软，保暖性能极佳。格纹设计，经典百搭，是秋冬季节的必备时尚单品。',
    images: [
      'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800',
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800',
    ],
    sizes: ['One Size'],
    colors: [
      { name: '灰色', hex: '#8a8a8a' },
      { name: '驼色', hex: '#c9a76c' },
      { name: '酒红', hex: '#722f37' },
    ],
    stock: 100,
    rating: 4.5,
    reviewCount: 64,
    isNew: false,
    isFeatured: false,
    createdAt: '2024-01-25',
  },
  {
    id: 'prod-006',
    name: '休闲运动鞋',
    price: 1299,
    category: '鞋履',
    categoryId: 'shoes',
    description: '优质皮革鞋面，透气舒适。EVA缓震中底，有效减轻行走压力。橡胶大底，抓地力强，耐磨防滑。简约设计，适合日常休闲穿搭。',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800',
    ],
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    colors: [
      { name: '白色', hex: '#ffffff' },
      { name: '黑色', hex: '#1a1a1a' },
      { name: '米色', hex: '#f5f2ed' },
    ],
    stock: 60,
    rating: 4.6,
    reviewCount: 178,
    isNew: true,
    isFeatured: true,
    createdAt: '2024-02-15',
  },
  {
    id: 'prod-007',
    name: '香薰蜡烛套装',
    price: 399,
    category: '家居',
    categoryId: 'home',
    description: '精选植物大豆蜡，燃烧时间更长更安全。三种香型组合：薰衣草、檀香、柑橘。手工玻璃杯包装，精美大方，适合作为礼物。',
    images: [
      'https://images.unsplash.com/photo-1602607663723-6a0ec707ecfa?w=800',
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800',
    ],
    sizes: ['套装'],
    colors: [
      { name: '透明', hex: '#ffffff' },
    ],
    stock: 120,
    rating: 4.8,
    reviewCount: 234,
    isNew: false,
    isFeatured: false,
    createdAt: '2024-01-18',
  },
  {
    id: 'prod-008',
    name: '护肤精华液',
    price: 599,
    category: '美妆',
    categoryId: 'beauty',
    description: '蕴含透明质酸和烟酰胺，深层补水保湿，改善肌肤暗沉。轻盈质地，快速吸收，不油腻。适合各种肤质每日使用。',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800',
    ],
    sizes: ['30ml', '50ml'],
    colors: [
      { name: '透明', hex: '#ffffff' },
    ],
    stock: 200,
    rating: 4.4,
    reviewCount: 312,
    isNew: true,
    isFeatured: true,
    createdAt: '2024-02-20',
  },
  {
    id: 'prod-009',
    name: '艺术装饰画',
    price: 499,
    originalPrice: 699,
    category: '家居',
    categoryId: 'home',
    description: '现代抽象艺术风格，高清艺术微喷，画面清晰细腻。精选棉麻画布，自然环保。简约框边设计，轻松搭配各种家居风格。',
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e35a6?w=800',
      'https://images.unsplash.com/photo-1561574177-dca34971adac?w=800',
    ],
    sizes: ['30x40cm', '40x60cm', '50x70cm'],
    colors: [
      { name: '黑白', hex: '#1a1a1a' },
      { name: '暖色', hex: '#d4a574' },
    ],
    stock: 45,
    rating: 4.3,
    reviewCount: 56,
    isNew: false,
    isFeatured: false,
    createdAt: '2024-01-30',
  },
  {
    id: 'prod-010',
    name: '极简主义背包',
    price: 799,
    category: '箱包',
    categoryId: 'bags',
    description: '采用高密度尼龙面料，防水耐用。大容量主袋配防盗后幅拉链袋。人体工学肩带设计，减轻背负压力。适合通勤和短途旅行。',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800',
    ],
    sizes: ['One Size'],
    colors: [
      { name: '深灰', hex: '#4a4a4a' },
      { name: '军绿', hex: '#556b2f' },
      { name: '黑色', hex: '#1a1a1a' },
    ],
    stock: 70,
    rating: 4.7,
    reviewCount: 143,
    isNew: false,
    isFeatured: false,
    createdAt: '2024-02-05',
  },
  {
    id: 'prod-011',
    name: '高领毛衣',
    price: 799,
    category: '服装',
    categoryId: 'clothing',
    description: '优质羊毛混纺面料，柔软舒适又保暖。高领设计，时尚大方，可有效抵御寒风。修身版型，单穿或搭配外套都非常合适。',
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: '黑色', hex: '#1a1a1a' },
      { name: '米白', hex: '#f5f2ed' },
      { name: '深蓝', hex: '#2c3e50' },
    ],
    stock: 90,
    rating: 4.5,
    reviewCount: 98,
    isNew: true,
    isFeatured: false,
    createdAt: '2024-02-22',
  },
  {
    id: 'prod-012',
    name: '设计师太阳镜',
    price: 999,
    category: '配饰',
    categoryId: 'accessories',
    description: '进口醋酸纤维框架，轻盈舒适。偏光镜片，有效阻隔紫外线。经典飞行员款式，适合各种脸型，彰显时尚品味。',
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800',
    ],
    sizes: ['One Size'],
    colors: [
      { name: '黑色', hex: '#1a1a1a' },
      { name: '玳瑁色', hex: '#8b4513' },
      { name: '银色', hex: '#c0c0c0' },
    ],
    stock: 55,
    rating: 4.6,
    reviewCount: 87,
    isNew: false,
    isFeatured: false,
    createdAt: '2024-01-28',
  },
];

export const reviews: Review[] = [
  {
    id: 'rev-001',
    userId: 'user-001',
    userName: '时尚达人小雅',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    rating: 5,
    content: '这件大衣的面料真的超级好，羊毛含量很高，穿起来非常暖和而且不扎皮肤。版型也很正，穿上后整个人气质都不一样了，推荐购买！',
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400',
    ],
    createdAt: '2024-02-10',
  },
  {
    id: 'rev-002',
    userId: 'user-002',
    userName: '都市白领Linda',
    rating: 4,
    content: '整体满意，就是感觉尺码偏小了一点，建议拍大一码。不过颜色和图片一样，没有色差，物流也很快。',
    createdAt: '2024-02-08',
  },
  {
    id: 'rev-003',
    userId: 'user-003',
    userName: '品质生活家',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    rating: 5,
    content: '这是我在这个网站买的第三件商品了，每次都很满意。客服态度很好，有问必答。包装也很精美，送人很有面子。',
    createdAt: '2024-02-05',
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (categoryId: string): Product[] => {
  return products.filter(p => p.categoryId === categoryId);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.isFeatured);
};

export const getNewProducts = (): Product[] => {
  return products.filter(p => p.isNew);
};

export const searchProducts = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase();
  return products.filter(p => 
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery) ||
    p.category.toLowerCase().includes(lowerQuery)
  );
};

export const getReviewsByProductId = (productId: string): Review[] => {
  return reviews;
};
