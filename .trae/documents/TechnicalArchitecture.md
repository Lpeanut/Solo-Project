# 电商网站技术架构文档

## 1. 架构设计

本项目采用前端单页应用架构，使用 React + TypeScript 构建响应式电商网站。前端完全独立，通过本地状态管理和模拟数据实现所有功能，无需后端服务。

```mermaid
graph TB
    subgraph 前端层
        A[React 应用] --> B[路由层 React Router]
        B --> C[页面组件]
        C --> D[功能组件]
        D --> E[UI 组件库]
    end
    
    subgraph 状态管理层
        F[Zustand 商店] --> G[购物车状态]
        F --> H[用户状态]
        F --> I[商品状态]
    end
    
    subgraph 数据层
        J[Mock 数据] --> K[商品数据]
        J --> L[用户数据]
        J --> M[订单数据]
    end
    
    C --> F
    F --> J
    E --> J
```

**架构特点**：

- **组件化设计**：将界面拆分为独立的可复用组件，每个组件职责单一
- **状态管理**：使用 Zustand 进行全局状态管理，简化购物车和用户状态的处理
- **路由管理**：采用 React Router 实现单页应用的路由跳转和参数传递
- **样式方案**：使用 Tailwind CSS 配合自定义 CSS 变量实现主题管理
- **模拟数据**：使用本地 JSON 数据模拟商品信息和用户数据

## 2. 技术选型

### 2.1 前端技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 18.x | UI 框架 |
| TypeScript | 5.x | 类型安全 |
| Vite | 5.x | 构建工具 |
| React Router | 6.x | 路由管理 |
| Zustand | 4.x | 状态管理 |
| Tailwind CSS | 3.x | 样式框架 |
| Lucide React | 最新版 | 图标库 |

### 2.2 项目初始化

使用 Vite 快速初始化 React + TypeScript 项目：

```bash
npm create vite@latest shop -- --template react-ts
cd shop
npm install
npm install react-router-dom zustand lucide-react tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 2.3 项目结构

```
shop/
├── src/
│   ├── components/          # 可复用组件
│   │   ├── common/          # 通用组件（按钮、输入框、卡片等）
│   │   ├── layout/          # 布局组件（导航栏、页脚、侧边栏）
│   │   ├── product/         # 商品相关组件（商品卡片、图片画廊等）
│   │   └── cart/            # 购物车组件
│   ├── pages/               # 页面组件
│   │   ├── Home/            # 首页
│   │   ├── Products/        # 商品列表页
│   │   ├── ProductDetail/   # 商品详情页
│   │   ├── Cart/            # 购物车页
│   │   └── Profile/         # 个人中心页
│   ├── stores/              # Zustand 状态管理
│   │   ├── cartStore.ts     # 购物车状态
│   │   └── userStore.ts     # 用户状态
│   ├── data/                # 模拟数据
│   │   └── products.ts      # 商品数据
│   ├── types/               # TypeScript 类型定义
│   │   └── index.ts        # 全局类型
│   ├── styles/              # 全局样式
│   │   └── index.css        # 全局 CSS
│   ├── App.tsx              # 应用入口
│   └── main.tsx             # React 渲染入口
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

## 3. 路由定义

### 3.1 路由表

| 路由路径 | 页面组件 | 功能描述 |
|----------|----------|----------|
| `/` | Home | 首页，展示品牌故事和精选商品 |
| `/products` | Products | 商品列表页，支持分类筛选和排序 |
| `/products/:id` | ProductDetail | 商品详情页，展示完整商品信息和评论 |
| `/cart` | Cart | 购物车页面，管理已选商品 |
| `/profile` | Profile | 个人中心，管理订单和个人信息 |
| `/profile/orders` | Orders | 订单列表页 |
| `/profile/addresses` | Addresses | 收货地址管理页 |
| `/profile/favorites` | Favorites | 收藏夹页面 |

### 3.2 路由守卫

- 购物车和个人中心页面需要用户登录状态
- 未登录用户访问时重定向到首页（模拟登录状态）

## 4. 数据模型

### 4.1 商品数据模型

```typescript
interface Product {
  id: string;                    // 商品唯一标识
  name: string;                   // 商品名称
  price: number;                  // 商品价格
  originalPrice?: number;        // 原价（用于显示折扣）
  category: string;              // 商品分类
  categoryId: string;            // 分类ID
  description: string;            // 商品描述
  images: string[];               // 商品图片列表
  sizes: string[];                // 可选尺码
  colors: ColorOption[];          // 可选颜色
  stock: number;                  // 库存数量
  rating: number;                 // 评分（1-5）
  reviewCount: number;            // 评论数量
  isNew: boolean;                 // 是否为新品
  isFeatured: boolean;            // 是否为精选
  createdAt: string;              // 创建时间
}

interface ColorOption {
  name: string;                   // 颜色名称
  hex: string;                    // 颜色值
}
```

