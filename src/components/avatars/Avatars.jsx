import { Box, Typography } from '@mui/material'
import React from 'react'
import hero from '../../assets/hero.jpg'
import jasur from '../../assets/jasur.jpg'
import jasmina from '../../assets/jasmina.jpg'
import mirjalol from '../../assets/mirjalol.jpg'

const Avatars = () => {
	return (
		<Box sx={{backgroundColor: "#101010",cursor:"pointer"}}>
			<Typography variant='h2' fontSize={"25px"} marginLeft={"160px"} marginTop={"15px"}>Featured Uzbeks Artists.</Typography>
			<Box marginLeft={"160px"} display={{xs:"grid",md:"flex"}} flexDirection={"row"} gap={6}>
				<Box display={"flex"} flexDirection={"column"}>
					<img style={{width:"150px", marginTop:"25px", height:"150px", borderRadius:"100%"}} src={hero} alt="avatar" />
			<Typography variant='p' marginTop={"15px"} marginLeft={"45px"} fontSize={"20px"}>Munisa</Typography>
				</Box>
				<Box display={"flex"} flexDirection={"column"}>
					<img style={{width:"150px", marginTop:"25px", height:"150px", borderRadius:"100%"}} src={jasur} alt="avatar" />
			<Typography variant='p' marginTop={"15px"} marginLeft={"45px"} fontSize={"20px"}>Jasur</Typography>
				</Box>
				<Box display={"flex"} flexDirection={"column"}>
					<img style={{width:"150px", marginTop:"25px", height:"150px", borderRadius:"100%"}} src={mirjalol} alt="avatar" />
			<Typography variant='p' marginTop={"15px"} marginLeft={"45px"} fontSize={"20px"}>Mirjalol</Typography>
				</Box>
				<Box display={"flex"} flexDirection={"column"}>
					<img style={{width:"150px", marginTop:"25px", height:"150px", borderRadius:"100%"}} src={jasmina} alt="avatar" />
			<Typography variant='p' marginTop={"15px"} marginLeft={"45px"} fontSize={"20px"}>Jasmina</Typography>
				</Box>
			</Box>
		</Box>
	)
}

export default Avatars