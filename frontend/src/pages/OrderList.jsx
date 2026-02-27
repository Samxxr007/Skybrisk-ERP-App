import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    Container,
    Typography,
    Box,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    IconButton,
    Button,
    TextField,
    InputAdornment,
    TablePagination,
    Chip,
    CircularProgress,
    Tabs,
    Tab,
    Menu,
    MenuItem,
    Dialog,
    DialogContent,
    DialogTitle,
} from '@mui/material';
import {
    Add as AddIcon,
    Search as SearchIcon,
    Visibility as ViewIcon,
    Delete as DeleteIcon,
    FilterList as FilterIcon,
    MoreVert as MoreIcon,
} from '@mui/icons-material';
import { getOrders, updateOrderStatus, deleteOrder, reset } from '../store/orderSlice';
import { toast } from 'react-toastify';
import OrderForm from './OrderForm';
import {
    Edit as EditIcon,
} from '@mui/icons-material';

const OrderList = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { orders, isLoading, isError, message } = useSelector((state) => state.order);
    const { user } = useSelector((state) => state.auth);

    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [searchTerm, setSearchTerm] = useState('');
    const [tabIndex, setTabIndex] = useState(0); // 0: All, 1: Sales, 2: Purchase
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [orderType, setOrderType] = useState('Sales');
    const { pathname } = useLocation();

    useEffect(() => {
        if (pathname === '/sales') setTabIndex(1);
        else if (pathname === '/purchase') setTabIndex(2);
        else setTabIndex(0);
    }, [pathname]);

    useEffect(() => {
        if (isError) {
            toast.error(message);
        }
        dispatch(getOrders());

        return () => {
            dispatch(reset());
        };
    }, [isError, message, dispatch]);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const handleTabChange = (event, newValue) => {
        setTabIndex(newValue);
        setPage(0);
    };

    const handleOpenDialog = (type, order = null) => {
        dispatch(reset());
        setOrderType(type);
        setSelectedOrder(order);
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setSelectedOrder(null);
    };

    const filteredOrders = orders.filter((order) => {
        const partnerName = order.partner?.name || '';
        const matchesSearch =
            (order.orderNumber || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            partnerName.toLowerCase().includes(searchTerm.toLowerCase());

        if (tabIndex === 1) return matchesSearch && order.type === 'Sales';
        if (tabIndex === 2) return matchesSearch && order.type === 'Purchase';
        return matchesSearch;
    });

    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed': return 'success';
            case 'Processing': return 'info';
            case 'Pending': return 'warning';
            case 'Cancelled': return 'error';
            default: return 'default';
        }
    };

    const canCreateSales = ['Admin', 'Sales'].includes(user?.user?.role);
    const canCreatePurchase = ['Admin', 'Purchase'].includes(user?.user?.role);

    if (isLoading && orders.length === 0) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Container maxWidth="lg">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h4" component="h1">
                    Orders Management
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    {canCreateSales && (
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<AddIcon />}
                            onClick={() => handleOpenDialog('Sales')}
                        >
                            New Sales Order
                        </Button>
                    )}
                    {canCreatePurchase && (
                        <Button
                            variant="contained"
                            color="secondary"
                            startIcon={<AddIcon />}
                            onClick={() => handleOpenDialog('Purchase')}
                        >
                            New Purchase Order
                        </Button>
                    )}
                </Box>
            </Box>

            <Paper sx={{ width: '100%', mb: 2 }}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <Tabs value={tabIndex} onChange={handleTabChange}>
                        <Tab label="All Orders" />
                        <Tab label="Sales Orders" />
                        <Tab label="Purchase Orders" />
                    </Tabs>
                </Box>
                <Box sx={{ p: 2 }}>
                    <TextField
                        fullWidth
                        variant="outlined"
                        placeholder="Search by Order # or Partner..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon />
                                </InputAdornment>
                            ),
                        }}
                        sx={{ mb: 2 }}
                    />

                    <TableContainer>
                        <Table sx={{ minWidth: 650 }}>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Order #</TableCell>
                                    <TableCell>Partner</TableCell>
                                    <TableCell>Type</TableCell>
                                    <TableCell>Date</TableCell>
                                    <TableCell align="right">Amount</TableCell>
                                    <TableCell>Status</TableCell>
                                    <TableCell align="center">Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredOrders
                                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                    .map((order) => (
                                        <TableRow key={order._id} hover>
                                            <TableCell sx={{ fontWeight: 'bold' }}>{order.orderNumber}</TableCell>
                                            <TableCell>{order.partner?.name}</TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={order.type}
                                                    size="small"
                                                    color={order.type === 'Sales' ? 'primary' : 'secondary'}
                                                    variant="outlined"
                                                />
                                            </TableCell>
                                            <TableCell>{new Date(order.orderDate).toLocaleDateString()}</TableCell>
                                            <TableCell align="right">${order.totalAmount?.toFixed(2)}</TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={order.status}
                                                    size="small"
                                                    color={getStatusColor(order.status)}
                                                />
                                            </TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    color="info"
                                                    size="small"
                                                    title="View"
                                                    onClick={() => navigate(`/orders/${order._id}`)}
                                                >
                                                    <ViewIcon />
                                                </IconButton>
                                                <IconButton
                                                    color="primary"
                                                    size="small"
                                                    title="Edit"
                                                    onClick={() => handleOpenDialog(order.type, order)}
                                                >
                                                    <EditIcon />
                                                </IconButton>
                                                {user?.user?.role === 'Admin' && (
                                                    <IconButton
                                                        color="error"
                                                        size="small"
                                                        onClick={() => {
                                                            if (window.confirm('Delete this order?')) dispatch(deleteOrder(order._id));
                                                        }}
                                                    >
                                                        <DeleteIcon />
                                                    </IconButton>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    <TablePagination
                        rowsPerPageOptions={[5, 10, 25]}
                        component="div"
                        count={filteredOrders.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                    />
                </Box>
            </Paper>

            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
                <DialogTitle>
                    {selectedOrder ? `Edit ${orderType} Order` : `New ${orderType} Order`}
                </DialogTitle>
                <DialogContent dividers>
                    <OrderForm
                        type={orderType}
                        id={selectedOrder?._id}
                        orderToEdit={selectedOrder}
                        onClose={handleCloseDialog}
                    />
                </DialogContent>
            </Dialog>
        </Container>
    );
};

export default OrderList;
