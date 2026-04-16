import React, { createContext, useContext, useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { publicStoreApi } from '@/services/api';
import { useAuth } from './AuthContext';

interface CartItem {
  id: number | string;
  name: string;
  price: number;
  tax: number;
  fees: number;
  quantity: number;
  image?: string;
}

interface StoreContextType {
  store: any;
  loading: boolean;
  cart: CartItem[];
  addToCart: (product: any, quantity?: number) => void;
  removeFromCart: (productId: number | string) => void;
  updateQuantity: (productId: number | string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

export const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const { slug } = useParams<{ slug: string }>();
  const { customerUser: user } = useAuth();
  const [store, setStore] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);

  const cartKey = `cart_${slug}_${user?.id || 'guest'}`;
  const guestCartKey = `cart_${slug}_guest`;

  useEffect(() => {
    if (slug) {
      fetchStore();
      
      // Load cart from local storage for this specific store & user
      const savedCart = localStorage.getItem(cartKey);
      let loadedCart: CartItem[] = [];

      if (savedCart) {
        try {
          loadedCart = JSON.parse(savedCart);
        } catch (e) {
          console.error('Failed to parse cart', e);
        }
      }

      // If user just logged in, merge guest cart into user cart
      if (user?.id) {
        const guestCartRaw = localStorage.getItem(guestCartKey);
        if (guestCartRaw) {
          try {
            const guestItems: CartItem[] = JSON.parse(guestCartRaw);
            // Merge: add guest items not already in user cart, increase qty for duplicates
            guestItems.forEach(guestItem => {
              const existing = loadedCart.find(item => item.id === guestItem.id);
              if (existing) {
                existing.quantity += guestItem.quantity;
              } else {
                loadedCart.push(guestItem);
              }
            });
            // Clear guest cart after merge
            localStorage.removeItem(guestCartKey);
          } catch (e) {
            console.error('Failed to merge guest cart', e);
          }
        }
      }

      setCart(loadedCart);
    }
  }, [slug, user?.id]); // Re-load when user changes

  useEffect(() => {
    if (slug && cart.length > 0) {
      localStorage.setItem(cartKey, JSON.stringify(cart));
    } else if (slug && cart.length === 0) {
        localStorage.removeItem(cartKey);
    }
  }, [cart, slug, cartKey]);

  const fetchStore = async () => {
    try {
      setLoading(true);
      const res = await publicStoreApi.getStore(slug!);
      if (res.success) {
        setStore(res.data);
      }
    } catch (error) {
      console.error('Failed to fetch store', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product: any, quantity: number = 1) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      let cartImage = product.image;
      if (!cartImage && product.images) {
        try {
          const images = typeof product.images === 'string' ? JSON.parse(product.images) : product.images;
          if (Array.isArray(images) && images.length > 0) cartImage = images[0];
        } catch (e) {}
      }

      return [...prev, {
        id: product.id,
        name: product.name,
        price: product.price,
        tax: product.tax || 0,
        fees: product.fees || 0,
        quantity,
        image: cartImage
      }];
    });
  };

  const removeFromCart = (productId: number | string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number | string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item =>
      item.id === productId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider value={{
      store,
      loading,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
