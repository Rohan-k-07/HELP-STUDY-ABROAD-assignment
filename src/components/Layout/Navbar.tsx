'use client';

import { AppBar, Toolbar, Typography, Button, Box, Avatar, Menu, MenuItem } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { useState } from 'react';

export const Navbar = ({ mounted = true }: { mounted?: boolean }) => {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
    handleClose();
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        backgroundColor: '#1e3a5f',
        boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.12)',
        height: 56,
      }}
    >
      <Toolbar sx={{ px: { xs: 2, sm: 3 }, py: 0, minHeight: '56px !important' }}>
        <Typography
          variant="h6"
          component="div"
          sx={{
            flexGrow: 1,
            fontWeight: 600,
            color: '#ffffff',
            fontSize: '1rem',
            letterSpacing: '0.01em',
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <Box
            sx={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              backgroundColor: '#ffffff',
            }}
          />
          Help Study Abroad
        </Typography>
        {mounted && user && (
          <Box>
            <Button
              onClick={handleMenu}
              sx={{
                color: '#ffffff',
                textTransform: 'none',
                borderRadius: 1,
                px: 1.5,
                py: 0.5,
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                },
              }}
              startIcon={
                <Avatar
                  src={user.image}
                  sx={{
                    width: 32,
                    height: 32,
                    border: '1px solid',
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                  }}
                >
                  {user.firstName?.[0]}
                </Avatar>
              }
            >
              <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                <Typography variant="body2" sx={{ fontWeight: 500, color: '#ffffff', fontSize: '0.875rem' }}>
                  {user.firstName} {user.lastName}
                </Typography>
              </Box>
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
              PaperProps={{
                sx: {
                  mt: 1,
                  borderRadius: 2,
                  minWidth: 180,
                  boxShadow: '0px 4px 6px -1px rgba(0, 0, 0, 0.1), 0px 2px 4px -1px rgba(0, 0, 0, 0.06)',
                },
              }}
            >
              <MenuItem onClick={handleLogout} sx={{ borderRadius: 1 }}>
                Logout
              </MenuItem>
            </Menu>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};