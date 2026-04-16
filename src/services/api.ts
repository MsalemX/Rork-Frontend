// API Service for connecting to the Laravel backend
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// Admin Token management
const getAdminToken = () => localStorage.getItem('rork_admin_token');
const setAdminToken = (token: string) => localStorage.setItem('rork_admin_token', token);
const removeAdminToken = () => localStorage.removeItem('rork_admin_token');

// Customer Token management
const getCustomerToken = () => localStorage.getItem('rork_customer_token');
const setCustomerToken = (token: string) => localStorage.setItem('rork_customer_token', token);
const removeCustomerToken = () => localStorage.removeItem('rork_customer_token');

// Request helper
async function fetchApi(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  const headers: Record<string, string> = {
    ...((options.headers as Record<string, string>) || {}),
  };

  // Only add content type application/json if body is not FormData
  if (!(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  // Determine which token to use
  // If endpoint starts with /public/store/, use customer token
  let token: string | null = null;
  if (endpoint.startsWith('/public/store/')) {
    token = getCustomerToken();
  } else {
    token = getAdminToken();
  }
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    const contentType = response.headers.get('content-type');
    let data: any;

    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = { message: text || 'خطأ غير معروف في الخادم' };
    }

    if (!response.ok) {
      let errorMessage = 'حدث خطأ ما في الخادم';
      
      if (data.errors && typeof data.errors === 'object') {
        // Handle Laravel validation errors: get the first error from any field
        const firstField = Object.keys(data.errors)[0];
        if (firstField && Array.isArray(data.errors[firstField])) {
          errorMessage = data.errors[firstField][0];
        } else {
          errorMessage = JSON.stringify(data.errors);
        }
      } else if (typeof data.message === 'string') {
        errorMessage = data.message;
      } else if (typeof data.error === 'string') {
        errorMessage = data.error;
      } else if (typeof data.message === 'object') {
        errorMessage = JSON.stringify(data.message);
      }
      
      throw new Error(errorMessage);
    }

    return data;
  } catch (error: any) {
    console.error('API Error:', {
      url,
      method: options.method || 'GET',
      error: error.message
    });
    throw error;
  }
}

// Auth API (Merchant/Admin Only)
export const authApi = {
  login: async (email: string, password: string) => {
    const data = await fetchApi('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    // @ts-ignore
    if (data.token) {
      setAdminToken(data.token);
    }
    return data;
  },

  register: async (userData: { name: string; email: string; password: string; phone?: string }) => {
    const data = await fetchApi('/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    // @ts-ignore
    if (data.token) {
      setAdminToken(data.token);
    }
    return data;
  },

  logout: () => {
    removeAdminToken();
  },

  getCurrentUser: async () => {
    return fetchApi('/me');
  },

  updateProfile: async (data: any) => {
    return fetchApi('/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  isAuthenticated: () => !!getAdminToken(),
  getToken: getAdminToken,

  changePassword: async (data: any) => {
    return fetchApi('/change-password', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

// Global export
export const productsApi = {
  getAll: async (params?: { page?: number; limit?: number; search?: string; category?: string; status?: string; featured?: boolean; store_id?: number | string }) => {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, String(value));
      });
    }
    return fetchApi(`/products?${queryParams.toString()}`);
  },

  getById: async (id: number | string) => {
    return fetchApi(`/products/${id}`);
  },

  create: async (product: any) => {
    return fetchApi('/products', {
      method: 'POST',
      body: JSON.stringify(product),
    });
  },

  update: async (id: number | string, product: any) => {
    return fetchApi(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(product),
    });
  },

  delete: async (id: number | string) => {
    return fetchApi(`/products/${id}`, {
      method: 'DELETE',
    });
  },

  import: async (data: { url: string; platform: string; store_id: number | string; category_id?: number | string }) => {
    return fetchApi('/products/import', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  uploadImage: async (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    formData.append('folder', 'products');
    return fetchApi('/upload-image', {
      method: 'POST',
      body: formData,
    });
  },
};

// General image upload (for any folder: avatars, logos, covers, favicons, etc.)
export const uploadImageApi = async (file: File, folder: string = 'uploads'): Promise<{ success: boolean; url: string }> => {
  const formData = new FormData();
  formData.append('image', file);
  formData.append('folder', folder);
  return fetchApi('/upload-image', {
    method: 'POST',
    body: formData,
  });
};

// Orders API
export const ordersApi = {
  getAll: async (params?: { page?: number; limit?: number; status?: string; search?: string; store_id?: number | string }) => {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, String(value));
      });
    }
    return fetchApi(`/orders?${queryParams.toString()}`);
  },

  getById: async (id: number | string) => {
    return fetchApi(`/orders/${id}`);
  },

  create: async (order: any) => {
    return fetchApi('/orders', {
      method: 'POST',
      body: JSON.stringify(order),
    });
  },

  updateStatus: async (id: number | string, status: string) => {
    return fetchApi(`/orders/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },
  updatePaymentStatus: async (id: number | string, payment_status: string) => {
    return fetchApi(`/orders/${id}/payment-status`, {
      method: 'PUT',
      body: JSON.stringify({ payment_status }),
    });
  },
};

// Customers API
export const customersApi = {
  getAll: async (params?: { page?: number; limit?: number; search?: string; store_id?: number | string }) => {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, String(value));
      });
    }
    return fetchApi(`/customers?${queryParams.toString()}`);
  },

  getById: async (id: number | string) => {
    return fetchApi(`/customers/${id}`);
  },

  getOrders: async (customerId: number | string, storeId?: number | string) => {
    const query = storeId ? `?store_id=${storeId}` : '';
    return fetchApi(`/customers/${customerId}/orders${query}`);
  },
};

// ... keep other APIs as is, ensuring they point to either admin/merchant or customer logic ...

// Categories API
export const categoriesApi = {
  getAll: async (storeId?: number | string) => {
    const query = storeId ? `?store_id=${storeId}` : '';
    return fetchApi(`/categories${query}`);
  },

  create: async (category: any) => {
    return fetchApi('/categories', {
      method: 'POST',
      body: JSON.stringify(category),
    });
  },

  update: async (id: number | string, category: any) => {
    return fetchApi(`/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(category),
    });
  },

  delete: async (id: number | string) => {
    return fetchApi(`/categories/${id}`, {
      method: 'DELETE',
    });
  },
};

