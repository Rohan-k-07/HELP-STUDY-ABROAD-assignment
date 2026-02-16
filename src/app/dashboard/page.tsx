'use client';

import { Container, Typography, Paper, Box, Grid } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import { ProtectedRoute } from '@/components/Auth/ProtectedRoute';
import { useUsersStore } from '@/store/usersStore';
import { useProductsStore } from '@/store/productsStore';

export default function DashboardPage() {
  const { total: usersTotal } = useUsersStore();
  const { total: productsTotal } = useProductsStore();

  return (
    <ProtectedRoute>
      <Container maxWidth="lg">
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
            Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Overview of your admin panel
          </Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Paper
              sx={{
                p: 3.5,
                height: '100%',
                backgroundColor: '#1e3a5f',
                color: 'white',
                border: '1px solid #2c4a6b',
                '&:hover': {
                  backgroundColor: '#152a47',
                  boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
                },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 1.5,
                    background: 'rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 2,
                  }}
                >
                  <PeopleIcon sx={{ fontSize: 26 }} />
                </Box>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 600 }}>
                    {usersTotal || 0}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.85, fontSize: '0.875rem' }}>
                    Total Users
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Paper
              sx={{
                p: 3.5,
                height: '100%',
                backgroundColor: '#5b7fa4',
                color: 'white',
                border: '1px solid #6a8bb5',
                '&:hover': {
                  backgroundColor: '#4a6a8a',
                  boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
                },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 2,
                    background: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 2,
                  }}
                >
                  <ShoppingBagIcon sx={{ fontSize: 32 }} />
                </Box>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 700 }}>
                    {productsTotal || 0}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Total Products
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Paper sx={{ p: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Quick Actions
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Use the sidebar navigation to manage users and products. You can search, filter,
                and view detailed information for each item.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </ProtectedRoute>
  );
}