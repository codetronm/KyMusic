import React from 'react';
import { Box, Container, Typography, Grid, Link } from '@mui/material';

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: 'black',
        color: '#fff',
        py: 5,
        mt: 10,
        borderTop: '1px solid #333',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom>
              🎵 KyMusic
            </Typography>
            <Typography variant="body2">
              Enjoy endless music, anytime, anywhere.
            </Typography>
          </Grid>

          <Grid item xs={6} md={4}>
            <Typography variant="h6" gutterBottom>
              Quick Links
            </Typography>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li>
                <Link href="#" color="inherit" underline="hover">Home</Link>
              </li>
              <li>
                <Link href="#" color="inherit" underline="hover">About</Link>
              </li>
              <li>
                <Link href="#" color="inherit" underline="hover">Contact</Link>
              </li>
              <li>
                <Link href="#" color="inherit" underline="hover">Premium</Link>
              </li>
            </ul>
          </Grid>

          <Grid item xs={6} md={4}>
            <Typography variant="h6" gutterBottom>
              Contact
            </Typography>
            <Typography variant="body2">Email: info@mymusic.com</Typography>
            <Typography variant="body2">Phone: +998 90 123 45 67</Typography>
          </Grid>
        </Grid>

        <Box textAlign="center" pt={4}>
          <Typography variant="body2" color="gray">
            © {new Date().getFullYear()} KyMusic. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;