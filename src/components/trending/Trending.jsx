import { Box, Paper, Typography } from '@mui/material'
import React from 'react'
import {Link} from 'react-router-dom'
import sea from '../../assets/sea.jpg'
import seatwo from '../../assets/seatwo.jpg'
import cloud from '../../assets/cloud.jpg'
import cloudtwo from '../../assets/cloudtwo.jpg'

const Trending = () => {
	const tracks = [
    { title: "Yulduz", artist: "Laylo", img: sea },
    { title: "Olov", artist: "Jahongir", img: cloud },
    { title: "Sog'inch", artist: "Lola & Konsta", img: cloudtwo },
    { title: "Baxt", artist: "Dilnoz", img: seatwo },
  ];

  return (
    <Link to={'/player'} style={{textDecoration:"none"}}><Box sx={{ px: { xs: 2, md: 10 }, mt: 5, cursor:"pointer", }}>
      {/* Sarlavha */}
      <Typography
        variant="h2"
        sx={{
          fontSize: { xs: "20px", sm: "25px" },
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Trending Uzbek Tracks.
      </Typography>

      {/* Playlistlar */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(4, 200px)",
          },
          gap: 3,
        }}
      >
        {tracks.map((track, index) => (
          <Box key={index}>
            <Paper
              elevation={3}
              sx={{
                backgroundColor: "#101010",
                width: "100%",
                height: "150px",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <Box
                component="img"
                src={track.img}
                alt={track.title}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </Paper>

            {/* Track nomi */}
            <Typography
              sx={{
                mt: 2,
                fontSize: { xs: "16px", sm: "18px", md: "20px" },
                fontWeight: 500,
              }}
            >
              {track.title}
            </Typography>

            {/* Artist nomi */}
            <Typography sx={{ color: "gray", fontSize: "14px" }}>
              {track.artist}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
    </Link>
  );
}

export default Trending