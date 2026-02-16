import React, { useMemo, useCallback } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Chip,
  IconButton,
  TablePagination,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { User } from '@/types';
import { useRouter } from 'next/navigation';

interface UserTableProps {
  users: User[];
  total: number;
  page: number;
  rowsPerPage: number;
  onPageChange: (newPage: number) => void;
  onRowsPerPageChange: (newLimit: number) => void;
}

export const UserTable = React.memo(({
  users,
  total,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
}: UserTableProps) => {
  const router = useRouter();

  const handleViewUser = useCallback((userId: number) => {
    router.push(`/dashboard/users/${userId}`);
  }, [router]);

  const handleChangePage = useCallback((event: unknown, newPage: number) => {
    onPageChange(newPage);
  }, [onPageChange]);

  const handleChangeRowsPerPage = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    onRowsPerPageChange(parseInt(event.target.value, 10));
  }, [onRowsPerPageChange]);

  // Memoize table rows to prevent unnecessary re-renders
  const tableRows = useMemo(() => (
    users.map((user) => (
      <TableRow key={user.id} hover>
        <TableCell>
          <Avatar src={user.image} alt={`${user.firstName} ${user.lastName}`}>
            {user.firstName?.[0]}
          </Avatar>
        </TableCell>
        <TableCell>{`${user.firstName} ${user.lastName}`}</TableCell>
        <TableCell>{user.email}</TableCell>
        <TableCell>
          <Chip 
            label={user.gender} 
            size="small" 
            color={user.gender === 'male' ? 'primary' : 'secondary'}
          />
        </TableCell>
        <TableCell>{user.phone}</TableCell>
        <TableCell>{user.company?.name}</TableCell>
        <TableCell>
          <IconButton 
            color="primary" 
            onClick={() => handleViewUser(user.id)}
            size="small"
          >
            <VisibilityIcon />
          </IconButton>
        </TableCell>
      </TableRow>
    ))
  ), [users, handleViewUser]);

  return (
    <Paper elevation={0} sx={{ borderRadius: 3, overflow: 'hidden' }}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>Avatar</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Gender</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Phone</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Company</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tableRows}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={total}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        sx={{ borderTop: '1px solid', borderColor: 'divider' }}
      />
    </Paper>
  );
});

UserTable.displayName = 'UserTable';    