import { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  TextField,
  Typography,
} from '@mui/material';

import RestaurantIcon from '@mui/icons-material/Restaurant';

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const login = async () => {
    try {
      setLoading(true);

      // 1. LOGIN API
      const response = await api.post('/auth/login', {
        email,
        password,
      });

      const token = response.data.accessToken;

      localStorage.setItem('token', token);

      // 2. FETCH PROFILE (IMPORTANT)
      const profileRes = await api.get('/auth/profile', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const profile = profileRes.data;

      // 3. STORE USER CONTEXT
      localStorage.setItem(
        'user',
        JSON.stringify({
          id: profile.id,
          name: profile.name,
          email: profile.email,
        }),
      );

      localStorage.setItem(
        'restaurantId',
        profile.restaurant?.id,
      );

      // 4. NAVIGATE
      navigate('/dashboard');
    } catch (error) {
      alert('Invalid Email or Password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background:
          'linear-gradient(to right, #0f172a, #1e3a8a)',
      }}
    >
      <Container maxWidth="sm">
        <Card
          sx={{
            borderRadius: 4,
            boxShadow: 10,
            p: 2,
          }}
        >
          <CardContent>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <RestaurantIcon
                sx={{ fontSize: 70, color: '#1976d2' }}
              />

              <Typography variant="h4" fontWeight="bold">
                AI Restaurant Manager
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                Login to manage your restaurant
              </Typography>
            </Box>

            <TextField
              fullWidth
              label="Email"
              margin="normal"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              margin="normal"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <Button
              fullWidth
              variant="contained"
              size="large"
              disabled={loading}
              sx={{
                mt: 3,
                py: 1.5,
                borderRadius: 3,
              }}
              onClick={login}
            >
              {loading ? 'Logging in...' : 'Login'}
            </Button>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}