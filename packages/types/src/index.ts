// Global TypeScript types for GEN Z platform

export type Currency = string; // ISO 4217 code (e.g., 'USD', 'EUR')
export type Country = string; // ISO 3166-1 alpha-2 code (e.g., 'US', 'GB')
export type Language = string; // ISO 639-1 code (e.g., 'en', 'fr')

export interface GeoLocation {
  country: Country;
  currency: Currency;
  language: Language;
  region?: string;
  city?: string;
  timezone?: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  handle: string;
  images: ProductImage[];
  variants: ProductVariant[];
  price: Price;
  currency: Currency;
  tags: string[];
  collections: string[];
  inStock: boolean;
  inventory?: Inventory;
  options?: ProductOption[];
  seo?: SEO;
  createdAt: string;
  updatedAt: string;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProductVariant {
  id: string;
  title: string;
  price: Price;
  compareAtPrice?: Price;
  sku: string;
  barcode?: string;
  available: boolean;
  inventory?: Inventory;
  options: Record<string, string>; // e.g., { "Size": "M", "Color": "Black" }
  weight?: number;
  weightUnit?: 'kg' | 'lb' | 'g' | 'oz';
}

export interface ProductOption {
  name: string;
  values: string[];
}

export interface Price {
  amount: number;
  currency: Currency;
  formatted: string;
}

export interface Inventory {
  available: number;
  allocated: number;
  reserved: number;
  warehouse?: string;
}

export interface Cart {
  id: string;
  items: CartItem[];
  subtotal: Price;
  tax: Price;
  shipping: Price;
  total: Price;
  currency: Currency;
  discount?: Discount;
  expiresAt?: string;
}

export interface CartItem {
  id: string;
  productId: string;
  variantId: string;
  quantity: number;
  price: Price;
  product: Product;
  variant: ProductVariant;
}

export interface Discount {
  code: string;
  type: 'percentage' | 'fixed_amount';
  value: number;
  amount: Price;
}

export interface Collection {
  id: string;
  title: string;
  handle: string;
  description?: string;
  image?: string;
  products: Product[];
  seo?: SEO;
}

export interface Customer {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  addresses: Address[];
  defaultAddress?: Address;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  id: string;
  firstName: string;
  lastName: string;
  company?: string;
  address1: string;
  address2?: string;
  city: string;
  province?: string;
  zip: string;
  country: Country;
  phone?: string;
  isDefault?: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId?: string;
  customer?: Customer;
  items: OrderItem[];
  subtotal: Price;
  tax: Price;
  shipping: Price;
  total: Price;
  currency: Currency;
  discount?: Discount;
  shippingAddress: Address;
  billingAddress: Address;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  fulfillmentStatus: 'unfulfilled' | 'fulfilled' | 'partially_fulfilled' | 'cancelled';
  paymentMethod: string;
  trackingNumber?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  variantId: string;
  title: string;
  variantTitle: string;
  quantity: number;
  price: Price;
}

export interface ShippingRate {
  id: string;
  name: string;
  price: Price;
  estimatedDays: number;
  carrier?: string;
  service?: string;
}

export interface PaymentMethod {
  id: string;
  type: 'stripe' | 'paypal' | 'adyen' | 'klarna' | 'apple_pay' | 'google_pay' | 'shop_pay';
  label: string;
  enabled: boolean;
  countries?: Country[];
}

export interface SEO {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: Record<string, unknown>;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

// Feature flags
export interface FeatureFlag {
  key: string;
  enabled: boolean;
  value?: unknown;
}

// A/B Testing
export interface Experiment {
  id: string;
  name: string;
  variants: string[];
  active: boolean;
}

export interface ExperimentAssignment {
  experimentId: string;
  variant: string;
}

