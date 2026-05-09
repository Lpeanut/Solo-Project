import { useState } from 'react';
import { Plus, Edit2, Trash2, Check, MapPin } from 'lucide-react';
import { Button, Input } from '../../components/common';
import { useUserStore } from '../../stores/userStore';
import type { Address } from '../../types';

export const AddressesPage = () => {
  const { addresses, addAddress, removeAddress, updateAddress } = useUserStore();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Address>>({
    name: '',
    phone: '',
    province: '',
    city: '',
    district: '',
    detail: '',
    isDefault: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateAddress({ ...formData, id: editingId } as Address);
      setEditingId(null);
    } else {
      addAddress({
        ...formData,
        id: `addr-${Date.now()}`,
      } as Address);
      setIsAdding(false);
    }
    setFormData({
      name: '',
      phone: '',
      province: '',
      city: '',
      district: '',
      detail: '',
      isDefault: false,
    });
  };

  const handleEdit = (address: Address) => {
    setEditingId(address.id);
    setFormData(address);
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({
      name: '',
      phone: '',
      province: '',
      city: '',
      district: '',
      detail: '',
      isDefault: false,
    });
  };

  return (
    <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-2xl font-semibold text-primary">
          收货地址
        </h2>
        {!isAdding && !editingId && (
          <Button variant="accent" onClick={() => setIsAdding(true)}>
            <Plus className="w-4 h-4 mr-2" />
            新增地址
          </Button>
        )}
      </div>

      {(isAdding || editingId) && (
        <form onSubmit={handleSubmit} className="mb-8 p-6 bg-secondary/20 rounded-xl">
          <h3 className="font-medium text-primary mb-4">
            {editingId ? '编辑地址' : '新增地址'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="收货人"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <Input
              label="手机号"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
            <Input
              label="省份"
              value={formData.province}
              onChange={(e) => setFormData({ ...formData, province: e.target.value })}
              required
            />
            <Input
              label="城市"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              required
            />
            <Input
              label="区县"
              value={formData.district}
              onChange={(e) => setFormData({ ...formData, district: e.target.value })}
              required
            />
            <Input
              label="详细地址"
              value={formData.detail}
              onChange={(e) => setFormData({ ...formData, detail: e.target.value })}
              required
            />
          </div>
          <div className="flex items-center gap-4 mt-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isDefault}
                onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                className="w-4 h-4 accent-accent"
              />
              <span className="text-sm text-primary">设为默认地址</span>
            </label>
          </div>
          <div className="flex gap-4 mt-6">
            <Button type="button" variant="outline" onClick={handleCancel}>
              取消
            </Button>
            <Button type="submit" variant="accent">
              保存
            </Button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {addresses.map((address) => (
          <div
            key={address.id}
            className={`p-4 border rounded-xl transition-colors ${
              address.isDefault ? 'border-accent bg-accent/5' : 'border-gray-100'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent mt-1" />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-primary">{address.name}</span>
                    <span className="text-sm text-muted">{address.phone}</span>
                    {address.isDefault && (
                      <span className="px-2 py-0.5 text-xs bg-accent text-white rounded-full">
                        默认
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted">
                    {address.province} {address.city} {address.district} {address.detail}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleEdit(address)}
                  className="p-2 text-muted hover:text-primary transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => removeAddress(address.id)}
                  className="p-2 text-muted hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {addresses.length === 0 && !isAdding && (
          <div className="flex flex-col items-center justify-center py-12">
            <MapPin className="w-16 h-16 text-muted mb-4" />
            <h3 className="font-medium text-primary mb-2">暂无收货地址</h3>
            <p className="text-muted mb-6">添加收货地址方便下次购物</p>
            <Button variant="accent" onClick={() => setIsAdding(true)}>
              添加地址
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
