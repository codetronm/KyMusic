import sea from '../../assets/sea.jpg'
import seatwo from '../../assets/seatwo.jpg'
import cloud from '../../assets/cloud.jpg'
import cloudtwo from '../../assets/cloudtwo.jpg'
import playlist from '../../assets/playlist.jpg'
import playlistone from '../../assets/playlistone.jpg'
import playlisttwo from '../../assets/playlisttwo.jpg'
import playlistthree from '../../assets/playlistthree.jpg'
import React from "react";
import { Box, Typography, Paper } from "@mui/material";
import { Link, useParams } from "react-router-dom";

const tracks = [
  { id: 1, title: "Yulduz", artist: "Laylo", img: sea },
  { id: 2, title: "Olov", artist: "Jahongir", img: cloud },
  { id: 3, title: "Sog'inch", artist: "Lola & Konsta", img:cloudtwo },
  { id: 4, title: "Baxt", artist: "Dilnoz", img: seatwo },
  { id: 5, title: "Uzbek Pop Lists", artist: "Various", img: playlist },
  { id: 6, title: "Uzbek Rap", artist: "Various", img: playlistthree }
];

const Search = () => {
  const { value } = useParams();

  // Kiritilgan qidiruvga mos filter
  const filteredTracks = tracks.filter(
    (track) =>
      track.title.toLowerCase().includes(value.toLowerCase()) ||
      track.artist.toLowerCase().includes(value.toLowerCase())
  );

  return (
    <Link to={'/player'} style={{textDecoration:"none"}}><Box sx={{ p: { xs: 2, md: 4 } }}>
      <Typography
        variant="h4"
        sx={{
          fontSize: { xs: "20px", md: "28px" },
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Search results for: "{value}"
      </Typography>

      {filteredTracks.length === 0 ? (
        <Typography sx={{ color: "gray" }}>No results found.</Typography>
      ) : (
        <Box
          display="grid"
          gridTemplateColumns={{
            xs: "repeat(2, 1fr)",
            sm: "repeat(3, 1fr)",
            md: "repeat(4, 1fr)",
          }}
          gap={3}
        >
          {filteredTracks.map((track) => (
            <Box key={track.id}>
              <Paper
                elevation={3}
                sx={{
                  backgroundColor: "#101010",
                  width: "100%",
                  height: "150px",
                }}
              >
                <img
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "10px",
                    objectFit: "cover",
                  }}
                  src={track.img}
                  alt={track.title}
                />
              </Paper>
              <Typography
                sx={{ mt: 1, fontSize: "16px", fontWeight: 500 }}
              >
                {track.title}
              </Typography>
              <Typography sx={{ color: "gray", fontSize: "14px" }}>
                {track.artist}
              </Typography>
            </Box>
          ))}
        </Box>
      )}
    </Box>
    </Link>
  );
};

export default Search;
