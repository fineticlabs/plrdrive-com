// Product types
export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  salePrice?: number;
  imageUrl?: string;
  category: Category;
  format: string[];
  tags: string[];
  isNew?: boolean;
  isBestseller?: boolean;
  isFeatured?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Category types
export interface Category {
  id: string;
  slug: string;
  name: string;
  description?: string;
  icon?: string;
  productCount: number;
  parentId?: string;
}

// User types
export interface User {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  role: "customer" | "admin";
  createdAt: Date;
}

// Cart types
export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

// Order types
export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: "pending" | "completed" | "refunded";
  paymentIntentId?: string;
  createdAt: Date;
}

export interface OrderItem {
  productId: string;
  product: Product;
  price: number;
}

// Blog types
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  author: Author;
  category: string;
  tags: string[];
  publishedAt: Date;
  updatedAt: Date;
}

export interface Author {
  id: string;
  name: string;
  avatar?: string;
  bio?: string;
}

// Testimonial types
export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatarUrl?: string;
  rating: number;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Form types
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Filter & Sort types
export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  tags?: string[];
  format?: string[];
  search?: string;
}

export type SortOption = "newest" | "oldest" | "price-asc" | "price-desc" | "popular";
