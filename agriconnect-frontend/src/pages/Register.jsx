import React, { useState } from 'react';
import { Container, Box, Typography, TextField, Button, Paper, Alert, MenuItem } from '@mui/material';
import authService from '../services/authService';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'FARMER', farmerDetails: '', expertDetails: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await authService.register(formData.name, formData.email, formData.password, formData.role, formData.farmerDetails, formData.expertDetails);
      navigate('/login');
    } catch (err) {
      setError(err?.response?.data?.error || 'Registration failed. Email might already exist.');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>
      <Paper className="glass-panel" sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom align="center" fontWeight="bold">
          Join AgriConnect
        </Typography>
        <Typography variant="body1" align="center" color="textSecondary" mb={3}>
          Create an account to get started
        </Typography>
        
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth label="Full Name" variant="outlined" margin="normal"
            value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
          <TextField
            fullWidth label="Email" type="email" variant="outlined" margin="normal"
            value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
          <TextField
            fullWidth label="Password" type="password" variant="outlined" margin="normal"
            value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
          />
          <TextField
            fullWidth select label="Role" variant="outlined" margin="normal"
            value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})}
          >
            <MenuItem value="FARMER">Farmer</MenuItem>
            <MenuItem value="EXPERT">Agricultural Expert</MenuItem>
            <MenuItem value="ALUMNI">Alumni</MenuItem>
            <MenuItem value="VENDOR">Vendor/Supplier</MenuItem>
            <MenuItem value="PUBLIC">Public User</MenuItem>
          </TextField>

          {formData.role === 'FARMER' && (
            <TextField
              fullWidth label="Farmer Details (Optional)" variant="outlined" margin="normal"
              value={formData.farmerDetails} onChange={(e) => setFormData({...formData, farmerDetails: e.target.value})}
            />
          )}

          {formData.role === 'EXPERT' && (
            <TextField
              fullWidth label="Expert Details (Optional)" variant="outlined" margin="normal"
              value={formData.expertDetails} onChange={(e) => setFormData({...formData, expertDetails: e.target.value})}
            />
          )}

          <Button type="submit" fullWidth variant="contained" size="large" sx={{ mt: 3, mb: 2, bgcolor: '#0984e3', '&:hover': { bgcolor: '#74b9ff' } }}>
            Sign Up
          </Button>
          <Box textAlign="center">
            <Typography variant="body2">
              Already have an account? <Link to="/login" style={{ color: '#00b894' }}>Sign In</Link>
            </Typography>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};

export default Register;
