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
import { getGRNs, reset } from '../store/grnSlice';
import { toast } from 'react-toastify';

const GRNList = () => {
    const dispatch = useDispatch();
    const { grns, isLoading, isError, message } = useSelector((state) => state.grn);

    useEffect(() => {
        if (isError) {
            toast.error(message);
        }
        dispatch(getGRNs());

        return () => {
            dispatch(reset());
        };
    }, [dispatch, isError, message]);

    if (isLoading && grns.length === 0) {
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
                    Goods Receipt Notes (GRN)
                </Typography>
            </Box>

            <Paper sx={{ width: '100%', mb: 2 }}>
                <TableContainer>
                    <Table sx={{ minWidth: 650 }}>
                        <TableHead>
                            <TableRow>
                                <TableCell>GRN #</TableCell>
                                <TableCell>Purchase Order</TableCell>
                                <TableCell>Supplier</TableCell>
                                <TableCell>Received Date</TableCell>
                                <TableCell align="center">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {grns.map((grn) => (
                                <TableRow key={grn._id} hover>
                                    <TableCell sx={{ fontWeight: 'bold' }}>{grn.grnNumber}</TableCell>
                                    <TableCell>{grn.purchaseOrder?.orderNumber}</TableCell>
                                    <TableCell>{grn.supplier?.name}</TableCell>
                                    <TableCell>{new Date(grn.receivedDate).toLocaleDateString()}</TableCell>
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

export default GRNList;