### 4.2 购物车数据模型

```typescript
interface CartItem {
  productId: string;              // 商品ID
  name: string;                   // 商品名称
  price: number;                  // 单价
  image: string;                  // 商品图片
  quantity: number;               // 购买数量
  size: string;                   // 选中的尺码
  color: string;                  // 选中的颜色
}

interface CartStore {
  items: CartItem[];              // 购物车商品列表
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalPrice: () => number;      // 计算总价
  itemCount: () => number;        // 商品总数
}
```

### 4.3 订单数据模型

```typescript
interface Order {
  id: string;                     // 订单号
  items: CartItem[];              // 订单商品列表
  totalAmount: number;            // 订单总金额
  status: OrderStatus;            // 订单状态
  address: Address;               // 收货地址
  createdAt: string;              // 下单时间
  updatedAt: string;              // 更新时间
}

type OrderStatus = 
  | 'pending'      // 待支付
  | 'paid'        // 已支付
  | 'shipped'     // 已发货
  | 'delivered'   // 已收货
  | 'cancelled';  // 已取消

interface Address {
  id: string;
  name: string;                   // 收货人姓名
  phone: string;                 // 联系电话
  province: string;              // 省份
  city: string;                   // 城市
  district: string;               // 区/县
  detail: string;                 // 详细地址
  isDefault: boolean;             // 是否为默认地址
}
```

### 4.4 用户数据模型

```typescript
interface User {
  id: string;
  name: string;                   // 用户名
  email: string;                 // 邮箱
  avatar?: string;               // 头像URL
  phone?: string;                // 手机号
  createdAt: string;             // 注册时间
}

interface UserStore {
  user: User | null;              // 当前用户
  isLoggedIn: boolean;            // 登录状态
  favorites: string[];            // 收藏的商品ID列表
  login: (user: User) => void;
  logout: () => void;
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
}
```

## 5. 组件结构

### 5.1 通用组件库

| 组件名称 | 组件路径 | 功能描述 |
|----------|----------|----------|
| Button | components/common/Button | 多样式按钮组件，支持primary/secondary/ghost变体 |
| Input | components/common/Input | 输入框组件，支持多种类型和验证状态 |
| Badge | components/common/Badge | 标签组件，用于显示折扣、新品等状态 |
| Modal | components/common/Modal | 模态框组件 |
| Spinner | components/common/Spinner | 加载动画组件 |
| Toast | components/common/Toast | 轻提示组件 |

### 5.2 布局组件

| 组件名称 | 组件路径 | 功能描述 |
|----------|----------|----------|
| Header | components/layout/Header | 顶部导航栏，含Logo、搜索、用户入口 |
| Footer | components/layout/Footer | 底部区域，含版权信息和链接 |
| Sidebar | components/layout/Sidebar | 个人中心侧边导航栏 |
| MobileNav | components/layout/MobileNav | 移动端底部导航 |

### 5.3 业务组件

| 组件名称 | 组件路径 | 功能描述 |
|----------|----------|----------|
| ProductCard | components/product/ProductCard | 商品卡片，展示商品图片、名称、价格 |
| ProductGrid | components/product/ProductGrid | 商品网格容器 |
| ProductGallery | components/product/ProductGallery | 商品图片画廊组件 |
| ProductFilters | components/product/ProductFilters | 商品筛选组件 |
| CartItem | components/cart/CartItem | 购物车商品项 |
| CartSummary | components/cart/CartSummary | 购物车价格汇总 |
| AddressForm | components/profile/AddressForm | 地址表单组件 |

## 6. 状态管理设计

### 6.1 购物车状态（Zustand）

```typescript
// stores/cartStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size: string;
  color: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}
```

### 6.2 用户状态（Zustand）

```typescript
// stores/userStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  name: string;
  email: string;
}

interface UserStore {
  user: User | null;
  isLoggedIn: boolean;
  favorites: string[];
  login: (user: User) => void;
  logout: () => void;
  toggleFavorite: (productId: string) => void;
}
```

## 7. 样式设计系统

### 7.1 主题色变量

