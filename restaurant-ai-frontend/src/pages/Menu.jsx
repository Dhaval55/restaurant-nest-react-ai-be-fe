import { useEffect, useState } from 'react';
import api from '../services/api';

import {
  Box,
  Card,
  CardContent,
  Typography,
  Container,
  Grid,
  Button,
  TextField,
} from '@mui/material';

export default function Menu() {
  const [items, setItems] = useState([]);
  const [restaurantId, setRestaurantId] = useState(null);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    itemName: '',
    price: '',
    category: '',
  });

  // ✅ GET LOGGED IN USER PROFILE
  const loadProfile = async () => {
    try {
      const res = await api.get('/auth/profile');

      if (res.data?.restaurant?.id) {
        setRestaurantId(res.data.restaurant.id);
      } else {
        console.error('Restaurant not found in profile');
      }
    } catch (err) {
      console.error('Profile error:', err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ LOAD MENU
  const loadMenu = async (rid) => {
    try {
      const res = await api.get(
        `/menu/restaurant/${rid}`,
      );
      setItems(res.data);
    } catch (err) {
      console.error('Menu load error:', err);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  useEffect(() => {
    if (!restaurantId) return;
    loadMenu(restaurantId);
  }, [restaurantId]);

  // ✅ ADD ITEM
  const addItem = async () => {
    try {
      await api.post('/menu', {
        itemName: form.itemName,
        price: Number(form.price),
        category: form.category,
        isAvailable: true,
        restaurantId,
      });

      setForm({
        itemName: '',
        price: '',
        category: '',
      });

      loadMenu(restaurantId);
    } catch (err) {
      console.error('Add menu error:', err);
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
      <Container>
        <Typography
          variant="h4"
          fontWeight="bold"
          color="white"
          mb={3}
        >
          Menu Management
        </Typography>

        {/* FORM */}
        <Card sx={{ p: 2, mb: 4 }}>
          <CardContent>
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  label="Item Name"
                  value={form.itemName}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      itemName: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  label="Price"
                  type="number"
                  value={form.price}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      price: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  label="Category"
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value,
                    })
                  }
                />
              </Grid>
            </Grid>

            <Button
              variant="contained"
              sx={{ mt: 2 }}
              onClick={addItem}
              disabled={loading || !restaurantId}
            >
              {loading ? 'Loading...' : 'Add Item'}
            </Button>
          </CardContent>
        </Card>

        {/* MENU LIST */}
        <Grid container spacing={2}>
          {items.map((item) => (
            <Grid item xs={12} md={4} key={item.id}>
              <Card>
                <CardContent>
                  <Typography fontWeight="bold">
                    {item.itemName}
                  </Typography>

                  <Typography>
                    ₹{item.price}
                  </Typography>

                  <Typography color="text.secondary">
                    {item.category}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {!loading && items.length === 0 && (
          <Typography color="white" mt={3}>
            No menu items found
          </Typography>
        )}
      </Container>
    </Box>
  );
}