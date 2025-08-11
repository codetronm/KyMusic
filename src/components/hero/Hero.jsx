import React from 'react'
import herotwo from '../../assets/herotwo.jpg'
import { Box, Button, Paper, Typography } from '@mui/material'

const Hero = () => {
	return (
		<Box sx={{ backgroundColor: "#101010", py: { xs: 5, md: 8 } }}>
      <Paper
        sx={{
          backgroundColor: "#101010",
          boxShadow: "none",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          justifyContent: "center",
          gap: { xs: 3, md: 6 },
          px: { xs: 2, md: 6 },
        }}
      >
        {/* Rasm */}
        <Box
          component="img"
          src={herotwo}
          alt="herooo"
          sx={{
            width: { xs: "100%", sm: "80%", md: "50%" },
            height: { xs: "auto", md: "90vh" },
            borderRadius: "20px",
            objectFit: "cover",
          }}
        />

        {/* Matnlar */}
        <Box
          sx={{
            color: "white",
            textAlign: { xs: "center", md: "left" },
            maxWidth: { xs: "100%", md: "40%" },
          }}
        >
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "28px", sm: "36px", md: "40px" },
              fontWeight: "bold",
              mb: 2,
            }}
          >
            Music For Everyone
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "14px", sm: "16px", md: "18px" },
              mb: 3,
              color: "#ccc",
            }}
          >
            Millions of songs. No credit card needed.
          </Typography>

          <Button
            sx={{
              backgroundColor: "#200F88",
              color: "white",
              px: { xs: 3, md: 4 },
              py: 1,
              fontSize: { xs: "14px", md: "16px" },
              borderRadius: "8px",
              "&:hover": {
                backgroundColor: "#1a0d6e",
              },
            }}
          >
            Get KyMusic Started
          </Button>
        </Box>
      </Paper>
    </Box>

	)
}

export default Hero