```css
:root {
  /* 基础色 */
  --color-primary: #1a1a1a;       /* 深炭黑 */
  --color-secondary: #f5f2ed;     /* 米白色 */
  --color-accent: #c9a76c;        /* 玫瑰金 */
  --color-muted: #8a8a8a;         /* 柔和灰 */
  --color-background: #ffffff;    /* 纯白背景 */
  
  /* 功能色 */
  --color-success: #4ade80;
  --color-error: #ef4444;
  --color-warning: #f59e0b;
  
  /* 间距系统 */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --spacing-2xl: 48px;
  --spacing-3xl: 64px;
  
  /* 圆角 */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;
  
  /* 阴影 */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  
  /* 过渡 */
  --transition-fast: 150ms ease-out;
  --transition-normal: 300ms ease-out;
  --transition-slow: 500ms ease-out;
}
```

### 7.2 字体系统

```css
/* 字体引入 */
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap');

:root {
  --font-heading: 'Playfair Display', 'Noto Serif SC', serif;
  --font-body: 'Noto Sans SC', -apple-system, sans-serif;
  
  /* 字号 */
  --text-xs: 12px;
  --text-sm: 14px;
  --text-base: 16px;
  --text-lg: 18px;
  --text-xl: 20px;
  --text-2xl: 24px;
  --text-3xl: 30px;
  --text-4xl: 36px;
  --text-5xl: 48px;
  --text-6xl: 60px;
  --text-hero: 72px;
}
```

## 8. 动画效果设计

### 8.1 页面加载动画

```css
/* 元素依次淡入动画 */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out forwards;
}

/* 错开延迟 */
.stagger-1 { animation-delay: 0ms; }
.stagger-2 { animation-delay: 100ms; }
.stagger-3 { animation-delay: 200ms; }
.stagger-4 { animation-delay: 300ms; }
```

### 8.2 交互反馈动画

```css
/* 悬停效果 */
.card-hover {
  transition: transform var(--transition-normal), 
              box-shadow var(--transition-normal);
}

.card-hover:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

/* 图片缩放 */
.image-zoom {
  transition: transform var(--transition-normal);
  overflow: hidden;
}

.image-zoom img {
  transition: transform var(--transition-normal);
}

.image-zoom:hover img {
  transform: scale(1.05);
}
```

### 8.3 滚动动画

```typescript
// 使用 Intersection Observer 实现滚动触发动画
const useScrollAnimation = (ref: RefObject<HTMLElement>) => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    
    if (ref.current) {
      observer.observe(ref.current);
    }
    
    return () => observer.disconnect();
  }, [ref]);
  
  return isVisible;
};
```

## 9. 模拟数据示例

### 9.1 商品分类

```typescript
const categories = [
  { id: 'clothing', name: '服装', icon: 'Shirt', image: '/images/category-clothing.jpg' },
  { id: 'accessories', name: '配饰', icon: 'Watch', image: '/images/category-accessories.jpg' },
  { id: 'bags', name: '箱包', icon: 'Briefcase', image: '/images/category-bags.jpg' },
  { id: 'shoes', name: '鞋履', icon: 'Footprints', image: '/images/category-shoes.jpg' },
  { id: 'home', name: '家居', icon: 'Home', image: '/images/category-home.jpg' },
  { id: 'beauty', name: '美妆', icon: 'Sparkles', image: '/images/category-beauty.jpg' },
];
```

### 9.2 示例商品数据

```typescript
const products: Product[] = [
  {
    id: 'prod-001',
    name: '精纺羊毛大衣',
    price: 2999,
    originalPrice: 3999,
    category: '服装',
    categoryId: 'clothing',
    description: '采用100%澳洲美利奴羊毛，经典双排扣设计，简约而不简单。适合商务场合和日常穿搭。',
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800',
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800',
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
  // ... 更多商品数据
];
```

## 10. 性能优化策略

### 10.1 图片优化

- 使用 WebP 格式图片，支持的图片使用 WebP
- 实现图片懒加载，使用原生 `loading="lazy"` 属性
- 提供适当的图片尺寸，避免加载过大的图片

### 10.2 代码分割

```typescript
// 使用 React.lazy 进行路由级别的代码分割
const Home = lazy(() => import('./pages/Home'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));

// 在路由中使用
<Suspense fallback={<Spinner />}>
  <Routes>
    <Route path="/" element={<Home />} />
    {/* ... */}
  </Routes>
</Suspense>
```

### 10.3 状态缓存

- 购物车状态使用 `zustand/middleware` 的 `persist` 进行本地持久化
- 商品数据缓存在内存中，避免重复请求
