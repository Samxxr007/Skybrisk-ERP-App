import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Container,
    Paper,
    Box,
    Typography,
    Grid,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Button,
    Chip,
    Divider,
    CircularProgress,
} from '@mui/material';
import {
    ArrowBack as BackIcon,
    Receipt as InvoiceIcon,
    LocalShipping as GRNIcon,
} from '@mui/icons-material';
import { getOrder, updateOrderStatus, reset } from '../store/orderSlice';
import { createGRN } from '../store/grnSlice';
import { createInvoice } from '../store/invoiceSlice';
import { toast } from 'react-toastify';

const OrderDetails = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { order, isLoading, isError, message } = useSelector((state) => state.order);
    const { user } = useSelector((state) => state.auth);

    useEffect(() => {
        if (isError) {
            toast.error(message);
        }
        dispatch(getOrder(id));

        return () => {
            dispatch(reset());
        };
    }, [dispatch, id, isError, message]);

    const handleGenerateGRN = () => {
        if (!order) return;
        const grnData = {
            purchaseOrder: order._id,
            supplier: order.partner._id,
            items: order.items.map(item => ({
                product: item.product._id,
                quantityReceived: item.quantity
            })),
            remarks: `Generated from PO: ${order.orderNumber}`
        };
        dispatch(createGRN(grnData));
        toast.success('GRN Generated Successfully');
        navigate('/grn');
    };

    const handleGenerateInvoice = () => {
        if (!order) return;
        const invoiceData = {
            salesOrder: order._id,
            customer: order.partner._id,
            amount: order.totalAmount,
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
        };
        dispatch(createInvoice(invoiceData));
        toast.success('Invoice Generated Successfully');
        navigate('/invoices');
    };

    if (isLoading || !order) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    const isSales = order.type === 'Sales';
    const showGRNBtn = !isSales && order.status !== 'Completed' && ['Admin', 'Inventory'].includes(user?.user?.role);
    const showInvoiceBtn = isSales && order.status !== 'Completed' && ['Admin', 'Sales'].includes(user?.user?.role);

    return (
        <Container maxWidth="md">
            <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Button startIcon={<BackIcon />} onClick={() => navigate('/orders')} sx={{ mr: 2 }}>
                        Back
                    </Button>
                    <Typography variant="h4">Order Details</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    {showGRNBtn && (
                        <Button
                            variant="contained"
                            color="secondary"
                            startIcon={<GRNIcon />}
                            onClick={handleGenerateGRN}
                        >
                            Receive Goods (GRN)
                        </Button>
                    )}
                    {showInvoiceBtn && (
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<InvoiceIcon />}
                            onClick={handleGenerateInvoice}
                        >
                            Generate Invoice
                        </Button>
                    )}
                </Box>
            </Box>

            <Paper sx={{ p: 4, mb: 4 }}>
                <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="overline">Order Number</Typography>
                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{order.orderNumber}</Typography>
                    </Grid>
                    <Grid item xs={12} sm={6} sx={{ textAlign: { sm: 'right' } }}>
                        <Typography variant="overline">Status</Typography>
                        <Box><Chip label={order.status} color="primary" size="small" /></Box>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="overline">{isSales ? 'Customer' : 'Supplier'}</Typography>
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>{order.partner?.name}</Typography>
                        <Typography variant="body2" color="textSecondary">{order.partner?.email}</Typography>
                    </Grid>
                    <Grid item xs={12} sm={6} sx={{ textAlign: { sm: 'right' } }}>
                        <Typography variant="overline">Order Date</Typography>
                        <Typography variant="body1">{new Date(order.orderDate).toLocaleDateString()}</Typography>
                    </Grid>
                </Grid>

                <Divider sx={{ my: 4 }} />

                <Typography variant="h6" gutterBottom>Order Items</Typography>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Product</TableCell>
                                <TableCell align="right">Quantity</TableCell>
                                <TableCell align="right">Price</TableCell>
                                <TableCell align="right">Subtotal</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {order.items.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell>{item.title}</TableCell>
                                    <TableCell align="right">{item.quantity}</TableCell>
                                    <TableCell align="right">${item.price.toFixed(2)}</TableCell>
                                    <TableCell align="right">${(item.quantity * item.price).toFixed(2)}</TableCell>
                                </TableRow>
                            ))}
                            <TableRow>
                                <TableCell colSpan={3} align="right" sx={{ fontWeight: 'bold' }}>Total Amount</TableCell>
                                <TableCell align="right" sx={{ fontWeight: 'bold' }}>${order.totalAmount.toFixed(2)}</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>

                {order.description && (
                    <Box sx={{ mt: 4 }}>
                        <Typography variant="overline">Notes</Typography>
                        <Typography variant="body2">{order.description}</Typography>
                    </Box>
                )}
            </Paper>
        </Container>
    );
};

export default OrderDetails;
