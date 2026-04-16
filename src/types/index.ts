// Types for Rork Store Platform

// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: 'admin' | 'manager' | 'staff' | 'marketer';
  status: 'active' | 'inactive' | 'suspended';
  createdAt: string;
  lastLogin?: string;
  twoFactorEnabled?: boolean;
  biometricEnabled?: boolean;
  pinEnabled?: boolean;
}

// Store Types
export interface Store {
  id: string;
  name: string;
  description?: string;
  logo?: string;
  favicon?: string;
  primaryColor: string;
  secondaryColor?: string;
  fontFamily?: string;
  domain?: string;
  customDomain?: string;
  isActive: boolean;
  createdAt: string;
  settings: StoreSettings;
}

export interface StoreSettings {
  currency: string;
  language: string;
  timezone: string;
  weightUnit: string;
  dimensionUnit: string;
}

// Multi-store Types
export interface SubStore {
  id: string;
  name: string;
  slug: string;
  description?: string;
  logo?: string;
  managerId?: string;
  managerName?: string;
  productsCount: number;
  ordersCount: number;
  revenue: number;
  status: 'active' | 'inactive' | 'maintenance';
  createdAt: string;
  settings: SubStoreSettings;
}

export interface SubStoreSettings {
  theme: string;
  primaryColor: string;
  allowCustomDomain: boolean;
  customDomain?: string;
}

// Product Types
export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  compareAtPrice?: number;
  cost?: number;
  sku?: string;
  barcode?: string;
  quantity: number;
  trackQuantity: boolean;
  images: string[];
  category?: string;
  tags: string[];
  status: 'active' | 'draft' | 'archived';
  variants?: ProductVariant[];
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  price: number;
  quantity: number;
  sku?: string;
  barcode?: string;
  options: Record<string, string>;
}

// Order Types
export interface Order {
  id: string;
  orderNumber: string;
  customer: Customer;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  shippingMethod?: string;
  trackingNumber?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  name: string;
  variant?: string;
  quantity: number;
  price: number;
  total: number;
  image?: string;
}

// Customer Types
export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  ordersCount: number;
  totalSpent: number;
  addresses: Address[];
  createdAt: string;
  lastOrderAt?: string;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  address1: string;
  address2?: string;
  city: string;
  state?: string;
  country: string;
  zip: string;
  isDefault: boolean;
}

// Coupon Types
export interface Coupon {
  id: string;
  code: string;
  description?: string;
  type: 'percentage' | 'fixed' | 'free_shipping' | 'buy_x_get_y';
  value: number;
  minPurchase?: number;
  maxDiscount?: number;
  usageLimit?: number;
  usageCount: number;
  startDate?: string;
  endDate?: string;
  appliesTo: 'all' | 'products' | 'categories' | 'collections';
  productIds?: string[];
  categoryIds?: string[];
  isActive: boolean;
  createdAt: string;
}

// Staff Types
export interface StaffMember {
  id: string;
  userId: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'owner' | 'admin' | 'manager' | 'staff' | 'support';
  permissions: Permission[];
  stores: string[];
  lastActive?: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface Permission {
  module: string;
  actions: ('view' | 'create' | 'edit' | 'delete' | 'manage')[];
}

// Activity Log Types
export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  action: string;
  module: string;
  details?: string;
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
}

// Backup Types
export interface Backup {
  id: string;
  name: string;
  type: 'automatic' | 'manual';
  size: number;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  includes: BackupIncludes;
  downloadUrl?: string;
  createdAt: string;
  expiresAt?: string;
}

export interface BackupIncludes {
  products: boolean;
  orders: boolean;
  customers: boolean;
  settings: boolean;
  themes: boolean;
  files: boolean;
}

// Marketing Types
export interface MarketingCampaign {
  id: string;
  name: string;
  type: 'email' | 'sms' | 'push' | 'social' | 'abandoned_cart';
  status: 'draft' | 'scheduled' | 'active' | 'paused' | 'completed';
  audience: CampaignAudience;
  content: CampaignContent;
  schedule?: CampaignSchedule;
  stats: CampaignStats;
  createdAt: string;
  sentAt?: string;
}

export interface CampaignAudience {
  type: 'all' | 'customers' | 'subscribers' | 'segment' | 'custom';
  segmentId?: string;
  filters?: Record<string, any>;
  count: number;
}

export interface CampaignContent {
  subject?: string;
  body: string;
  template?: string;
  ctaText?: string;
  ctaUrl?: string;
}

export interface CampaignSchedule {
  sendNow: boolean;
  sendAt?: string;
  timezone: string;
}

export interface CampaignStats {
  sent: number;
  delivered: number;
  opened: number;
  clicked: number;
  converted: number;
  revenue: number;
}

// Commission Types
export interface Commission {
  id: string;
  marketerId: string;
  marketerName: string;
  orderId: string;
  orderNumber: string;
  customerName: string;
  amount: number;
  rate: number;
  status: 'pending' | 'approved' | 'paid' | 'cancelled';
  createdAt: string;
  approvedAt?: string;
  paidAt?: string;
}

export interface Marketer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  code: string;
  commissionRate: number;
  totalSales: number;
  totalCommission: number;
  paidCommission: number;
  pendingCommission: number;
  referrals: number;
  status: 'active' | 'inactive' | 'suspended';
  createdAt: string;
}

// Theme Types
export interface Theme {
  id: string;
  name: string;
  description?: string;
  preview: string;
  screenshots: string[];
  category: string;
  price: number;
  isFree: boolean;
  isInstalled: boolean;
  isActive: boolean;
  version: string;
  author: string;
  settings: ThemeSettings;
}

