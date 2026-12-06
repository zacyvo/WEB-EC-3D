import type { Metadata } from 'next';
import ProductsClient from './ProductsClient';
import { fetchDefaultProductPage, PRODUCT_PAGE_SIZE } from '@/lib/product-list';

export const metadata: Metadata = {
  title: 'Sản phẩm',
  description: 'Khám phá bộ sưu tập đèn in 3D độc đáo của Luxe Glow — hoặc gửi ý tưởng riêng để chúng tôi in 3D theo yêu cầu của bạn.',
};

/** Trang đầu (không lọc) lấy phía server để HTML có sẵn tên + giá sản phẩm. */
export default async function ProductsPage() {
  const initialProducts = await fetchDefaultProductPage(PRODUCT_PAGE_SIZE);
  return <ProductsClient initialProducts={initialProducts} />;
}
