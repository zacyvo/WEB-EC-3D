import { HomePageClient } from './HomePageClient';
import { fetchHomeBanners } from '@/lib/banners';
import { fetchDefaultProductPage, PRODUCT_PREVIEW_SIZE } from '@/lib/product-list';

/**
 * Trang chủ: lấy banner đang chạy (ISR 60s) và trang sản phẩm đầu tiên (ISR 5 phút) phía server —
 * slider hiện ngay, và HTML có sẵn tên + giá sản phẩm (yêu cầu công khai giá khi đăng ký Bộ Công Thương).
 */
export default async function HomePage() {
  const [initialBanners, initialProducts] = await Promise.all([
    fetchHomeBanners(),
    fetchDefaultProductPage(PRODUCT_PREVIEW_SIZE),
  ]);
  return <HomePageClient initialBanners={initialBanners} initialProducts={initialProducts} />;
}
