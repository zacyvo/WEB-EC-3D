'use client';

import Link from 'next/link';
import { Typography, type SxProps, type Theme } from '@mui/material';
import { formatCurrency } from '@/lib/utils';
import { SHIPPING_FEE_HCM, SHIPPING_FEE_OTHER } from '@/lib/shipping-fee';

/**
 * Công khai giá đã gồm thuế hay chưa và phí vận chuyển có tính thêm không — bắt buộc trên
 * website thương mại điện tử. Giá niêm yết đã bao gồm thuế: yêu cầu HĐĐT không cộng thêm VAT
 * (backend/src/orders/einvoice-request.util.ts). Phí ship lấy từ lib/shipping-fee.
 */
export function PriceNote({ variant = 'body2', sx }: { variant?: 'body2' | 'caption'; sx?: SxProps<Theme> }) {
  return (
    <Typography
      variant={variant}
      color="text.secondary"
      sx={[{ display: 'block', lineHeight: 1.6 }, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      Giá đã bao gồm thuế, chưa gồm phí vận chuyển ({formatCurrency(SHIPPING_FEE_HCM)} TP. HCM /{' '}
      {formatCurrency(SHIPPING_FEE_OTHER)} tỉnh, thành khác — tính ở bước thanh toán).{' '}
      <Link href="/shipping-policy" style={{ color: 'inherit', textDecoration: 'underline' }}>
        Chính sách vận chuyển
      </Link>
    </Typography>
  );
}
