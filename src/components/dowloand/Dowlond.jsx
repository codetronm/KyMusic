import { Box, Typography,Button,Paper } from '@mui/material'
import React from 'react'
import music from '../../assets/music.jpg'
import {Footer} from '../index'
import MicrosoftIcon from '@mui/icons-material/Microsoft';
import AppleIcon from '@mui/icons-material/Apple';
import ShopIcon from '@mui/icons-material/Shop';

const Dowlond = () => {
	return (
	<Box width="100%" height="auto">
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: { xs: "70vh", md: "90vh" },
          mt: "10px",
          backgroundColor: "white",
        }}
      >
        <Paper sx={{ backgroundColor: "#fff", height: "100%" }}>
          <img
            src={music}
            alt="music"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </Paper>

        <Typography
          variant="h2"
          sx={{
            position: "absolute",
            top: { xs: "40%", md: "50%" },
            left: "50%",
            transform: "translate(-50%, -50%)",
            color: "black",
            fontSize: { xs: "28px", md: "40px" },
            textAlign: "center",
            px: 2,
          }}
        >
          Download KyMusic
        </Typography>

        <Typography
          variant="h5"
          sx={{
            position: "absolute",
            top: { xs: "55%", md: "63%" },
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontSize: { xs: "16px", md: "20px" },
            textAlign: "center",
            px: 2,
            color: "black",
          }}
        >
          Play millions of songs and podcasts on your device.
        </Typography>

        <Typography
          sx={{
            position: "absolute",
            top: { xs: "70%", md: "73%" },
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontSize: { xs: "14px", md: "16px" },
            textAlign: "center",
            px: 2,
            color: "black",
          }}
        >
          Download directly from KyMusic
        </Typography>

        <Button
          sx={{
            position: "absolute",
            top: { xs: "80%", md: "80%" },
            left: "50%",
            transform: "translate(-50%, -50%)",
            color: "black",
            backgroundColor: "#806ADD",
            borderRadius: "15px",
            px: { xs: 3, md: 5 },
            py: { xs: 1, md: 1.5 },
            fontSize: { xs: "14px", md: "16px" },
            "&:hover": {
              backgroundColor: "#6b55c9",
            },
          }}
        >
          Download
        </Button>
      </Box>

      {/* Pastdagi App Store/Google Play bo'limi */}
      <Box sx={{ backgroundColor: "#fff", textAlign: "center", p: 3 }}>
        <Typography variant="h4" sx={{ mt: "40px", color: "#806ADD" }}>
          Download App
        </Typography>

        <Typography
          variant="h2"
          sx={{
            color: "black",
            fontSize: { xs: "20px", sm: "26px", md: "30px" },
            fontWeight: "bold",
            mt: "30px",
          }}
        >
          Listen on mobile and tablet, too
        </Typography>

        <Typography
          sx={{
            color: "black",
            mt: "20px",
            fontSize: { xs: "14px", md: "16px" },
            px: 2,
          }}
        >
          Using Spotify on your phone or tablet is free, easy, and fun.
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
            mt: "30px",
          }}
        >
          <Button sx={{ backgroundColor: "black", color: "white" }}>
            <AppleIcon /> App Store
          </Button>
          <Button sx={{ backgroundColor: "black", color: "white" }}>
            <ShopIcon /> Google Play
          </Button>
          <Button sx={{ backgroundColor: "black", color: "white" }}>
            <MicrosoftIcon /> Microsoft
          </Button>
        </Box>
      </Box>
			<Footer />
    </Box>
	)
}

export default Dowlond