// Store Settings API
export const storeSettingsApi = {
  get: async () => fetchApi('/store'),
  update: async (data: any) => fetchApi('/store', {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  saveTheme: async (themeId: string) => {
    // Extract numeric ID: 'theme-002' -> 2, '2' -> 2
    const match = String(themeId).match(/theme-0*(\d+)/i);
    const numericId = match ? parseInt(match[1]) : parseInt(themeId) || 1;

    return fetchApi('/store/theme', {
      method: 'POST',
      body: JSON.stringify({
        theme_id: numericId,
        theme_settings: JSON.stringify({ theme_id: numericId, original_theme_id: themeId }),
      }),
    });
  },
};

// Support API
export const supportApi = {
  getAll: async () => fetchApi('/support'),
  getById: async (id: number | string) => fetchApi(`/support/${id}`),
  createTicket: async (data: any) => fetchApi('/support', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  reply: async (id: number | string, message: string) => fetchApi(`/support/${id}/reply`, {
    method: 'POST',
    body: JSON.stringify({ message }),
  }),
};

// Plans API
export const plansApi = {
  getAll: async () => {
    return fetchApi('/plans');
  },
  getById: async (id: number | string) => {
    return fetchApi(`/plans/${id}`);
  },
};

// Subscriptions API
export const subscriptionsApi = {
  getCurrent: async (storeId?: number | string) => {
    const query = storeId ? `?store_id=${storeId}` : '';
    return fetchApi(`/subscriptions/current${query}`);
  },
  create: async (data: { user_id: number | string; plan_id: number | string; store_id: number | string; type: string }) => {
    return fetchApi('/subscriptions', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

// Coupons API
export const couponsApi = {
  getAll: async (storeId?: number | string) => {
    const query = storeId ? `?store_id=${storeId}` : '';
    return fetchApi(`/coupons${query}`);
  },

  create: async (coupon: any) => {
    return fetchApi('/coupons', {
      method: 'POST',
      body: JSON.stringify(coupon),
    });
  },

  update: async (id: number | string, coupon: any) => {
    return fetchApi(`/coupons/${id}`, {
      method: 'PUT',
      body: JSON.stringify(coupon),
    });
  },

  delete: async (id: number | string) => {
    return fetchApi(`/coupons/${id}`, {
      method: 'DELETE',
    });
  },

  validate: async (code: string, orderAmount: number) => {
    return fetchApi('/coupons/validate', {
      method: 'POST',
      body: JSON.stringify({ code, orderAmount }),
    });
  },
};

// Dashboard API
export const dashboardApi = {
  getStats: async (storeId?: number | string) => {
    const query = storeId ? `?store_id=${storeId}` : '';
    return fetchApi(`/dashboard/stats${query}`);
  },
};

// Store API
export const storeApi = {
  getSettings: async () => {
    return fetchApi('/store');
  },

  updateSettings: async (settings: any) => {
    return fetchApi('/store', {
      method: 'PUT',
      body: JSON.stringify(settings),
    });
  },

  saveThemeSettings: async (themeSettings: any) => {
    return fetchApi('/store/theme', {
      method: 'POST',
      body: JSON.stringify({ 
        theme_settings: themeSettings 
      }),
    });
  },
};


// Admin API
export const adminApi = {
  getDashboardStats: async () => {
    return fetchApi('/admin/dashboard/stats');
  },
  getRecentActivity: async (limit: number = 10) => {
    return fetchApi(`/admin/dashboard/activity?limit=${limit}`);
  },
  settings: {
    get: async () => fetchApi('/admin/settings'),
    update: async (data: any) => fetchApi('/admin/settings', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  },
  stores: {
    getAll: async () => fetchApi('/stores'),
    create: async (data: any) => fetchApi('/stores', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    update: async (id: number | string, data: any) => fetchApi(`/stores/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    delete: async (id: number | string) => fetchApi(`/stores/${id}`, {
      method: 'DELETE',
    }),
  },
  users: {
    getAll: async () => fetchApi('/users'),
    update: async (id: number | string, data: any) => fetchApi(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    delete: async (id: number | string) => fetchApi(`/users/${id}`, {
      method: 'DELETE',
    }),
    getAvailableForStore: async () => fetchApi('/users/available-for-store'),
  },
  plans: {
    getAll: async () => fetchApi('/plans'),
    create: async (data: any) => fetchApi('/plans', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    update: async (id: number | string, data: any) => fetchApi(`/plans/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    delete: async (id: number | string) => fetchApi(`/plans/${id}`, {
      method: 'DELETE',
    }),
  },
  subscriptions: {
    getAll: async () => fetchApi('/subscriptions'),
    update: async (id: number | string, data: any) => fetchApi(`/subscriptions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    delete: async (id: number | string) => fetchApi(`/subscriptions/${id}`, {
      method: 'DELETE',
    }),
  },
  support: {
    getAll: async () => fetchApi('/admin/support'),
    resolve: async (id: number | string, message?: string) => fetchApi(`/admin/support/${id}/resolve`, {
      method: 'PUT',
      body: JSON.stringify({ message }),
    }),
  }
};

// Notifications API
export const notificationsApi = {
  getAll: async () => fetchApi('/notifications'),
  markAsRead: async (id: number | string) => fetchApi(`/notifications/${id}/mark-read`, { method: 'PUT' }),
  markAllAsRead: async () => fetchApi('/notifications/mark-all-read', { method: 'PUT' }),
  deleteAll: async () => fetchApi('/notifications/delete-all', { method: 'DELETE' }),
};

// Public Store API
export const publicStoreApi = {
  getStore: async (slug: string) => fetchApi(`/public/store/${slug}`),
  getProducts: async (slug: string, params?: { category_id?: number | string; search?: string }) => {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, String(value));
      });
    }
    return fetchApi(`/public/store/${slug}/products?${queryParams.toString()}`);
  },
  getProduct: async (slug: string, productId: number | string) => fetchApi(`/public/store/${slug}/product/${productId}`),
  getCategories: async (slug: string) => fetchApi(`/public/store/${slug}/categories`),
  
  // Customer Auth
  register: async (slug: string, data: any) => {
    const res = await fetchApi(`/public/store/${slug}/register`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    // @ts-ignore
    if (res.success && res.data?.token) setCustomerToken(res.data.token);
    return res;
  },
  login: async (slug: string, data: any) => {
    const res = await fetchApi(`/public/store/${slug}/login`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    // @ts-ignore
    if (res.success && res.data?.token) setCustomerToken(res.data.token);
    return res;
  },
  
  // Customer Orders
  createOrder: async (slug: string, data: any) => fetchApi(`/public/store/${slug}/orders`, {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  getOrders: async (slug: string) => fetchApi(`/public/store/${slug}/orders`),
  confirmReceived: async (slug: string, orderId: number | string) => fetchApi(`/public/store/${slug}/orders/${orderId}/confirm-received`, {
    method: 'POST',
  }),
  
  // Customer Profile
  updateProfile: async (slug: string, data: any) => fetchApi(`/public/store/${slug}/profile`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  changePassword: async (slug: string, data: any) => fetchApi(`/public/store/${slug}/change-password`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),

  // Coupons
  validateCoupon: async (slug: string, code: string, orderAmount: number) => fetchApi(`/public/store/${slug}/coupons/validate`, {
    method: 'POST',
    body: JSON.stringify({ code, order_amount: orderAmount }),
  }),
};

// Health check
export const healthApi = {
  check: async () => {
    return fetchApi('/health');
  },
};

export default {
  auth: authApi,
  products: productsApi,
  orders: ordersApi,
  customers: customersApi,
  categories: categoriesApi,
  plans: plansApi,
  coupons: couponsApi,
  dashboard: dashboardApi,
  store: storeApi,
  admin: adminApi,
  notifications: notificationsApi,
  subscriptions: subscriptionsApi,
  health: healthApi,
  publicStore: publicStoreApi,
};
