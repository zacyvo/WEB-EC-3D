'use client';
import Link from 'next/link';
import { Box, Container, Grid, Typography, Divider, Stack } from '@mui/material';
import { STORE, MOIT_BADGE_IMAGE } from '@/lib/store-config';

const PRODUCTS = ['Đèn Bàn', 'Đèn Trần', 'Đèn Tường', 'Đèn Ngủ', 'Đèn Trang Trí'];
const SUPPORT = [
  { label: 'Hướng dẫn sử dụng', href: '/guide' },
  { label: 'Hướng dẫn mua hàng', href: '/order-guide' },
  { label: 'Tra cứu đơn hàng', href: '/order-lookup' },
  { label: 'Hợp tác sản xuất', href: '/partnership' },
  { label: 'Câu hỏi thường gặp', href: '/faq' },
  { label: 'Liên hệ', href: '/contact' },
];
const POLICIES = [
  { label: 'Điều khoản dịch vụ', href: '/terms-of-service' },
  { label: 'Chính sách vận chuyển', href: '/shipping-policy' },
  { label: 'Hình thức thanh toán', href: '/payment-methods' },
  { label: 'Chính sách bảo hành đổi trả', href: '/return-policy' },
  { label: 'Chính sách bảo mật', href: '/privacy-policy' },
  { label: 'Chính sách giải quyết khiếu nại', href: '/complaint-policy' },
];

const linkSx = { '&:hover': { color: 'primary.main' }, transition: 'color 0.15s' } as const;

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'grey.50',
        borderTop: '1px solid',
        borderColor: 'divider',
        // Trên mobile, <main> đã có pb-20 cho BottomNav nên không cần thêm khoảng cách.
        mt: { xs: 0, md: 10 },
        // Chừa chỗ cho thanh điều hướng cố định ở đáy màn hình trên mobile.
        pb: { xs: 9, md: 0 },
      }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 3 }}>
            <Link href="/" style={{ textDecoration: 'none' }}>
              <Typography variant="h6" color="text.primary" gutterBottom sx={{ fontWeight: 700 }}>{STORE.name}</Typography>
            </Link>
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7, maxWidth: 260 }}>
              Bạn có ý tưởng, Luxe Glow thực hiện nó — từ đèn trang trí handcraft đến quà tặng và vật dụng in 3D theo yêu cầu.
            </Typography>
          </Grid>
          <Grid size={{ xs: 6, md: 2 }} sx={{ display: { xs: 'none', md: 'block' } }}>
            <Typography variant="body2" color="text.primary" gutterBottom sx={{ fontWeight: 600 }}>Sản phẩm</Typography>
            <Stack spacing={1}>
              {PRODUCTS.map((p) => (
                <Link key={p} href="/products" style={{ textDecoration: 'none' }}>
                  <Typography variant="body2" color="text.secondary" sx={linkSx}>{p}</Typography>
                </Link>
              ))}
            </Stack>
          </Grid>
          <Grid size={{ xs: 6, md: 2 }}>
            <Typography variant="body2" color="text.primary" gutterBottom sx={{ fontWeight: 600 }}>Hỗ trợ</Typography>
            <Stack spacing={1}>
              {SUPPORT.map(({ label, href }) => (
                <Link key={label} href={href} style={{ textDecoration: 'none' }}>
                  <Typography variant="body2" color="text.secondary" sx={linkSx}>{label}</Typography>
                </Link>
              ))}
            </Stack>
          </Grid>
          <Grid size={{ xs: 6, md: 2 }}>
            <Typography variant="body2" color="text.primary" gutterBottom sx={{ fontWeight: 600 }}>Chính sách</Typography>
            <Stack spacing={1}>
              {POLICIES.map(({ label, href }) => (
                <Link key={label} href={href} style={{ textDecoration: 'none' }}>
                  <Typography variant="body2" color="text.secondary" sx={linkSx}>{label}</Typography>
                </Link>
              ))}
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <Typography variant="body2" color="text.primary" gutterBottom sx={{ fontWeight: 600 }}>Liên hệ</Typography>
            <Stack spacing={1}>
              <Typography variant="body2" color="text.secondary">
                📞 Hotline / Zalo:{' '}
                <Link href={`tel:${STORE.phone}`} style={{ color: 'inherit' }}>{STORE.phone}</Link>
              </Typography>
              <Typography variant="body2" color="text.secondary">
                ✉️ Email:{' '}
                <Link href={`mailto:${STORE.email}`} style={{ color: 'inherit' }}>{STORE.email}</Link>
              </Typography>
              <Typography variant="body2" color="text.secondary">📍 {STORE.address}</Typography>
              <Typography variant="body2" color="text.secondary">🕘 {STORE.supportHours}</Typography>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        {/* Thông tin chủ sở hữu website — công khai theo quy định về thương mại điện tử. */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap' }}>
          <Box sx={{ flex: '1 1 480px', minWidth: 0 }}>
            <Typography variant="body2" color="text.primary" sx={{ fontWeight: 700, mb: 0.75 }}>
              {(STORE.legalName || STORE.name).toUpperCase()}
            </Typography>
            <Stack spacing={0.5}>
              <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                Giấy chứng nhận đăng ký hộ kinh doanh số {STORE.businessRegNo} — ngày cấp, nơi cấp: {STORE.businessRegIssued}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                Mã số thuế: {STORE.taxId} · Chủ hộ kinh doanh: {STORE.representative}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                Địa chỉ trụ sở: {STORE.address}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                Điện thoại: {STORE.phone} · Email: {STORE.email}
              </Typography>
            </Stack>
          </Box>
          {STORE.moitNotifyUrl && (
            <Box component="a" href={STORE.moitNotifyUrl} target="_blank" rel="noopener noreferrer" sx={{ display: 'inline-block', flexShrink: 0 }}>
              <Box component="img" src={MOIT_BADGE_IMAGE} alt="Đã thông báo Bộ Công Thương" sx={{ height: 52, width: 'auto', display: 'block' }} />
            </Box>
          )}
        </Box>

        <Divider sx={{ my: 3 }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
          <Typography variant="caption" color="text.disabled">© {new Date().getFullYear()} {STORE.name}. All rights reserved.</Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Link href="/privacy-policy" style={{ textDecoration: 'none' }}>
              <Typography variant="caption" color="text.disabled" sx={{ '&:hover': { color: 'text.secondary' }, transition: 'color 0.15s' }}>Chính sách bảo mật</Typography>
            </Link>
            <Link href="/terms-of-service" style={{ textDecoration: 'none' }}>
              <Typography variant="caption" color="text.disabled" sx={{ '&:hover': { color: 'text.secondary' }, transition: 'color 0.15s' }}>Điều khoản dịch vụ</Typography>
            </Link>
            <Link href="/complaint-policy" style={{ textDecoration: 'none' }}>
              <Typography variant="caption" color="text.disabled" sx={{ '&:hover': { color: 'text.secondary' }, transition: 'color 0.15s' }}>Giải quyết khiếu nại</Typography>
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
