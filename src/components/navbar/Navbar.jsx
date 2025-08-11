// src/components/Navbar.jsx
import React from "react";
import { AppBar, Toolbar, Box, Typography, InputBase, IconButton, Avatar, Stack } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LanguageIcon from "@mui/icons-material/Language";
import FitbitIcon from '@mui/icons-material/Fitbit';
import jasur from '../../assets/jasur.jpg'
import { Link } from 'react-router-dom'
import {SearchBarTwo} from '../index'

const Navbar = () => {
  return (
    <AppBar position="fixed" sx={{ backgroundColor: "#000", zIndex:1000 }}>
      <Toolbar sx={{ justifyContent: "space-between" }}>

        {/* Left Side */}
        <Box sx={{ display: {xs:"grid",md:"flex"}, alignItems: "center", gap: {xs:0,md:3} }}>
         <Link to={'/'}><FitbitIcon style={{ height: 40 , cursor:"pointer"}} /></Link> 
          <Link style={{textDecoration:"none"}} to={'/premium'}><Typography variant="body1" sx={{ color: "#fff", cursor: "pointer" }}>Premium</Typography></Link>
          <Link style={{textDecoration:"none"}} to={'/support'}><Typography variant="body1" sx={{ color: "#fff", cursor: "pointer" }}>Support</Typography></Link>
          <Link style={{textDecoration:"none"}} to={'/dowlond'}><Typography variant="body1" sx={{ color: "#fff", cursor: "pointer" }}>Download</Typography></Link>
        </Box>

        {/* Center - Empty */}
        <Box sx={{ flexGrow: 1 }} />

        {/* Right Side */}
        <Stack direction="row" spacing={2} alignItems="center">
          <SearchBarTwo />


        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
