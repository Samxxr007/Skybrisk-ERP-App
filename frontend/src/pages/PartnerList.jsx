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
    TablePagination,
    Chip,
    CircularProgress,
    Tabs,
    Tab,
    Dialog,
    DialogContent,
    DialogTitle,
} from '@mui/material';
import {
    Add as AddIcon,
    Search as SearchIcon,
    Edit as EditIcon,
    Delete as DeleteIcon,
    Visibility as ViewIcon,
    People as PeopleIcon,
    LocalShipping as ShippingIcon,
} from '@mui/icons-material';
import { getPartners, deletePartner, reset } from '../store/partnerSlice';
import { toast } from 'react-toastify';
import { downloadCSV } from '../utils/exportUtils';
import PartnerForm from './PartnerForm';
import { FileDownload as ExportIcon } from '@mui/icons-material';

const PartnerList = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { partners, isLoading, isError, message } = useSelector(
        (state) => state.partner
    );
    const { user } = useSelector((state) => state.auth);

    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [searchTerm, setSearchTerm] = useState('');
    const [tabIndex, setTabIndex] = useState(0); // 0: All, 1: Customers, 2: Suppliers
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedPartner, setSelectedPartner] = useState(null);

    useEffect(() => {
        if (isError) {
            toast.error(message);
        }
        dispatch(getPartners());

        return () => {
            dispatch(reset());
        };
    }, [isError, message, dispatch]);

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this partner?')) {
            dispatch(deletePartner(id));
        }
    };

    const handleOpenDialog = (partner = null) => {
        dispatch(reset());
        setSelectedPartner(partner);
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setSelectedPartner(null);
    };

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

    const filteredPartners = partners.filter((partner) => {
        const matchesSearch =
            partner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            partner.contactPerson.toLowerCase().includes(searchTerm.toLowerCase());

        if (tabIndex === 1) return matchesSearch && partner.type === 'Customer';
        if (tabIndex === 2) return matchesSearch && partner.type === 'Supplier';
        return matchesSearch;
    });

    const canEdit = ['Admin', 'Sales', 'Purchase'].includes(user?.user?.role);
    const canDelete = user?.user?.role === 'Admin';

    if (isLoading && partners.length === 0) {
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
                    Partners Directory
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button
                        variant="outlined"
                        color="secondary"
                        startIcon={<ExportIcon />}
                        onClick={() => downloadCSV(
                            partners.map(p => ({ Name: p.name, Type: p.type, Email: p.email, Phone: p.phone })),
                            'Partner_List'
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
                            Add Partner
                        </Button>
                    )}
                </Box>
            </Box>

            <Paper sx={{ width: '100%', mb: 2 }}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <Tabs value={tabIndex} onChange={handleTabChange} aria-label="partner type tabs">
                        <Tab label="All" />
                        <Tab label="Customers" icon={<PeopleIcon />} iconPosition="start" />
                        <Tab label="Suppliers" icon={<ShippingIcon />} iconPosition="start" />
                    </Tabs>
                </Box>
                <Box sx={{ p: 2 }}>
                    <TextField
                        fullWidth
                        variant="outlined"
                        placeholder="Search by name or contact person..."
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
                                    <TableCell>Name</TableCell>
                                    <TableCell>Type</TableCell>
                                    <TableCell>Contact Person</TableCell>
                                    <TableCell>Email</TableCell>
                                    <TableCell>Phone</TableCell>
                                    <TableCell align="center">Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredPartners
                                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                    .map((partner) => (
                                        <TableRow key={partner._id} hover>
                                            <TableCell sx={{ fontWeight: 500 }}>{partner.name}</TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={partner.type}
                                                    color={partner.type === 'Customer' ? 'primary' : 'secondary'}
                                                    size="small"
                                                    variant="outlined"
                                                />
                                            </TableCell>
                                            <TableCell>{partner.contactPerson}</TableCell>
                                            <TableCell>{partner.email || 'N/A'}</TableCell>
                                            <TableCell>{partner.phone}</TableCell>
                                            <TableCell align="center">
                                                <IconButton color="info" size="small" title="View">
                                                    <ViewIcon />
                                                </IconButton>
                                                {canEdit && (
                                                    <IconButton
                                                        color="primary"
                                                        size="small"
                                                        title="Edit"
                                                        onClick={() => handleOpenDialog(partner)}
                                                    >
                                                        <EditIcon />
                                                    </IconButton>
                                                )}
                                                {canDelete && (
                                                    <IconButton
                                                        color="error"
                                                        size="small"
                                                        title="Delete"
                                                        onClick={() => handleDelete(partner._id)}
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
                        count={filteredPartners.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                    />
                </Box>
            </Paper>

            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
                <DialogTitle>
                    {selectedPartner ? 'Edit Partner' : 'Add New Partner'}
                </DialogTitle>
                <DialogContent dividers>
                    <PartnerForm
                        id={selectedPartner?._id}
                        partnerToEdit={selectedPartner}
                        onClose={handleCloseDialog}
                    />
                </DialogContent>
            </Dialog>
        </Container>
    );
};

export default PartnerList;
