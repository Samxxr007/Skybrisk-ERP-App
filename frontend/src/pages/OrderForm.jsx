import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
    Container,
    Paper,
    Box,
    Typography,
    TextField,
    Button,
    Grid,
    MenuItem,
    CircularProgress,
    IconButton,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Autocomplete,
} from '@mui/material';
import {
    Save as SaveIcon,
    ArrowBack as BackIcon,
    Add as AddIcon,
    Delete as DeleteIcon,
} from '@mui/icons-material';
import { createOrder, updateOrder, reset } from '../store/orderSlice';
import { getPartners } from '../store/partnerSlice';
import { getProducts } from '../store/productSlice';
import { toast } from 'react-toastify';

const OrderForm = ({ type: propType, id: propId, onClose, orderToEdit }) => {
    const { type: paramType, id: paramId } = useParams();
    const type = propType || paramType;
    const id = propId || paramId;
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { isLoading, isSuccess, isError, message } = useSelector((state) => state.order);
    const { partners } = useSelector((state) => state.partner);
    const { products } = useSelector((state) => state.product);

    const [partner, setPartner] = useState(null);
    const [items, setItems] = useState([{ product: null, quantity: 1, price: 0 }]);
    const [description, setDescription] = useState('');

    useEffect(() => {
        dispatch(getPartners(type === 'Sales' ? 'Customer' : 'Supplier'));
        dispatch(getProducts());
    }, [dispatch, type]);

    useEffect(() => {
        if (isEdit && orderToEdit) {
            setPartner(orderToEdit.partner);
            setItems(orderToEdit.items.map(item => ({
                product: item.product,
                title: item.title,
                quantity: item.quantity,
                price: item.price
            })));
            setDescription(orderToEdit.description || '');
        }
    }, [isEdit, orderToEdit]);

    useEffect(() => {
        if (isError) {
            toast.error(message);
        }
        if (isSuccess) {
            toast.success(isEdit ? `${type} Order updated successfully` : `${type} Order created successfully`);
            if (onClose) {
                onClose();
            } else {
                navigate('/orders');
            }
            dispatch(reset());
        }
    }, [isSuccess, isError, message, navigate, dispatch, type, isEdit, onClose]);

    const handleAddItem = () => {
        setItems([...items, { product: null, quantity: 1, price: 0 }]);
    };

    const handleRemoveItem = (index) => {
        const list = [...items];
        list.splice(index, 1);
        setItems(list);
    };

    const handleItemChange = (index, field, value) => {
        const list = [...items];
        if (field === 'product') {
            list[index][field] = value;
            list[index].price = value ? value.price : 0;
            list[index].title = value ? value.title : '';
        } else {
            list[index][field] = value;
        }
        setItems(list);
    };

    const calculateTotal = () => {
        return items.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const onSubmit = (e) => {
        e.preventDefault();
        if (!partner) return toast.error('Please select a partner');
        if (items.some(item => !item.product)) return toast.error('Please select products for all items');

        const orderData = {
            partner: partner._id,
            type,
            items: items.map(item => ({
                product: item.product._id,
                title: item.product.title,
                quantity: item.quantity,
                price: item.price
            })),
            description
        };

        if (isEdit) {
            dispatch(updateOrder({ id, orderData }));
        } else {
            dispatch(createOrder(orderData));
        }
    };

    const formContent = (
        <Box component="form" onSubmit={onSubmit}>
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12}>
                    <Autocomplete
                        options={partners}
                        getOptionLabel={(option) => option.name || ''}
                        value={partner}
                        isOptionEqualToValue={(option, value) => option._id === value?._id}
                        onChange={(event, newValue) => setPartner(newValue)}
                        renderInput={(params) => (
                            <TextField {...params} label={type === 'Sales' ? 'Select Customer' : 'Select Supplier'} required />
                        )}
                        disabled={isEdit}
                    />
                </Grid>
            </Grid>

            <Typography variant="h6" gutterBottom>Order Items</Typography>
            <TableContainer sx={{ mb: 2 }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ width: '40%' }}>Product</TableCell>
                            <TableCell align="right">Price</TableCell>
                            <TableCell align="right">Quantity</TableCell>
                            <TableCell align="right">Total</TableCell>
                            <TableCell align="center"></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {items.map((item, index) => (
                            <TableRow key={index}>
                                <TableCell>
                                    <Autocomplete
                                        options={products}
                                        getOptionLabel={(option) => option.title || ''}
                                        value={item.product ? (typeof item.product === 'string' ? products.find(p => p._id === item.product) : item.product) : null}
                                        isOptionEqualToValue={(option, value) => option._id === value?._id}
                                        onChange={(event, newValue) => handleItemChange(index, 'product', newValue)}
                                        renderInput={(params) => <TextField {...params} size="small" required />}
                                    />
                                </TableCell>
                                <TableCell align="right">
                                    <TextField
                                        type="number"
                                        size="small"
                                        value={item.price}
                                        onChange={(e) => handleItemChange(index, 'price', Number(e.target.value))}
                                        sx={{ width: 100 }}
                                    />
                                </TableCell>
                                <TableCell align="right">
                                    <TextField
                                        type="number"
                                        size="small"
                                        value={item.quantity}
                                        onChange={(e) => handleItemChange(index, 'quantity', Number(e.target.value))}
                                        sx={{ width: 80 }}
                                    />
                                </TableCell>
                                <TableCell align="right">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </TableCell>
                                <TableCell align="center">
                                    <IconButton color="error" onClick={() => handleRemoveItem(index)} disabled={items.length === 1}>
                                        <DeleteIcon />
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Button startIcon={<AddIcon />} onClick={handleAddItem} sx={{ mb: 3 }}>
                Add Item
            </Button>

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 4 }}>
                <Typography variant="h5">
                    Total Order Amount: ${calculateTotal().toFixed(2)}
                </Typography>
            </Box>

            <TextField
                fullWidth
                multiline
                rows={3}
                label="Internal Notes"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                sx={{ mb: 4 }}
            />

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                <Button variant="outlined" onClick={onClose || (() => navigate('/orders'))}>
                    Cancel
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    startIcon={isLoading ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
                    disabled={isLoading}
                >
                    {isEdit ? 'Update Order' : `Place ${type} Order`}
                </Button>
            </Box>
        </Box>
    );

    if (onClose) {
        return formContent;
    }

    return (
        <Container maxWidth="md">
            <Box sx={{ mb: 4, display: 'flex', alignItems: 'center' }}>
                <Button startIcon={<BackIcon />} onClick={() => navigate('/orders')} sx={{ mr: 2 }}>
                    Back
                </Button>
                <Typography variant="h4" component="h1">
                    {isEdit ? 'Edit Order' : `New ${type} Order`}
                </Typography>
            </Box>

            <Paper sx={{ p: 4 }}>
                {formContent}
            </Paper>
        </Container>
    );
};

export default OrderForm;
