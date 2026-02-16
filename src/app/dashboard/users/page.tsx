'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Container,
  Typography,
  Box,
  TextField,
  InputAdornment,
  CircularProgress,
  Alert,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { ProtectedRoute } from '@/components/Auth/ProtectedRoute';
import { UserTable } from '@/components/Users/UserTable';
import { useUsersStore } from '@/store/usersStore';
import debounce from 'lodash/debounce';

export default function UsersPage() {
  const { users, total, isLoading, error, fetchUsers } = useUsersStore();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');

  // Debounced search to prevent too many API calls
  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        setPage(0);
        fetchUsers({
          limit: rowsPerPage,
          skip: 0,
          search: value,
        });
      }, 500),
    [fetchUsers, rowsPerPage]
  );

  useEffect(() => {
    fetchUsers({
      limit: rowsPerPage,
      skip: page * rowsPerPage,
      search: searchTerm,
    });
  }, [fetchUsers, page, rowsPerPage, searchTerm]);

  const handleSearchChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;
      setSearchTerm(value);
      debouncedSearch(value);
    },
    [debouncedSearch]
  );

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  const handleRowsPerPageChange = useCallback((newLimit: number) => {
    setRowsPerPage(newLimit);
    setPage(0);
  }, []);

  return (
    <ProtectedRoute>
      <Container maxWidth="xl">
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
            Users Management
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Manage and search through all registered users
          </Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search users by name, email, or company..."
            value={searchTerm}
            onChange={handleSearchChange}
            sx={{ maxWidth: 500 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        {isLoading && users.length === 0 ? (
          <Box display="flex" justifyContent="center" my={8}>
            <CircularProgress size={48} />
          </Box>
        ) : (
          <UserTable
            users={users}
            total={total}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
          />
        )}
      </Container>
    </ProtectedRoute>
  );
}