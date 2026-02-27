import React from 'react';
import { useSelector } from 'react-redux';
import {
    Container,
    Paper,
    Box,
    Typography,
    Avatar,
    Grid,
    Divider,
    Chip,
} from '@mui/material';
import { Person as PersonIcon, Email as EmailIcon, Badge as RoleIcon } from '@mui/icons-material';

const Profile = () => {
    const { user } = useSelector((state) => state.auth);
    const userData = user?.user;

    return (
        <Container maxWidth="md">
            <Typography variant="h4" gutterBottom>
                User Profile
            </Typography>
            <Paper sx={{ p: 4, mt: 4 }}>
                <Grid container spacing={4} alignItems="center">
                    <Grid item xs={12} sm={4} sx={{ display: 'flex', justifyContent: 'center' }}>
                        <Avatar
                            sx={{ width: 150, height: 150, bgcolor: 'primary.main', fontSize: 60 }}
                        >
                            {userData?.name ? userData.name.charAt(0).toUpperCase() : <PersonIcon fontSize="inherit" />}
                        </Avatar>
                    </Grid>
                    <Grid item xs={12} sm={8}>
                        <Typography variant="h5" gutterBottom>
                            {userData?.name || 'User Name'}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, color: 'text.secondary' }}>
                            <RoleIcon sx={{ mr: 1 }} />
                            <Typography variant="body1">
                                Role: <strong>{userData?.role || 'N/A'}</strong>
                            </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, color: 'text.secondary' }}>
                            <EmailIcon sx={{ mr: 1 }} />
                            <Typography variant="body1">
                                {userData?.email || 'email@example.com'}
                            </Typography>
                        </Box>
                        <Chip
                            label="Active Account"
                            color="success"
                            variant="outlined"
                        />
                    </Grid>
                </Grid>

                <Divider sx={{ my: 4 }} />

                <Typography variant="h6" gutterBottom>
                    Account Information
                </Typography>
                <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle2" color="text.secondary">
                            User ID
                        </Typography>
                        <Typography variant="body1">
                            {userData?._id || 'N/A'}
                        </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle2" color="text.secondary">
                            Last Login
                        </Typography>
                        <Typography variant="body1">
                            {new Date().toLocaleDateString()}
                        </Typography>
                    </Grid>
                </Grid>
            </Paper>
        </Container>
    );
};

export default Profile;
