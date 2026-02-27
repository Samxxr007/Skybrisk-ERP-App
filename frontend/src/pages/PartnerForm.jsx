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
    Divider,
} from '@mui/material';
import { Save as SaveIcon, ArrowBack as BackIcon } from '@mui/icons-material';
import { createPartner, updatePartner, getPartners, reset } from '../store/partnerSlice';
import { toast } from 'react-toastify';

const PartnerForm = ({ id: propId, onClose, partnerToEdit }) => {
    const { id: paramId } = useParams();
    const id = propId || paramId;
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { partners, isLoading, isSuccess, isError, message } = useSelector(
        (state) => state.partner
    );

    const [formData, setFormData] = useState({
        name: '',
        type: 'Customer',
        contactPerson: '',
        email: '',
        phone: '',
        address: {
            street: '',
            city: '',
            state: '',
            zip: '',
            country: '',
        },
        description: '',
    });

    const { name, type, contactPerson, email, phone, address, description } = formData;

    useEffect(() => {
        if (isEdit && partnerToEdit) {
            setFormData({
                name: partnerToEdit.name,
                type: partnerToEdit.type,
                contactPerson: partnerToEdit.contactPerson,
                email: partnerToEdit.email || '',
                phone: partnerToEdit.phone,
                address: partnerToEdit.address || {
                    street: '',
                    city: '',
                    state: '',
                    zip: '',
                    country: '',
                },
                description: partnerToEdit.description || '',
            });
        } else if (isEdit && partners.length > 0) {
            const partner = partners.find((p) => p._id === id);
            if (partner) {
                setFormData({
                    name: partner.name,
                    type: partner.type,
                    contactPerson: partner.contactPerson,
                    email: partner.email || '',
                    phone: partner.phone,
                    address: partner.address || {
                        street: '',
                        city: '',
                        state: '',
                        zip: '',
                        country: '',
                    },
                    description: partner.description || '',
                });
            }
        } else if (isEdit) {
            dispatch(getPartners());
        }
    }, [id, isEdit, partners, dispatch, partnerToEdit]);

    useEffect(() => {
        if (isError) {
            toast.error(message);
        }

        if (isSuccess) {
            toast.success(isEdit ? 'Partner updated' : 'Partner created');
            if (onClose) {
                onClose();
            } else {
                navigate('/partners');
            }
            dispatch(reset());
        }
    }, [isSuccess, isError, message, navigate, dispatch, isEdit, onClose]);

    const onChange = (e) => {
        if (e.target.name.startsWith('address.')) {
            const field = e.target.name.split('.')[1];
            setFormData((prevState) => ({
                ...prevState,
                address: {
                    ...prevState.address,
                    [field]: e.target.value,
                },
            }));
        } else {
            setFormData((prevState) => ({
                ...prevState,
                [e.target.name]: e.target.value,
            }));
        }
    };

    const onSubmit = (e) => {
        e.preventDefault();
        if (isEdit) {
            dispatch(updatePartner({ id, partnerData: formData }));
        } else {
            dispatch(createPartner(formData));
        }
    };

    const formContent = (
        <Box component="form" onSubmit={onSubmit}>
            <Typography variant="h6" gutterBottom>Basic Information</Typography>
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={8}>
                    <TextField
                        required
                        fullWidth
                        label="Partner Name"
                        name="name"
                        value={name}
                        onChange={onChange}
                    />
                </Grid>
                <Grid item xs={12} sm={4}>
                    <TextField
                        required
                        fullWidth
                        select
                        label="Type"
                        name="type"
                        value={type}
                        onChange={onChange}
                    >
                        <MenuItem value="Customer">Customer</MenuItem>
                        <MenuItem value="Supplier">Supplier</MenuItem>
                    </TextField>
                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField
                        required
                        fullWidth
                        label="Contact Person"
                        name="contactPerson"
                        value={contactPerson}
                        onChange={onChange}
                    />
                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField
                        required
                        fullWidth
                        label="Phone"
                        name="phone"
                        value={phone}
                        onChange={onChange}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        fullWidth
                        label="Email"
                        name="email"
                        type="email"
                        value={email}
                        onChange={onChange}
                    />
                </Grid>
            </Grid>

            <Divider sx={{ mb: 4 }} />
            <Typography variant="h6" gutterBottom>Address Details</Typography>
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12}>
                    <TextField
                        fullWidth
                        label="Street"
                        name="address.street"
                        value={address.street}
                        onChange={onChange}
                    />
                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField
                        fullWidth
                        label="City"
                        name="address.city"
                        value={address.city}
                        onChange={onChange}
                    />
                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField
                        fullWidth
                        label="State"
                        name="address.state"
                        value={address.state}
                        onChange={onChange}
                    />
                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField
                        fullWidth
                        label="Zip/Postal Code"
                        name="address.zip"
                        value={address.zip}
                        onChange={onChange}
                    />
                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField
                        fullWidth
                        label="Country"
                        name="address.country"
                        value={address.country}
                        onChange={onChange}
                    />
                </Grid>
            </Grid>

            <Divider sx={{ mb: 4 }} />
            <Grid container spacing={3}>
                <Grid item xs={12}>
                    <TextField
                        fullWidth
                        multiline
                        rows={3}
                        label="Description"
                        name="description"
                        value={description}
                        onChange={onChange}
                    />
                </Grid>
                <Grid item xs={12}>
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                        <Button variant="outlined" onClick={onClose || (() => navigate('/partners'))}>
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            startIcon={isLoading ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
                            disabled={isLoading}
                        >
                            {isEdit ? 'Update Partner' : 'Save Partner'}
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
                <Button startIcon={<BackIcon />} onClick={() => navigate('/partners')} sx={{ mr: 2 }}>
                    Back
                </Button>
                <Typography variant="h4" component="h1">
                    {isEdit ? 'Edit Partner' : 'Add New Partner'}
                </Typography>
            </Box>

            <Paper sx={{ p: 4 }}>
                {formContent}
            </Paper>
        </Container>
    );
};

export default PartnerForm;
