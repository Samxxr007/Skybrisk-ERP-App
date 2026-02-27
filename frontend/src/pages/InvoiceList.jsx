import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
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
    CircularProgress,
    Chip,
} from '@mui/material';
import { Visibility as ViewIcon } from '@mui/icons-material';
import { getInvoices, reset } from '../store/invoiceSlice';
import { toast } from 'react-toastify';

const InvoiceList = () => {
    const dispatch = useDispatch();
    const { invoices, isLoading, isError, message } = useSelector((state) => state.invoice);

    useEffect(() => {
        if (isError) {
            toast.error(message);
        }
        dispatch(getInvoices());

        return () => {
            dispatch(reset());
        };
    }, [dispatch, isError, message]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Paid': return 'success';
            case 'Sent': return 'info';
            case 'Draft': return 'warning';
            case 'Cancelled': return 'error';
            default: return 'default';
        }
    };

    if (isLoading && invoices.length === 0) {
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
                    Invoices
                </Typography>
            </Box>

            <Paper sx={{ width: '100%', mb: 2 }}>
                <TableContainer>
                    <Table sx={{ minWidth: 650 }}>
                        <TableHead>
                            <TableRow>
                                <TableCell>Invoice #</TableCell>
                                <TableCell>Sales Order</TableCell>
                                <TableCell>Customer</TableCell>
                                <TableCell align="right">Amount</TableCell>
                                <TableCell>Due Date</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell align="center">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {invoices.map((invoice) => (
                                <TableRow key={invoice._id} hover>
                                    <TableCell sx={{ fontWeight: 'bold' }}>{invoice.invoiceNumber}</TableCell>
                                    <TableCell>{invoice.salesOrder?.orderNumber}</TableCell>
                                    <TableCell>{invoice.customer?.name}</TableCell>
                                    <TableCell align="right">${invoice.amount.toFixed(2)}</TableCell>
                                    <TableCell>{new Date(invoice.dueDate).toLocaleDateString()}</TableCell>
                                    <TableCell>
                                        <Chip size="small" label={invoice.status} color={getStatusColor(invoice.status)} />
                                    </TableCell>
                                    <TableCell align="center">
                                        <IconButton color="info" size="small">
                                            <ViewIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>
        </Container>
    );
};

export default InvoiceList;
