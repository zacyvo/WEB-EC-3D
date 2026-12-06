'use client';
import { Suspense } from 'react';
import { Container, Box, Typography, Grid, Skeleton } from '@mui/material';
import { ProductGrid, ProductGridList } from '@/components/product/ProductGrid';
import { PriceNote } from '@/components/product/PriceNote';
import type { ProductPage } from '@/lib/product-list';
import { CategoryFilter } from '@/components/product/CategoryFilter';
import { SearchBar } from '@/components/product/SearchBar';

export default function ProductsClient({ initialProducts }: { initialProducts: ProductPage | null }) {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>Tất cả sản phẩm</Typography>
        <Typography variant="body1" color="text.secondary">Khám phá bộ sưu tập đèn in 3D của chúng tôi — hoặc gửi ý tưởng riêng để chúng tôi hiện thực hoá</Typography>
        <PriceNote variant="caption" sx={{ mt: 1 }} />
      </Box>
      <Suspense fallback={null}><SearchBar /></Suspense>
      <Suspense fallback={null}><CategoryFilter /></Suspense>
      <Suspense fallback={initialProducts?.data.length ? <ProductGridList products={initialProducts.data} /> : (
        <Grid container spacing={2.5}>
          {Array.from({ length: 8 }).map((_, i) => (
            <Grid key={i} size={{ xs: 6, md: 4, lg: 3 }}>
              <Skeleton variant="rounded" sx={{ aspectRatio: '1/1', width: '100%' }} />
              <Skeleton variant="text" sx={{ mt: 1 }} />
              <Skeleton variant="text" width="60%" />
            </Grid>
          ))}
        </Grid>
      )}>
        <ProductGrid initialData={initialProducts} />
      </Suspense>
    </Container>
  );
}
