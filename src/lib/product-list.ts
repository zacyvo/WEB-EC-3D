import type { Product, ApiResponse } from '@/types';

/** Server-safe (no 'use client'): imported by server pages and by ProductGrid. */
export const PRODUCT_PAGE_SIZE = 12;
export const PRODUCT_PREVIEW_SIZE = 8;

export interface ProductPage {
  data: Product[];
  total: number;
  totalPages: number;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

/**
 * First page of products with no filter, fetched on the server (ISR 5 min) so the home page and
 * /products ship product names and prices in the HTML instead of a skeleton — crawlers and
 * reviewers without JavaScript must see the listed prices. null = backend unreachable, the
 * client fetches as before.
 */
export async function fetchDefaultProductPage(limit: number): Promise<ProductPage | null> {
  try {
    const res = await fetch(`${API_URL}/products?page=1&limit=${limit}`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as ApiResponse<ProductPage>;
    return Array.isArray(json.data?.data) ? json.data : null;
  } catch {
    return null;
  }
}
