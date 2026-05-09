import { Heart } from 'lucide-react';
import { ProductCard } from '../../components/product/ProductCard';
import { useUserStore } from '../../stores/userStore';
import { products } from '../../data/products';
import { Link } from 'react-router-dom';
import { Button } from '../../components/common';

export const FavoritesPage = () => {
  const { favorites } = useUserStore();
  const favoriteProducts = products.filter(p => favorites.includes(p.id));

  if (favorites.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 shadow-sm">
        <h2 className="font-heading text-2xl font-semibold text-primary mb-6">
          我的收藏
        </h2>
        <div className="flex flex-col items-center justify-center py-12">
          <Heart className="w-16 h-16 text-muted mb-4" />
          <h3 className="font-medium text-primary mb-2">暂无收藏</h3>
          <p className="text-muted mb-6">收藏喜欢的商品，随时查看</p>
          <Link to="/products">
            <Button variant="accent">去购物</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-2xl font-semibold text-primary">
          我的收藏
        </h2>
        <span className="text-muted">{favoriteProducts.length} 件商品</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {favoriteProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
