'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Container,
  Typography,
  Box,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Alert,
  Pagination,
  SelectChangeEvent,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { ProtectedRoute } from '@/components/Auth/ProtectedRoute';
import { ProductGrid } from '@/components/Products/ProductGrid';
import { useProductsStore } from '@/store/productsStore';
import debounce from 'lodash/debounce';

export default function ProductsPage() {
  const {
    products,
    total,
    categories,
    isLoading,
    error,
    fetchProducts,
    fetchCategories,
  } = useProductsStore();
  const [page, setPage] = useState(0);
  const [limit] = useState(12);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const totalPages = Math.ceil(total / limit);

  const formatCategoryLabel = useCallback((category: string) => {
    if (!category) return '';
    return category.charAt(0).toUpperCase() + category.slice(1);
  }, []);

  // Debounced search
  const debouncedSearch = useMemo(
    () =>
      debounce((value: string, category: string) => {
        setPage(0);
        fetchProducts({
          limit,
          skip: 0,
          search: value,
          category,
        });
      }, 500),
    [fetchProducts, limit]
  );

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchProducts({
      limit,
      skip: page * limit,
      search: searchTerm,
      category: selectedCategory,
    });
  }, [fetchProducts, page, limit, searchTerm, selectedCategory]);

  const handleSearchChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;
      setSearchTerm(value);
      debouncedSearch(value, selectedCategory);
    },
    [debouncedSearch, selectedCategory]
  );

  const handleCategoryChange = useCallback(
    (event: SelectChangeEvent) => {
      const category = event.target.value;
      setSelectedCategory(category);
      setPage(0);
      fetchProducts({
        limit,
        skip: 0,
        search: searchTerm,
        category,
      });
    },
    [fetchProducts, limit, searchTerm]
  );

  const handlePageChange = useCallback((event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value - 1);
  }, []);

  return (
    <ProtectedRoute>
      <Container maxWidth="xl">
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
            Products Management
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Browse and manage your product catalog
          </Typography>

          <Box display="flex" gap={2} flexWrap="wrap">
            <TextField
              variant="outlined"
              placeholder="Search products..."
              value={searchTerm}
              onChange={handleSearchChange}
              sx={{ flex: 1, minWidth: 250 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />

            <FormControl sx={{ minWidth: 200 }}>
              <InputLabel>Category</InputLabel>
              <Select
                value={selectedCategory}
                label="Category"
                onChange={handleCategoryChange}
              >
                <MenuItem value="">All Categories</MenuItem>
                {categories.map((category) => (
                  <MenuItem key={category} value={category}>
                    {formatCategoryLabel(category)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        {isLoading && products.length === 0 ? (
          <Box display="flex" justifyContent="center" my={8}>
            <CircularProgress size={48} />
          </Box>
        ) : (
          <>
            <ProductGrid products={products} />
            {totalPages > 1 && (
              <Box display="flex" justifyContent="center" sx={{ mt: 5 }}>
                <Pagination
                  count={totalPages}
                  page={page + 1}
                  onChange={handlePageChange}
                  color="primary"
                  size="large"
                />
              </Box>
            )}
          </>
        )}
      </Container>
    </ProtectedRoute>
  );
}