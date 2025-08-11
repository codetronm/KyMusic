import { Stack,Grid, Typography, Box, IconButton, Slider } from '@mui/material'
import React from 'react'
import {Trending, Playlists} from '../index'
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded';
import FastForwardRounded from '@mui/icons-material/FastForwardRounded';
import FastRewindRounded from '@mui/icons-material/FastRewindRounded';
import cloud from '../../assets/cloud.jpg'

const Player = () => {
	return (
		<Grid
  container
  spacing={3}
  sx={{
    width: "100%",
    mt: 2,
  }}
>

  <Grid item xs={12} md={7}>
    <Stack
      direction={{ xs: "column", md: "row" }}
      alignItems={{ xs: "center", md: "flex-start" }}
      spacing={3}
    >
      <Box
        sx={{
          width: { xs: "90%", md: "50%" },
          boxShadow: "0px 0px 20px rgba(0,0,0,0.5)",
          borderRadius: "15px",
          p: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Typography variant="h4" mb={2}>
          salom
        </Typography>

        <img
          style={{
            width: "100%",
            height: "auto",
            borderRadius: "15px",
            objectFit: "cover",
          }}
          src={cloud}
          alt=""
        />

        <Slider
          aria-label="time-indicator"
          min={0}
          step={1}
          sx={{
            color: "rgba(255, 255, 255, 0.87)",
            height: 4,
            mt: 2,
            "& .MuiSlider-thumb": {
              width: 8,
              height: 8,
            },
            "& .MuiSlider-rail": {
              opacity: 0.28,
            },
          }}
        />

        <Typography variant="h6" mt={1} textAlign="center">
          XXXTENTACION - <span>Hope (KyMusic-x-.com)</span>
        </Typography>

        <Box sx={{ mt: 2, display: "flex", justifyContent: "center", gap: 2 }}>
          <IconButton sx={{ color: "white" }}>
            <FastRewindRounded />
          </IconButton>
          <IconButton sx={{ color: "white" }}>
            <PlayArrowRounded />
          </IconButton>
          <IconButton sx={{ color: "white" }}>
            <FastForwardRounded />
          </IconButton>
        </Box>
      </Box>

      <Box
        sx={{
          width: { xs: "90%", md: "50%" },
          mt: { xs: 2, md: "100px" },
        }}
      >
        <Typography variant="h4" mb={2} mt={6}>
          Songs Text
        </Typography>
        <Typography
          variant="body1"
          component="div"
          sx={{ whiteSpace: "pre-line" }}
        >
          {`Okay, she keep cryin', she keep cryin' every single night
Day and night, on my mind, please don't kill the vibe
Oh no, I swear to God, I be in my mind
Swear I wanna die, yeah, when you cross my—
Said I wanna die, yuh, no, I'm not alright, yuh
I might start a riot, yuh, I'm so fuckin' tired, yuh
So what's up? What you say? Feelin' good, I'm feelin' great
Tired of the fuckin' hate, stackin' cheese all on my plate

--- Bridge ---
So outside my misery, I think I'll find
A way of envisioning a better life
For the rest of us, the rest of us
There's hope for the rest of us, the rest of us

--- Chorus ---
Okay, she keep cryin', she keep cryin' every single night
Day and night, on my mind, please don't kill the vibe
Oh no, I swear to God, I be in my mind
Swear I wanna die, yeah, when you cross my—
Said I wanna die, yuh, no, I'm not alright, yuh
I might start a riot, yuh, I'm so fuckin' tired, yuh
So what's up? What you say? Feelin' good, I'm feelin' great
Tired of the fuckin' hate, stackin' cheese all on my plate`}
        </Typography>
      </Box>
    </Stack>
  </Grid>

  <Grid item xs={12} md={5}>
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6}>
        <Trending />
      </Grid>
      <Grid item xs={12} sm={6}>
        <Playlists />
      </Grid>
    </Grid>
  </Grid>
</Grid>
	)
}

export default Player