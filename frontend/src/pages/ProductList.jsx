import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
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
    Chip,
    CircularProgress,
    Dialog,
    DialogContent,
    DialogTitle,
    TablePagination,
} from '@mui/material';
import {
    Add as AddIcon,
    Search as SearchIcon,
    Edit as EditIcon,
    Delete as DeleteIcon,
    Visibility as ViewIcon,
} from '@mui/icons-material';
import { getProducts, deleteProduct, reset } from '../store/productSlice';
import { toast } from 'react-toastify';
import { downloadCSV } from '../utils/exportUtils';
import ProductForm from './ProductForm';
import { FileDownload as ExportIcon } from '@mui/icons-material';

const ProductList = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { products, isLoading, isError, message } = useSelector(
        (state) => state.product
    );
    const { user } = useSelector((state) => state.auth);

    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [searchTerm, setSearchTerm] = useState('');
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        if (isError) {
            toast.error(message);
        }
        dispatch(getProducts());

        return () => {
            dispatch(reset());
        };
    }, [isError, message, dispatch]);

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            dispatch(deleteProduct(id));
        }
    };

    const handleOpenDialog = (product = null) => {
        dispatch(reset());
        setSelectedProduct(product);
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setSelectedProduct(null);
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const canEdit = ['Admin', 'Inventory'].includes(user?.user?.role);
    const canDelete = user?.user?.role === 'Admin';

    if (isLoading && products.length === 0) {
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
                    Product Management
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button
                        variant="outlined"
                        color="secondary"
                        startIcon={<ExportIcon />}
                        onClick={() => downloadCSV(
                            products.map(p => ({ SKU: p.sku, Title: p.title, Price: p.price, Stock: p.stock })),
                            'Product_List'
                        )}
                    >
                        Export CSV
                    </Button>
                    {canEdit && (
                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            onClick={() => handleOpenDialog()}
                        >
                            Add Product
                        </Button>
                    )}
                </Box>
            </Box>

            <Paper sx={{ p: 2, mb: 4 }}>
                <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Search by title or SKU..."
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
                                <TableCell>SKU</TableCell>
                                <TableCell>Title</TableCell>
                                <TableCell>Category</TableCell>
                                <TableCell align="right">Price</TableCell>
                                <TableCell align="right">Stock</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell align="center">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filteredProducts
                                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                .map((product) => (
                                    <TableRow key={product._id} hover>
                                        <TableCell>{product.sku}</TableCell>
                                        <TableCell sx={{ fontWeight: 500 }}>{product.title}</TableCell>
                                        <TableCell>{product.category}</TableCell>
                                        <TableCell align="right">${product.price.toFixed(2)}</TableCell>
                                        <TableCell align="right">{product.stock}</TableCell>
                                        <TableCell>
                                            {product.stock <= product.reorderLevel ? (
                                                <Chip label="Low Stock" color="warning" size="small" />
                                            ) : (
                                                <Chip label="In Stock" color="success" size="small" />
                                            )}
                                        </TableCell>
                                        <TableCell align="center">
                                            <IconButton color="info" size="small" title="View">
                                                <ViewIcon />
                                            </IconButton>
                                            {canEdit && (
                                                <IconButton
                                                    color="primary"
                                                    size="small"
                                                    title="Edit"
                                                    onClick={() => handleOpenDialog(product)}
                                                >
                                                    <EditIcon />
                                                </IconButton>
                                            )}
                                            {canDelete && (
                                                <IconButton
                                                    color="error"
                                                    size="small"
                                                    title="Delete"
                                                    onClick={() => handleDelete(product._id)}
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
                    count={filteredProducts.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </Paper>

            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
                <DialogTitle>
                    {selectedProduct ? 'Edit Product' : 'Add New Product'}
                </DialogTitle>
                <DialogContent dividers>
                    <ProductForm
                        id={selectedProduct?._id}
                        productToEdit={selectedProduct}
                        onClose={handleCloseDialog}
                    />
                </DialogContent>
            </Dialog>
        </Container>
    );
};

export default ProductList;
