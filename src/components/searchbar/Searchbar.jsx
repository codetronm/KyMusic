import { Box, IconButton, InputBase, Paper } from '@mui/material'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SearchIcon from '@mui/icons-material/Search';

const Searchbar = () => {
	return (
		<Box
		sx={{
			textAlign:"center",
			marginLeft:"34%",
			marginTop:"20px",
			height:"8vh",
			width:{xs:"200px",md:"400px"},
			backgroundColor: "white",
			px: 2,
			py: 0.5,
			border:"0",
			display: "flex",
			alignItems: "center",
		}}
		>
			<IconButton size="small" sx={{ color: "black" }}>
				<SearchIcon />
				</IconButton>
			<InputBase
			placeholder="Search..."
			sx={{ color: "black", ml: 1, width:{xs:"200px",md: "300px"} }}
			/>
			
				</Box>
	)
}

export default Searchbar