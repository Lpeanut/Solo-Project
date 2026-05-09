import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, ArrowRight, Tag } from 'lucide-react';
import { Button } from '../components/common';
import { useCartStore } from '../stores/cartStore';

export const CartPage = () => {
  const { items, removeItem, updateQuantity, totalPrice } = useCartStore();
  const subtotal = totalPrice();
  const shipping = subtotal >= 499 ? 0 : 30;
  const discount = 0;

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-20 bg-background">
        <div className="container-custom py-16">
          <div className="flex flex-col items-center justify-center text-center">
            <ShoppingBag className="w-24 h-24 text-muted mb-6" />
            <h1 className="font-heading text-3xl font-bold text-primary mb-4">
              购物车是空的
            </h1>
            <p className="text-muted mb-8">
              快去挑选心仪的商品吧
            </p>
            <Link to="/products">
              <Button variant="accent" size="lg">
                开始购物
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-background">
      <div className="container-custom py-8">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-8">
          购物车
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.size}-${item.color}`}
                className="bg-white rounded-xl p-4 md:p-6 shadow-sm"
              >
                <div className="flex gap-4 md:gap-6">
                  <Link to={`/products/${item.productId}`} className="flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-lg"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-4">
                      <div>
                        <Link
                          to={`/products/${item.productId}`}
                          className="font-medium text-primary hover:text-accent transition-colors line-clamp-1"
                        >
                          {item.name}
                        </Link>
                        <p className="text-sm text-muted mt-1">
                          {item.size} / {item.color}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="p-2 text-muted hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-end justify-between gap-4 mt-4">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center border border-gray-200 rounded-lg">
                          <button
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity - 1)
                            }
                            className="p-2 hover:bg-secondary transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-10 text-center font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity + 1)
                            }
                            className="p-2 hover:bg-secondary transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-lg font-semibold text-primary">
                          ¥{(item.price * item.quantity).toLocaleString()}
                        </p>
                        {item.quantity > 1 && (
                          <p className="text-sm text-muted">
                            ¥{item.price.toLocaleString()} / 件
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-muted hover:text-primary transition-colors mt-4"
            >
              <ArrowLeft className="w-4 h-4" />
              继续购物
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
              <h2 className="font-heading text-xl font-semibold text-primary mb-6">
                订单摘要
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-muted">
                  <span>商品小计</span>
                  <span>¥{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>运费</span>
                  <span>
                    {shipping === 0 ? (
                      <span className="text-green-600">免费</span>
                    ) : (
                      `¥${shipping}`
                    )}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>优惠</span>
                    <span>-¥{discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-muted">
                  <span>预计送达</span>
                  <span>3-5个工作日</span>
                </div>
              </div>

              {/* Coupon */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                    <input
                      type="text"
                      placeholder="输入优惠码"
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-accent"
                    />
                  </div>
                  <Button variant="outline" size="md">
                    使用
                  </Button>
                </div>
                {subtotal < 499 && (
                  <p className="text-sm text-muted mt-2">
                    再买¥{(499 - subtotal).toLocaleString()}可免运费
                  </p>
                )}
              </div>

              <div className="border-t border-gray-100 pt-4 mb-6">
                <div className="flex justify-between">
                  <span className="font-medium text-primary">合计</span>
                  <span className="text-2xl font-bold text-primary">
                    ¥{(subtotal + shipping - discount).toLocaleString()}
                  </span>
                </div>
              </div>

              <Button variant="accent" size="lg" className="w-full mb-4">
                去结算 ({items.reduce((sum, item) => sum + item.quantity, 0)}件)
              </Button>

              <p className="text-xs text-center text-muted">
                点击结算即表示您同意我们的
                <span className="text-primary cursor-pointer hover:underline">
                  服务条款
                </span>
                和
                <span className="text-primary cursor-pointer hover:underline">
                  隐私政策
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
