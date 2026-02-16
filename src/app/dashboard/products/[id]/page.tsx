'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Container,
  Typography,
  Paper,
  Box,
  Button,
  CircularProgress,
  Alert,
  Chip,
  Rating,
  Divider,
  IconButton,
  ImageList,
  ImageListItem,
  CardMedia,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { ProtectedRoute } from '@/components/Auth/ProtectedRoute';
import { useProductsStore } from '@/store/productsStore';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { selectedProduct, isLoading, error, fetchProductById, clearSelectedProduct } = useProductsStore();
  const [selectedImage, setSelectedImage] = useState<string>('');
  const productId = Number(params.id);

  useEffect(() => {
    fetchProductById(productId);
    return () => {
      clearSelectedProduct();
    };
  }, [productId, fetchProductById, clearSelectedProduct]);

  if (isLoading) {
    return (
      <ProtectedRoute>
        <Container maxWidth="lg">
          <Box display="flex" justifyContent="center" my={4}>
            <CircularProgress />
          </Box>
        </Container>
      </ProtectedRoute>
    );
  }

  if (error || !selectedProduct) {
    return (
      <ProtectedRoute>
        <Container maxWidth="lg">
          <Alert severity="error" sx={{ mt: 2 }}>
            {error || 'Product not found'}
          </Alert>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => router.back()}
            sx={{ mt: 2 }}
          >
            Back to Products
          </Button>
        </Container>
      </ProtectedRoute>
    );
  }

  const product = selectedProduct;
  const displayImage =
    selectedImage && product.images?.includes(selectedImage)
      ? selectedImage
      : product.thumbnail;

  return (
    <ProtectedRoute>
      <Container maxWidth="lg">
        <Box sx={{ mb: 4 }}>
          <IconButton
            onClick={() => router.back()}
            sx={{
              mb: 2,
              '&:hover': {
                backgroundColor: 'action.hover',
              },
            }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
            {product.title}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Product Details
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {/* Product Images */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper sx={{ p: 3, borderRadius: 3 }}>
              <CardMedia
                component="img"
                image={displayImage}
                alt={product.title}
                sx={{
                  width: '100%',
                  height: 500,
                  objectFit: 'contain',
                  mb: 3,
                  borderRadius: 2,
                  backgroundColor: 'grey.50',
                }}
              />
              {product.images && product.images.length > 1 && (
                <ImageList
                  sx={{
                    gridAutoFlow: 'column',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(90px,1fr)) !important',
                    gap: 1,
                  }}
                >
                  {product.images.map((image, index) => (
                    <ImageListItem key={index}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={image}
                        alt={`${product.title} ${index + 1}`}
                        style={{
                          width: '100%',
                          height: 90,
                          objectFit: 'cover',
                          cursor: 'pointer',
                          borderRadius: 8,
                          border: displayImage === image ? '3px solid #6366f1' : '2px solid #e2e8f0',
                          transition: 'all 0.2s',
                        }}
                        onClick={() => setSelectedImage(image)}
                      />
                    </ImageListItem>
                  ))}
                </ImageList>
              )}
            </Paper>
          </Grid>

          {/* Product Details */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper sx={{ p: 4, borderRadius: 3 }}>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h3" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  ${product.price}
                </Typography>
                {product.discountPercentage > 0 && (
                  <Chip
                    label={`${product.discountPercentage}% OFF`}
                    sx={{
                      backgroundColor: 'success.main',
                      color: 'white',
                      fontWeight: 600,
                    }}
                  />
                )}
              </Box>

              <Box display="flex" alignItems="center" mb={3}>
                <Rating value={product.rating} precision={0.5} readOnly size="large" />
                <Typography variant="h6" color="text.secondary" sx={{ ml: 2 }}>
                  {product.rating} / 5
                </Typography>
              </Box>

              <Box mb={3}>
                <Chip
                  label={product.category}
                  sx={{
                    backgroundColor: 'primary.light',
                    color: 'white',
                    fontWeight: 600,
                    mr: 1,
                    mb: 1,
                  }}
                />
                <Chip
                  label={product.brand}
                  variant="outlined"
                  sx={{ fontWeight: 500 }}
                />
              </Box>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Description
              </Typography>
              <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: 'text.secondary' }}>
                {product.description}
              </Typography>

              <Box
                mb={4}
                sx={{
                  p: 2,
                  backgroundColor: 'grey.50',
                  borderRadius: 2,
                }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5 }}>
                  Stock Available
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {product.stock} units
                </Typography>
              </Box>

              <Button
                variant="contained"
                size="large"
                startIcon={<ShoppingCartIcon />}
                fullWidth
                sx={{
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 600,
                }}
              >
                Add to Cart
              </Button>
            </Paper>
          </Grid>

          {/* Additional Specifications */}
          {Boolean(
            product.dimensions ||
              product.weight ||
              product.warrantyInformation ||
              product.shippingInformation,
          ) && (
            <Grid size={{ xs: 12 }}>
              <Paper sx={{ p: 4, borderRadius: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                  Specifications
                </Typography>
                <Divider sx={{ mb: 3 }} />
                <Grid container spacing={3}>
                  {product.dimensions && (
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                      <Box
                        sx={{
                          p: 2,
                          backgroundColor: 'grey.50',
                          borderRadius: 2,
                        }}
                      >
                        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                          Dimensions
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                          {product.dimensions.width} × {product.dimensions.height} × {product.dimensions.depth} cm
                        </Typography>
                      </Box>
                    </Grid>
                  )}
                  {product.weight && (
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                      <Box
                        sx={{
                          p: 2,
                          backgroundColor: 'grey.50',
                          borderRadius: 2,
                        }}
                      >
                        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                          Weight
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                          {product.weight} g
                        </Typography>
                      </Box>
                    </Grid>
                  )}
                  {product.warrantyInformation && (
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                      <Box
                        sx={{
                          p: 2,
                          backgroundColor: 'grey.50',
                          borderRadius: 2,
                        }}
                      >
                        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                          Warranty
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                          {product.warrantyInformation}
                        </Typography>
                      </Box>
                    </Grid>
                  )}
                  {product.shippingInformation && (
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                      <Box
                        sx={{
                          p: 2,
                          backgroundColor: 'grey.50',
                          borderRadius: 2,
                        }}
                      >
                        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                          Shipping
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                          {product.shippingInformation}
                        </Typography>
                      </Box>
                    </Grid>
                  )}
                </Grid>
              </Paper>
            </Grid>
          )}
        </Grid>
      </Container>
    </ProtectedRoute>
  );
}