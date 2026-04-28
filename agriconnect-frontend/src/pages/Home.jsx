import React from 'react';
import { Box, Typography, Button, Container, Grid, Paper } from '@mui/material';
import { Link } from 'react-router-dom';
import { Leaf, Users, Sprout } from 'lucide-react';

const Home = () => {
  return (
    <Box>
      {/* Hero Section */}
      <Box className="hero-bg" sx={{ py: 12, textAlign: 'center', position: 'relative' }}>
        <Container sx={{ position: 'relative', zIndex: 1 }}>
          <Typography variant="h2" fontWeight="900" gutterBottom className="gradient-text">
            Empowering the Future of Farming
          </Typography>
          <Typography variant="h5" color="textSecondary" sx={{ mb: 4, maxWidth: '800px', mx: 'auto' }}>
            Connect with agricultural experts, discover government schemes, and grow your farming potential.
          </Typography>
          <Button variant="contained" size="large" component={Link} to="/register" sx={{ bgcolor: '#00b894', px: 4, py: 1.5, borderRadius: '30px', fontSize: '1.2rem' }}>
            Get Started Free
          </Button>
        </Container>
      </Box>

      {/* Features Section */}
      <Container sx={{ py: 8 }}>
        <Typography variant="h3" align="center" fontWeight="bold" sx={{ mb: 6 }}>Why AgriConnect?</Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Paper className="card-hover glass-panel" sx={{ p: 4, textAlign: 'center', height: '100%' }}>
              <Users size={48} color="#0984e3" style={{ marginBottom: '16px' }} />
              <Typography variant="h5" fontWeight="bold" gutterBottom>Expert Advice</Typography>
              <Typography color="textSecondary">Ask questions and get verified answers directly from agricultural scientists and experts.</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper className="card-hover glass-panel" sx={{ p: 4, textAlign: 'center', height: '100%' }}>
              <Sprout size={48} color="#00b894" style={{ marginBottom: '16px' }} />
              <Typography variant="h5" fontWeight="bold" gutterBottom>Modern Tech</Typography>
              <Typography color="textSecondary">Learn about the latest innovations, crop patterns, and sustainable practices.</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper className="card-hover glass-panel" sx={{ p: 4, textAlign: 'center', height: '100%' }}>
              <Leaf size={48} color="#fdcb6e" style={{ marginBottom: '16px' }} />
              <Typography variant="h5" fontWeight="bold" gutterBottom>Gov Schemes</Typography>
              <Typography color="textSecondary">Stay updated with beneficial government schemes directly targeted for you.</Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Home;
