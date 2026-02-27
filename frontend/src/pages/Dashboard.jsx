import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import {
    Container,
    Grid,
    Paper,
    Typography,
    Box,
    CircularProgress,
    Card,
    CardContent,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Avatar,
    Divider,
} from '@mui/material';
import {
    Inventory as ProductIcon,
    People as PartnerIcon,
    AttachMoney as RevenueIcon,
    ShoppingCart as OrderIcon,
    TrendingUp as TrendingIcon,
} from '@mui/icons-material';

const Dashboard = () => {
    const { user } = useSelector((state) => state.auth);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` },
                };
                const response = await axios.get('/api/dashboard/stats', config);
                setStats(response.data.data);
                setLoading(false);
            } catch (err) {
                setLoading(false);
            }
        };
        fetchStats();
    }, [user.token]);

    const StatCard = ({ title, value, icon, color }) => (
        <Card sx={{ height: '100%' }}>
            <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar sx={{ bgcolor: color, mr: 2 }}>{icon}</Avatar>
                    <Typography variant="h6" color="textSecondary">{title}</Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>{value}</Typography>
            </CardContent>
        </Card>
    );

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Container maxWidth="lg">
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Welcome back, {user?.user?.name} 👋
                </Typography>
                <Typography variant="body1" color="textSecondary">
                    Here's what's happening in SKYBRISK ERP today.
                </Typography>
            </Box>

            <Grid container spacing={3} sx={{ mb: 6 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Total Revenue"
                        value={`$${stats?.financials.totalRevenue.toLocaleString()}`}
                        icon={<RevenueIcon />}
                        color="#4caf50"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Stock Value"
                        value={`$${stats?.financials.totalStockValue.toLocaleString()}`}
                        icon={<ProductIcon />}
                        color="#2196f3"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Active Products"
                        value={stats?.counts.products}
                        icon={<TrendingIcon />}
                        color="#ff9800"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Business Partners"
                        value={stats?.counts.customers + stats?.counts.suppliers}
                        icon={<PartnerIcon />}
                        color="#f44336"
                    />
                </Grid>
            </Grid>

            <Grid container spacing={4}>
                <Grid item xs={12} md={7}>
                    <Paper sx={{ p: 3, height: '100%' }}>
                        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                            <OrderIcon sx={{ mr: 1 }} /> Recent Orders
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        <TableContainer>
                            <Table size="small">
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Order #</TableCell>
                                        <TableCell>Partner</TableCell>
                                        <TableCell align="right">Amount</TableCell>
                                        <TableCell align="center">Status</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {stats?.recentOrders.map((order) => (
                                        <TableRow key={order._id}>
                                            <TableCell sx={{ fontWeight: 'bold' }}>{order.orderNumber}</TableCell>
                                            <TableCell>{order.partner?.name}</TableCell>
                                            <TableCell align="right">${order.totalAmount.toFixed(2)}</TableCell>
                                            <TableCell align="center">
                                                <Typography variant="caption" sx={{
                                                    bgcolor: 'action.hover',
                                                    px: 1, py: 0.5,
                                                    borderRadius: 1,
                                                    fontWeight: 'bold'
                                                }}>
                                                    {order.status}
                                                </Typography>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Paper>
                </Grid>
                <Grid item xs={12} md={5}>
                    <Paper sx={{ p: 3, bgcolor: '#f5f5f5', border: '1px dashed #ccc' }}>
                        <Typography variant="h6" gutterBottom>Quick Insights</Typography>
                        <Box sx={{ mt: 2 }}>
                            <Typography variant="body2" color="textSecondary" gutterBottom>
                                • You have <b>{stats?.counts.customers}</b> customers and <b>{stats?.counts.suppliers}</b> suppliers.
                            </Typography>
                            <Typography variant="body2" color="textSecondary" gutterBottom>
                                • Average stock value per product: <b>${(stats?.financials.totalStockValue / (stats?.counts.products || 1)).toFixed(2)}</b>
                            </Typography>
                            <Typography variant="body2" gutterBottom sx={{ color: 'warning.main', fontWeight: 'bold', mt: 2 }}>
                                Stock alerts are active for low inventory items.
                            </Typography>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default Dashboard;
