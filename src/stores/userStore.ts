import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Address, Order } from '../types';

interface UserStore {
  user: User | null;
  isLoggedIn: boolean;
  favorites: string[];
  addresses: Address[];
  orders: Order[];
  login: (user: User) => void;
  logout: () => void;
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  addAddress: (address: Address) => void;
  removeAddress: (id: string) => void;
  updateAddress: (address: Address) => void;
  addOrder: (order: Order) => void;
}

const defaultUser: User = {
  id: 'user-001',
  name: '林晓风',
  email: 'linxiaofeng@example.com',
  phone: '138****8888',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100',
  createdAt: '2023-06-15',
};

const defaultAddresses: Address[] = [
  {
    id: 'addr-001',
    name: '林晓风',
    phone: '13812345678',
    province: '上海市',
    city: '上海市',
    district: '浦东新区',
    detail: '陆家嘴金融中心1号楼1501室',
    isDefault: true,
  },
  {
    id: 'addr-002',
    name: '林晓风',
    phone: '13812345678',
    province: '北京市',
    city: '北京市',
    district: '朝阳区',
    detail: '三里屯SOHO A座802室',
    isDefault: false,
  },
];

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      user: defaultUser,
      isLoggedIn: true,
      favorites: ['prod-001', 'prod-003', 'prod-006'],
      addresses: defaultAddresses,
      orders: [],
      
      login: (user: User) => {
        set({ user, isLoggedIn: true });
      },
      
      logout: () => {
        set({ user: null, isLoggedIn: false });
      },
      
      toggleFavorite: (productId: string) => {
        const favorites = get().favorites;
        if (favorites.includes(productId)) {
          set({ favorites: favorites.filter(id => id !== productId) });
        } else {
          set({ favorites: [...favorites, productId] });
        }
      },
      
      isFavorite: (productId: string) => {
        return get().favorites.includes(productId);
      },
      
      addAddress: (address: Address) => {
        set(state => ({
          addresses: [...state.addresses, address],
        }));
      },
      
      removeAddress: (id: string) => {
        set(state => ({
          addresses: state.addresses.filter(a => a.id !== id),
        }));
      },
      
      updateAddress: (address: Address) => {
        set(state => ({
          addresses: state.addresses.map(a => a.id === address.id ? address : a),
        }));
      },
      
      addOrder: (order: Order) => {
        set(state => ({
          orders: [order, ...state.orders],
        }));
      },
    }),
    {
      name: 'user-storage',
    }
  )
);
