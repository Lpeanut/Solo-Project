import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import type { Product } from '../../types';
import { Badge } from '../common/Badge';
import { useUserStore } from '../../stores/userStore';
import { useCartStore } from '../../stores/cartStore';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { toggleFavorite, isFavorite } = useUserStore();
  const { addItem } = useCartStore();
  const favorite = isFavorite(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: 1,
      size: product.sizes[0],
      color: product.colors[0]?.name || '',
    });
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  return (
    <Link to={`/products/${product.id}`} className="group block">
      <div className="bg-white rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300">
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          />
          
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && <Badge variant="new">新品</Badge>}
            {product.originalPrice && (
              <Badge variant="accent">
                {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
              </Badge>
            )}
          </div>

          <button
            onClick={handleToggleFavorite}
            className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors duration-300"
          >
            <Heart
              className={`w-5 h-5 transition-colors duration-300 ${
                favorite ? 'fill-accent text-accent' : 'text-primary'
              }`}
            />
          </button>

          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={handleAddToCart}
              className="w-full bg-primary/95 backdrop-blur-sm text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-primary transition-colors duration-300"
            >
              <ShoppingBag className="w-4 h-4" />
              加入购物车
            </button>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-1 mb-2">
            <Star className="w-4 h-4 fill-accent text-accent" />
            <span className="text-sm font-medium text-primary">{product.rating}</span>
            <span className="text-sm text-muted">({product.reviewCount})</span>
          </div>
          
          <h3 className="font-medium text-primary mb-2 line-clamp-1 group-hover:text-accent transition-colors duration-300">
            {product.name}
          </h3>
          
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-primary">
              ¥{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted line-through">
                ¥{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {product.colors.length > 1 && (
            <div className="flex gap-1.5 mt-3">
              {product.colors.slice(0, 4).map((color, index) => (
                <div
                  key={index}
                  className="w-5 h-5 rounded-full border border-gray-200"
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="text-xs text-muted">+{product.colors.length - 4}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};
