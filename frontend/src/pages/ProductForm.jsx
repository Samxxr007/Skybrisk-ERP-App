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
} from '@mui/material';
import { Save as SaveIcon, ArrowBack as BackIcon } from '@mui/icons-material';
import { createProduct, updateProduct, getProducts, reset } from '../store/productSlice';
import { toast } from 'react-toastify';

const categories = ['Electronics', 'Furniture', 'Clothing', 'Grocery', 'Stationery', 'Others'];

const ProductForm = ({ id: propId, onClose, productToEdit }) => {
    const { id: paramId } = useParams();
    const id = propId || paramId;
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { products, isLoading, isSuccess, isError, message } = useSelector(
        (state) => state.product
    );

    const [formData, setFormData] = useState({
        title: '',
        sku: '',
        price: '',
        stock: '',
        reorderLevel: 10,
        category: '',
        description: '',
    });

    const { title, sku, price, stock, reorderLevel, category, description } = formData;

    useEffect(() => {
        if (isEdit && productToEdit) {
            setFormData({
                title: productToEdit.title,
                sku: productToEdit.sku,
                price: productToEdit.price,
                stock: productToEdit.stock,
                reorderLevel: productToEdit.reorderLevel,
                category: productToEdit.category,
                description: productToEdit.description || '',
            });
        } else if (isEdit && products.length > 0) {
            const product = products.find((p) => p._id === id);
            if (product) {
                setFormData({
                    title: product.title,
                    sku: product.sku,
                    price: product.price,
                    stock: product.stock,
                    reorderLevel: product.reorderLevel,
                    category: product.category,
                    description: product.description || '',
                });
            }
        }
    }, [id, isEdit, products, productToEdit]);

    useEffect(() => {
        if (isError) {
            toast.error(message);
        }

        if (isSuccess) {
            toast.success(isEdit ? 'Product updated' : 'Product created');
            if (onClose) {
                onClose();
            } else {
                navigate('/products');
            }
            dispatch(reset());
        }
    }, [isSuccess, isError, message, navigate, dispatch, isEdit, onClose]);

    const onChange = (e) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));
    };

    const onSubmit = (e) => {
        e.preventDefault();
        if (isEdit) {
            dispatch(updateProduct({ id, productData: formData }));
        } else {
            dispatch(createProduct(formData));
        }
    };

    const formContent = (
        <Box component="form" onSubmit={onSubmit}>
            <Grid container spacing={3}>
                <Grid item xs={12} sm={8}>
                    <TextField
                        required
                        fullWidth
                        label="Product Title"
                        name="title"
                        value={title}
                        onChange={onChange}
                    />
                </Grid>
                <Grid item xs={12} sm={4}>
                    <TextField
                        required
                        fullWidth
                        label="SKU"
                        name="sku"
                        value={sku}
                        onChange={onChange}
                        disabled={isEdit}
                    />
                </Grid>
                <Grid item xs={12} sm={4}>
                    <TextField
                        required
                        fullWidth
                        type="number"
                        label="Price ($)"
                        name="price"
                        value={price}
                        onChange={onChange}
                    />
                </Grid>
                <Grid item xs={12} sm={4}>
                    <TextField
                        required
                        fullWidth
                        type="number"
                        label="Stock Level"
                        name="stock"
                        value={stock}
                        onChange={onChange}
                    />
                </Grid>
                <Grid item xs={12} sm={4}>
                    <TextField
                        required
                        fullWidth
                        type="number"
                        label="Reorder Level"
                        name="reorderLevel"
                        value={reorderLevel}
                        onChange={onChange}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        required
                        fullWidth
                        select
                        label="Category"
                        name="category"
                        value={category}
                        onChange={onChange}
                    >
                        {categories.map((option) => (
                            <MenuItem key={option} value={option}>
                                {option}
                            </MenuItem>
                        ))}
                    </TextField>
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        fullWidth
                        multiline
                        rows={4}
                        label="Description"
                        name="description"
                        value={description}
                        onChange={onChange}
                    />
                </Grid>
                <Grid item xs={12}>
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                        <Button variant="outlined" onClick={onClose || (() => navigate('/products'))}>
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            startIcon={isLoading ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
                            disabled={isLoading}
                        >
                            {isEdit ? 'Update Product' : 'Save Product'}
                        </Button>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );

    if (onClose) {
        return formContent;
    }

    return (
        <Container maxWidth="md">
            <Box sx={{ mb: 4, display: 'flex', alignItems: 'center' }}>
                <Button startIcon={<BackIcon />} onClick={() => navigate('/products')} sx={{ mr: 2 }}>
                    Back
                </Button>
                <Typography variant="h4" component="h1">
                    {isEdit ? 'Edit Product' : 'Add New Product'}
                </Typography>
            </Box>

            <Paper sx={{ p: 4 }}>
                {formContent}
            </Paper>
        </Container>
    );
};

export default ProductForm;