export interface ThemeSettings {
  colors: ThemeColors;
  fonts: ThemeFonts;
  header: HeaderSettings;
  footer: FooterSettings;
  product: ProductSettings;
  homepage: HomepageSettings;
}

export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  text: string;
  accent: string;
}

export interface ThemeFonts {
  heading: string;
  body: string;
  arabic: string;
}

export interface HeaderSettings {
  layout: 'default' | 'centered' | 'minimal' | 'modern';
  sticky: boolean;
  showSearch: boolean;
  showCart: boolean;
  showWishlist: boolean;
  showAccount: boolean;
  menuItems: MenuItem[];
}

export interface MenuItem {
  id: string;
  label: string;
  url: string;
  children?: MenuItem[];
}

export interface FooterSettings {
  layout: 'default' | 'minimal' | 'modern' | 'expanded';
  showNewsletter: boolean;
  showSocial: boolean;
  showPaymentMethods: boolean;
  columns: FooterColumn[];
  bottomText?: string;
}

export interface FooterColumn {
  id: string;
  title: string;
  links: { label: string; url: string }[];
}

export interface ProductSettings {
  showSku: boolean;
  showBarcode: boolean;
  showQuantity: boolean;
  showReviews: boolean;
  showRelated: boolean;
  imageZoom: boolean;
}

export interface HomepageSettings {
  sections: HomepageSection[];
}

export interface HomepageSection {
  id: string;
  type: 'slider' | 'banner' | 'products' | 'categories' | 'featured' | 'testimonials' | 'newsletter' | 'custom';
  title?: string;
  settings: Record<string, any>;
  enabled: boolean;
  order: number;
}

// Domain Types
export interface Domain {
  id: string;
  name: string;
  type: 'subdomain' | 'custom';
  isDefault: boolean;
  isActive: boolean;
  sslStatus: 'pending' | 'active' | 'expired' | 'error';
  dnsRecords?: DNSRecord[];
  createdAt: string;
  verifiedAt?: string;
  expiresAt?: string;
}

export interface DNSRecord {
  type: 'A' | 'CNAME' | 'MX' | 'TXT';
  name: string;
  value: string;
  ttl?: number;
  priority?: number;
}

// Page Types
export interface Page {
  id: string;
  title: string;
  slug: string;
  content: string;
  metaTitle?: string;
  metaDescription?: string;
  isPublished: boolean;
  isHomepage: boolean;
  template?: string;
  createdAt: string;
  updatedAt: string;
}

// Subscription Types
export interface SubscriptionPlan {
  id: string;
  name: string;
  description?: string;
  price: number;
  billingCycle: 'monthly' | 'yearly';
  features: PlanFeature[];
  limits: PlanLimits;
  isPopular?: boolean;
  isEnterprise?: boolean;
}

export interface PlanFeature {
  name: string;
  included: boolean;
  limit?: number | string;
}

export interface PlanLimits {
  products: number;
  staff: number;
  stores: number;
  storage: number;
  bandwidth: number;
  orders: number;
}

export interface Subscription {
  id: string;
  planId: string;
  planName: string;
  status: 'active' | 'cancelled' | 'expired' | 'pending';
  startDate: string;
  endDate: string;
  nextBillingDate: string;
  paymentMethod?: string;
  autoRenew: boolean;
}

// Notification Types
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  actionUrl?: string;
  actionText?: string;
  createdAt: string;
}

// Report Types
export interface Report {
  id: string;
  name: string;
  type: 'sales' | 'products' | 'customers' | 'orders' | 'marketing' | 'custom';
  dateRange: DateRange;
  filters?: Record<string, any>;
  createdAt: string;
}

export interface DateRange {
  from: string;
  to: string;
}

// Support Types
export interface Ticket {
  id: string;
  subject: string;
  description: string;
  status: 'open' | 'in_progress' | 'waiting' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: string;
  customer: Customer;
  assignee?: StaffMember;
  messages: TicketMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface TicketMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  isStaff: boolean;
  message: string;
  attachments?: string[];
  createdAt: string;
}

// Wallet Types
export interface Wallet {
  id: string;
  userId: string;
  balance: number;
  currency: string;
  transactions: WalletTransaction[];
}

export interface WalletTransaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'payment' | 'refund' | 'commission';
  amount: number;
  description: string;
  status: 'pending' | 'completed' | 'failed';
  reference?: string;
  createdAt: string;
}

// Affiliate Types
export interface Affiliate {
  id: string;
  userId: string;
  name: string;
  email: string;
  code: string;
  commissionRate: number;
  totalClicks: number;
  totalConversions: number;
  totalCommission: number;
  paidCommission: number;
  balance: number;
  status: 'active' | 'inactive' | 'suspended';
  createdAt: string;
}

// Blog Types
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  featuredImage?: string;
  author: {
    name: string;
    avatar?: string;
  };
  category?: string;
  tags: string[];
  status: 'draft' | 'published' | 'scheduled';
  publishedAt?: string;
  views: number;
  likes: number;
  createdAt: string;
  updatedAt: string;
}

// Job Types
export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'full_time' | 'part_time' | 'contract' | 'remote';
  description: string;
  requirements: string[];
  benefits: string[];
  salary?: string;
  isActive: boolean;
  createdAt: string;
}

// API Key Types
export interface ApiKey {
  id: string;
  name: string;
  key: string;
  permissions: string[];
  lastUsed?: string;
  createdAt: string;
  expiresAt?: string;
}

// Webhook Types
export interface Webhook {
  id: string;
  url: string;
  events: string[];
  isActive: boolean;
  secret?: string;
  createdAt: string;
  lastTriggeredAt?: string;
}
