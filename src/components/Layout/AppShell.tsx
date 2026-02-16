'use client';

import { Box } from '@mui/material';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { useAuthStore } from '@/store/authStore';
import { Navbar } from '@/components/Layout/Navbar';
import { Sidebar } from '@/components/Layout/Sidebar';

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { user } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Avoid synchronous setState in an effect body (eslint react-hooks/set-state-in-effect).
    const id = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(id);
  }, []);

  const isLoginPage = pathname === '/login';
  const showSidebar = mounted && !!user && !isLoginPage;

  return (
    <>
      {/* Render Navbar always */}
      <Navbar mounted={mounted} />
      <Box sx={{ display: 'flex', pt: '56px' }}>
        {showSidebar && <Sidebar />}
        <Box component="main" sx={{ flexGrow: 1, p: isLoginPage ? 0 : 3 }}>
          {children}
        </Box>
      </Box>
    </>
  );
}


