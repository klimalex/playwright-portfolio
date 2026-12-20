import { type APIRequestContext, type APIResponse } from '@playwright/test';

export interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  stock: number;
  [key: string]: unknown;
}

export interface ProductList {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export class ProductsClient {
  constructor(private readonly request: APIRequestContext) {}

  list(params: { limit?: number; skip?: number; select?: string } = {}): Promise<APIResponse> {
    return this.request.get('/products', { params });
  }

  get(id: number): Promise<APIResponse> {
    return this.request.get(`/products/${id}`);
  }

  search(q: string): Promise<APIResponse> {
    return this.request.get('/products/search', { params: { q } });
  }

  byCategory(category: string): Promise<APIResponse> {
    return this.request.get(`/products/category/${category}`);
  }

  add(data: Partial<Product>): Promise<APIResponse> {
    return this.request.post('/products/add', { data });
  }

  update(id: number, data: Partial<Product>): Promise<APIResponse> {
    return this.request.patch(`/products/${id}`, { data });
  }

  remove(id: number): Promise<APIResponse> {
    return this.request.delete(`/products/${id}`);
  }
}
