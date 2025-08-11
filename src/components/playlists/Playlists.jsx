import { Box, Paper, Typography } from '@mui/material'
import React from 'react'
import playlist from '../../assets/playlist.jpg'
import playlistone from '../../assets/playlistone.jpg'
import playlisttwo from '../../assets/playlisttwo.jpg'
import playlistthree from '../../assets/playlistthree.jpg'
import { Link } from 'react-router-dom'


const Playlists = () => {
	const tracks = [
    { title: "Uzbek Pop Lists", img: playlist },
    { title: "Uzbek Classics", img: playlistone },
    { title: "Uzbek Dance", img: playlisttwo },
    { title: "Uzbek Rap", img: playlistthree },
  ];

  return (
   <Link to={'/player'} style={{textDecoration:"none"}}><Box sx={{ px: { xs: 2, md: 10 }, mt: 5,  cursor:"pointer"}}>
      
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

      
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 200px)" },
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
            <Typography
              sx={{
                mt: 2,
                fontSize: { xs: "16px", sm: "18px", md: "20px" },
                fontWeight: 500,
              }}
            >
              {track.title}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
    </Link> 
  );
}

export default Playlists