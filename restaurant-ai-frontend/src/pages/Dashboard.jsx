import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Container,
} from '@mui/material';

import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

export default function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    deliveredOrders: 0,
    totalRevenue: 0,
  });

  const [topItems, setTopItems] = useState([]);
  const [peakHours, setPeakHours] = useState([]);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const profile = await api.get('/auth/profile');

      const restaurantId =
        profile.data.restaurant?.id;

      if (!restaurantId) return;

      loadStats(restaurantId);
      loadTopItems(restaurantId);
      loadPeakHours(restaurantId);
    } catch (error) {
      console.log(error);
    }
  };

  const loadStats = async (id) => {
    try {
      const response = await api.get(
        `/dashboard/${id}`,
      );

      setStats(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadTopItems = async (id) => {
    try {
      const response = await api.get(
        `/dashboard/top-items/${id}`,
      );

      setTopItems(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const loadPeakHours = async (id) => {
    try {
      const response = await api.get(
        `/dashboard/peak-hours/${id}`,
      );

      const formattedData =
        response.data.map((item) => ({
          hour: `${item.hour}:00`,
          orders: Number(item.orders),
        }));

      setPeakHours(formattedData);
    } catch (error) {
      console.log(error);
    }
  };

  const cards = [
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: <ShoppingCartIcon sx={{ fontSize: 50 }} />,
    },
    {
      title: 'Pending Orders',
      value: stats.pendingOrders,
      icon: (
        <PendingActionsIcon sx={{ fontSize: 50 }} />
      ),
    },
    {
      title: 'Delivered Orders',
      value: stats.deliveredOrders,
      icon: (
        <CheckCircleIcon sx={{ fontSize: 50 }} />
      ),
    },
    {
      title: 'Revenue',
      value: `₹${stats.totalRevenue}`,
      icon: (
        <CurrencyRupeeIcon sx={{ fontSize: 50 }} />
      ),
    },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background:
          'linear-gradient(to right, #0f172a, #1e3a8a)',
        py: 5,
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          px: 8,
        }}
      >
        {/* HEADER */}

        <Typography
          variant="h4"
          fontWeight="bold"
          gutterBottom
          sx={{ color: 'white' }}
        >
          AI Restaurant Dashboard 🚀
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: '#e2e8f0',
            mb: 5,
          }}
        >
          Smart insights for your restaurant
        </Typography>

        {/* STATS CARDS */}

        <Grid container spacing={3}>
          {cards.map((card, index) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={3}
              key={index}
            >
              <Card
                sx={{
                  borderRadius: 4,
                  textAlign: 'center',
                  py: 2,
                }}
              >
                <CardContent>
                  {card.icon}

                  <Typography
                    variant="h4"
                    fontWeight="bold"
                    mt={2}
                  >
                    {card.value}
                  </Typography>

                  <Typography color="text.secondary">
                    {card.title}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* CHARTS */}
        <Grid
          container
          spacing={10}
          sx={{
            mt: 4,
            width: '100%',
          }}
        >
          {/* TOP SELLING ITEMS */}

          <Grid item xs={12} md={6}>
            <Card
              sx={{
                borderRadius: 4,
                p: 4,
                height: 500,
                width: '100%',
              }}
            >
              <Typography
                variant="h6"
                mb={3}
              >
                Top Selling Items
              </Typography>

              <ResponsiveContainer
                width="100%"
                height={380}
              >
                <BarChart data={topItems}>
                  <XAxis dataKey="itemName" />
                  <YAxis />
                  <Tooltip />

                  <Bar dataKey="quantity" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Grid>

          {/* PEAK HOURS */}

          <Grid item xs={12} md={6}>
            <Card
              sx={{
                borderRadius: 4,
                p: 4,
                height: 500,
                width: '100%',
              }}
            >
              <Typography
                variant="h6"
                mb={3}
              >
                Peak Order Hours
              </Typography>

              <ResponsiveContainer
                width="100%"
                height={380}
              >
                <PieChart>
                  <Pie
                    data={peakHours}
                    dataKey="orders"
                    nameKey="hour"
                    cx="50%"
                    cy="45%"
                    outerRadius={110}
                    label
                  >
                    {peakHours.map(
                      (entry, index) => (
                        <Cell key={index} />
                      ),
                    )}
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Grid>
        </Grid>

        {/* ACTION BUTTONS */}

        <Box
          sx={{
            mt: 10,
            display: 'flex',
            gap: 2,
            flexWrap: 'wrap',
          }}
        >
          <Button
            variant="contained"
            size="large"
            sx={{
              borderRadius: 3,
              px: 4,
            }}
            onClick={() =>
              navigate('/orders')
            }
          >
            Manage Orders
          </Button>

          <Button
            variant="outlined"
            size="large"
            sx={{
              borderRadius: 3,
              px: 4,
              color: 'white',
              borderColor: 'white',
            }}
            onClick={() =>
              navigate('/menu')
            }
          >
            Manage Menu
          </Button>
        </Box>
      </Container>
    </Box>
  );
}