'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Container,
  Typography,
  Avatar,
  Chip,
  Divider,
  Box,
  Button,
  CircularProgress,
  Alert,
  Card,
  CardContent,
  IconButton,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import BusinessIcon from '@mui/icons-material/Business';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import { ProtectedRoute } from '@/components/Auth/ProtectedRoute';
import { useUsersStore } from '@/store/usersStore';

export default function UserDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { selectedUser, isLoading, error, fetchUserById, clearSelectedUser } = useUsersStore();
  const userId = Number(params.id);

  useEffect(() => {
    fetchUserById(userId);
    return () => {
      clearSelectedUser();
    };
  }, [userId, fetchUserById, clearSelectedUser]);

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

  if (error || !selectedUser) {
    return (
      <ProtectedRoute>
        <Container maxWidth="lg">
          <Alert severity="error" sx={{ mt: 2 }}>
            {error || 'User not found'}
          </Alert>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => router.back()}
            sx={{ mt: 2 }}
          >
            Back to Users
          </Button>
        </Container>
      </ProtectedRoute>
    );
  }

  const user = selectedUser;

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
            User Profile
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Complete user information and details
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Basic Info Card */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: '100%', borderRadius: 3 }}>
              <CardContent sx={{ p: 4 }}>
                <Box display="flex" flexDirection="column" alignItems="center">
                  <Avatar
                    src={user.image}
                    sx={{
                      width: 140,
                      height: 140,
                      mb: 3,
                      border: '4px solid',
                      borderColor: 'primary.main',
                    }}
                  >
                    {user.firstName?.[0]}
                  </Avatar>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                    {user.firstName} {user.lastName}
                  </Typography>
                  <Chip
                    label={user.gender}
                    sx={{
                      backgroundColor: user.gender === 'male' ? 'primary.main' : 'secondary.main',
                      color: 'white',
                      fontWeight: 600,
                      mb: 3,
                    }}
                  />
                </Box>
                <Divider sx={{ my: 3 }} />
                <Box display="flex" alignItems="center" mb={2}>
                  <EmailIcon sx={{ mr: 2, color: 'text.secondary' }} />
                  <Typography variant="body1">{user.email}</Typography>
                </Box>
                <Box display="flex" alignItems="center">
                  <PhoneIcon sx={{ mr: 2, color: 'text.secondary' }} />
                  <Typography variant="body1">{user.phone}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Company Info Card */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: '100%', borderRadius: 3 }}>
              <CardContent sx={{ p: 4 }}>
                <Box display="flex" alignItems="center" mb={3}>
                  <BusinessIcon sx={{ mr: 1, color: 'primary.main', fontSize: 28 }} />
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Company Details
                  </Typography>
                </Box>
                <Divider sx={{ mb: 3 }} />
                {user.company && (
                  <>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                      {user.company.name}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" paragraph>
                      {user.company.title}
                    </Typography>
                    <Chip
                      label={user.company.department}
                      variant="outlined"
                      sx={{ fontWeight: 500 }}
                    />
                  </>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Address & Bank Card */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: '100%', borderRadius: 3 }}>
              <CardContent sx={{ p: 4 }}>
                <Box display="flex" alignItems="center" mb={3}>
                  <LocationOnIcon sx={{ mr: 1, color: 'primary.main', fontSize: 28 }} />
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Address
                  </Typography>
                </Box>
                <Divider sx={{ mb: 3 }} />
                {user.address && (
                  <Typography variant="body1" paragraph sx={{ lineHeight: 1.8 }}>
                    {user.address.address}<br />
                    {user.address.city}, {user.address.state}<br />
                    {user.address.postalCode}
                  </Typography>
                )}

                {user.bank && (
                  <>
                    <Box display="flex" alignItems="center" mt={4} mb={3}>
                      <CreditCardIcon sx={{ mr: 1, color: 'primary.main', fontSize: 28 }} />
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        Bank Information
                      </Typography>
                    </Box>
                    <Divider sx={{ mb: 3 }} />
                    <Box
                      sx={{
                        p: 2,
                        backgroundColor: 'grey.50',
                        borderRadius: 2,
                      }}
                    >
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                        Card Type
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {user.bank.cardType} ending in {user.bank.cardNumber?.slice(-4)}
                      </Typography>
                    </Box>
                  </>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </ProtectedRoute>
  );
}