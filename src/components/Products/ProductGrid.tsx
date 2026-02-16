import React, { useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';
import { ProductCard } from './ProductCard';
import { Product } from '@/types';

interface ProductGridProps {
  products: Product[];
}

export const ProductGrid = React.memo(({ products }: ProductGridProps) => {
  const productCards = useMemo(() => (
    products.map((product) => (
      <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <ProductCard product={product} />
      </Grid>
    ))
  ), [products]);

  if (products.length === 0) {
    return (
      <Box display="flex" justifyContent="center" my={4}>
        <Typography variant="body1" color="text.secondary">
          No products found
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={3}>
      {productCards}
    </Grid>
  );
});

ProductGrid.displayName = 'ProductGrid';