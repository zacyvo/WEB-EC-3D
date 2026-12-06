'use client';
import { Suspense } from 'react';
import { Container, Box, Typography, Grid, Skeleton } from '@mui/material';
import { HomeHero, HomePromoBanners, useHomeBanners } from '@/components/layout/HomeBanners';
import type { HomeBanner } from '@/lib/banners';
import { ProductGrid, ProductGridList } from '@/components/product/ProductGrid';
import { PriceNote } from '@/components/product/PriceNote';
import type { ProductPage } from '@/lib/product-list';
import { CategoryFilter } from '@/components/product/CategoryFilter';
import { FeaturesSection } from '@/components/layout/FeaturesSection';
import { GuideBanner } from '@/components/layout/GuideBanner';
import { PartnershipBanner } from '@/components/layout/PartnershipBanner';
import { IdeaToRealitySection } from '@/components/layout/IdeaToRealitySection';
import { SocialConnectSection } from '@/components/layout/SocialConnectSection';

export function HomePageClient({
  initialBanners,
  initialProducts,
}: {
  initialBanners: HomeBanner[] | null;
  initialProducts: ProductPage | null;
}) {
  const banners = useHomeBanners(initialBanners);
  return (
    <>
      <HomeHero banners={banners} />

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>Sản phẩm nổi bật</Typography>
          <Typography variant="body1" color="text.secondary">Khám phá bộ sưu tập đèn in 3D handcraft của chúng tôi</Typography>
          <PriceNote variant="caption" sx={{ mt: 1 }} />
        </Box>
        <Suspense fallback={<CategoryFilterSkeleton />}>
          <CategoryFilter />
        </Suspense>
        <Suspense
          fallback={
            initialProducts?.data.length
              ? <ProductGridList products={initialProducts.data} variant="preview" />
              : <ProductGridSkeleton />
          }
        >
          <ProductGrid variant="preview" initialData={initialProducts} />
        </Suspense>
      </Container>

      <HomePromoBanners banners={banners} />

      <IdeaToRealitySection />

      <GuideBanner />

      <FeaturesSection />

      <PartnershipBanner />

      <SocialConnectSection />
    </>
  );
}

function CategoryFilterSkeleton() {
  return (
    <Box sx={{ display: 'flex', gap: 1, mb: 4 }}>
      {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} variant="rounded" width={80} height={32} sx={{ borderRadius: 980, flexShrink: 0 }} />)}
    </Box>
  );
}

function ProductGridSkeleton() {
  return (
    <Grid container spacing={2.5}>
      {Array.from({ length: 8 }).map((_, i) => (
        <Grid key={i} size={{ xs: 6, md: 4, lg: 3 }}>
          <Skeleton variant="rounded" sx={{ aspectRatio: '1/1', width: '100%' }} />
          <Skeleton variant="text" sx={{ mt: 1 }} />
          <Skeleton variant="text" width="60%" />
        </Grid>
      ))}
    </Grid>
  );
}
