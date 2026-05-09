import { Package, Clock, CheckCircle, Truck, Star, X } from 'lucide-react';
import { useUserStore } from '../../stores/userStore';
import { Link } from 'react-router-dom';
import type { OrderStatus } from '../../types';

const statusConfig: Record<OrderStatus, { label: string; icon: typeof Package; color: string }> = {
  pending: { label: '待支付', icon: Clock, color: 'text-yellow-600 bg-yellow-50' },
  paid: { label: '已支付', icon: CheckCircle, color: 'text-blue-600 bg-blue-50' },
  shipped: { label: '已发货', icon: Truck, color: 'text-purple-600 bg-purple-50' },
  delivered: { label: '已收货', icon: CheckCircle, color: 'text-green-600 bg-green-50' },
  cancelled: { label: '已取消', icon: X, color: 'text-red-600 bg-red-50' },
};

export const OrdersPage = () => {
  const { orders } = useUserStore();

  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 shadow-sm">
        <h2 className="font-heading text-2xl font-semibold text-primary mb-6">
          我的订单
        </h2>
        <div className="flex flex-col items-center justify-center py-12">
          <Package className="w-16 h-16 text-muted mb-4" />
          <h3 className="font-medium text-primary mb-2">暂无订单</h3>
          <p className="text-muted mb-6">快去选购心仪的商品吧</p>
          <Link to="/products">
            <button className="px-6 py-3 bg-accent text-white rounded-xl font-medium hover:bg-opacity-90 transition-colors">
              去购物
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
      <h2 className="font-heading text-2xl font-semibold text-primary mb-6">
        我的订单
      </h2>

      <div className="space-y-6">
        {orders.map((order) => {
          const status = statusConfig[order.status];
          const StatusIcon = status.icon;

          return (
            <div key={order.id} className="border border-gray-100 rounded-xl overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-secondary/20">
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted">订单号: {order.id}</span>
                  <span className="text-sm text-muted">{order.createdAt}</span>
                </div>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${status.color}`}>
                  <StatusIcon className="w-4 h-4" />
                  <span className="text-sm font-medium">{status.label}</span>
                </div>
              </div>

              <div className="p-4">
                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-primary line-clamp-1">{item.name}</h4>
                        <p className="text-sm text-muted">
                          {item.size} / {item.color} × {item.quantity}
                        </p>
                      </div>
                      <p className="font-medium text-primary">
                        ¥{(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <p className="font-semibold text-primary">
                    合计: ¥{order.totalAmount.toLocaleString()}
                  </p>
                  <div className="flex gap-2">
                    {order.status === 'pending' && (
                      <>
                        <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm hover:bg-secondary transition-colors">
                          取消订单
                        </button>
                        <button className="px-4 py-2 bg-accent text-white rounded-lg text-sm hover:bg-opacity-90 transition-colors">
                          去支付
                        </button>
                      </>
                    )}
                    {order.status === 'shipped' && (
                      <button className="px-4 py-2 border border-accent text-accent rounded-lg text-sm hover:bg-accent hover:text-white transition-colors">
                        查看物流
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
