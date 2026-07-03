import { useEffect, useState } from 'react';
import api from '../services/api';
import socket from '../services/socket';

import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Container,
  Grid,
  Chip,
  Stack,
} from '@mui/material';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [restaurantId, setRestaurantId] = useState(null);

  // 1. LOAD PROFILE FIRST
  const loadProfile = async () => {
    try {
      const res = await api.get('/auth/profile');
      setRestaurantId(res.data.restaurant.id);
    } catch (err) {
      console.error(err);
    }
  };

  // 2. LOAD ORDERS
  const loadOrders = async (rid) => {
    try {
      const response = await api.get(
        `/orders/restaurant/${rid}`,
      );

      setOrders(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  // 3. WHEN RESTAURANT ID READY
  useEffect(() => {
    if (!restaurantId) return;

    loadOrders(restaurantId);

    // SOCKET EVENTS
    socket.on('newOrder', (newOrder) => {
      setOrders((prev) => [newOrder, ...prev]);
    });

    socket.on('orderStatusUpdated', (updatedOrder) => {
      setOrders((prev) =>
        prev.map((order) =>
          order.id === updatedOrder.id
            ? updatedOrder
            : order,
        ),
      );
    });

    // POLLING fallback
    const interval = setInterval(() => {
      loadOrders(restaurantId);
    }, 5000);

    return () => {
      socket.off('newOrder');
      socket.off('orderStatusUpdated');
      clearInterval(interval);
    };
  }, [restaurantId]);

  const updateStatus = async (orderId, status) => {
    try {
      await api.patch(
        `/orders/${orderId}/status/${status}`,
      );
    } catch (error) {
      console.error(error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING':
        return 'warning';
      case 'ACCEPTED':
        return 'info';
      case 'PREPARING':
        return 'secondary';
      case 'READY':
        return 'primary';
      case 'DELIVERED':
        return 'success';
      default:
        return 'default';
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background:
          'linear-gradient(to right, #0f172a, #1e3a8a)',
        py: 4,
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          fontWeight="bold"
          mb={4}
          sx={{ color: 'white' }}
        >
          Live Orders
        </Typography>

        <Grid container spacing={3}>
          {orders.map((order) => (
            <Grid item xs={12} md={6} key={order.id}>
              <Card sx={{ borderRadius: 4, boxShadow: 4 }}>
                <CardContent>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    mb={2}
                  >
                    <Typography variant="h6" fontWeight="bold">
                      {order.customerName}
                    </Typography>

                    <Chip
                      label={order.status}
                      color={getStatusColor(order.status)}
                    />
                  </Stack>

                  <Typography>
                    📞 {order.customerMobile}
                  </Typography>

                  <Typography mt={2} fontWeight="bold">
                    Ordered Items
                  </Typography>

                  <ul>
                    {order.items?.map((item, index) => (
                      <li key={index}>
                        {item.itemName} x {item.quantity}
                      </li>
                    ))}
                  </ul>

                  <Typography
                    variant="h6"
                    color="primary"
                    mt={2}
                  >
                    Total: ₹{order.totalAmount}
                  </Typography>

                  <Stack direction="row" spacing={1} mt={3}>
                    <Button
                      variant="contained"
                      onClick={() =>
                        updateStatus(order.id, 'ACCEPTED')
                      }
                    >
                      Accept
                    </Button>

                    <Button
                      variant="contained"
                      color="secondary"
                      onClick={() =>
                        updateStatus(order.id, 'PREPARING')
                      }
                    >
                      Preparing
                    </Button>

                    <Button
                      variant="contained"
                      color="info"
                      onClick={() =>
                        updateStatus(order.id, 'READY')
                      }
                    >
                      Ready
                    </Button>

                    <Button
                      variant="contained"
                      color="success"
                      onClick={() =>
                        updateStatus(order.id, 'DELIVERED')
                      }
                    >
                      Delivered
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {orders.length === 0 && (
          <Typography mt={4} color="white">
            No Orders Found
          </Typography>
        )}
      </Container>
    </Box>
  );
}