'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  CircularProgress,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { useAuthStore } from '@/store/authStore';

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading, error } = useAuthStore();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(formData.username, formData.password);
      router.push('/dashboard');
    } catch {
      // Error is handled by the store
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1e3a5f',
        position: 'relative',
      }}
    >
      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, sm: 5 },
            width: '100%',
            borderRadius: 2,
            background: '#ffffff',
            boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.15)',
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                backgroundColor: '#1e3a5f',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2.5,
              }}
            >
              <LockOutlinedIcon sx={{ fontSize: 28, color: 'white' }} />
            </Box>
            <Typography
              variant="h5"
              component="h1"
              sx={{
                fontWeight: 600,
                mb: 1,
                color: '#1a202c',
                letterSpacing: '-0.01em',
              }}
            >
              Welcome Back
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9375rem' }}>
              Sign in to access your admin dashboard
            </Typography>
          </Box>

          {error && (
            <Alert
              severity="error"
              sx={{
                mb: 3,
                borderRadius: 2,
                backgroundColor: '#fef2f2',
                color: '#991b1b',
                '& .MuiAlert-icon': {
                  color: '#dc2626',
                },
              }}
            >
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              sx={{ mb: 2.5 }}
              required
              disabled={isLoading}
              autoComplete="username"
              autoFocus
            />
            <TextField
              fullWidth
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              sx={{ mb: 3 }}
              required
              disabled={isLoading}
              autoComplete="current-password"
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={isLoading}
              sx={{
                py: 1.5,
                fontSize: '0.9375rem',
                fontWeight: 600,
                borderRadius: 1,
                backgroundColor: '#1e3a5f',
                textTransform: 'none',
                boxShadow: 'none',
                '&:hover': {
                  backgroundColor: '#152a47',
                  boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                },
                '&:disabled': {
                  backgroundColor: '#cbd5e1',
                },
              }}
            >
              {isLoading ? (
                <CircularProgress size={22} sx={{ color: 'white' }} />
              ) : (
                'Sign In'
              )}
            </Button>
            <Box
              sx={{
                mt: 3.5,
                p: 2,
                backgroundColor: '#f7fafc',
                borderRadius: 1,
                border: '1px solid #e2e8f0',
              }}
            >
              <Typography
                variant="caption"
                color="text.secondary"
                align="center"
                sx={{ display: 'block', fontSize: '0.8125rem' }}
              >
                Demo Credentials
              </Typography>
              <Typography
                variant="body2"
                align="center"
                sx={{
                  mt: 0.5,
                  fontWeight: 600,
                  color: '#1e3a5f',
                }}
              >
                emilys / emilyspass
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}