import { Accordion, AccordionDetails, AccordionSummary, Box, Button, IconButton, Typography } from '@mui/material'
import React from 'react'
import {Searchbar,Accardion,Footer} from '../index'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const Support = () => {
	return (
		<Box
		width={"100%"}
		height={"90vh"}
		textAlign={"center"}
		>
			<Box marginTop={{xs:"120px",md:"100px"}}>
				<Typography marginRight={"20%"} color='#a5a3a3ff' variant='p' textAlign={"center"} fontSize={"20px"}>KyMusic Support</Typography>
				<Typography color='gary' variant='h1' fontSize={"40px"} marginRight={"15px"} marginTop={"20px"}>
					How can we help you?
				</Typography>
				<Typography variant='h4' fontSize={"20px"} marginRight={"18%"} marginTop={"50px"}>
					<a href="#" style={{color:"white",}}>Let's</a> for faster help
				</Typography>
				<Searchbar />
			</Box>
			<Accardion />
			<Box sx={{width:"100%",height:"60vh",marginRight:"10%",marginTop:"70px",backgroundColor:"#2b2a2aff"}}>
				<Typography variant='h3' sx={{fontSize:"35px",marginRight:"10%"}}>Quick Help</Typography>
				<Box sx={{marginRight:"150px",marginTop:"30px",boxShadow:"2rem"}}><a href="#">Can't Login KyMusic</a></Box>
				<Box sx={{marginRight:"155px",marginTop:"30px"}}><a href="#">Failed payment help</a></Box>
				<Box sx={{marginRight:"175px",marginTop:"30px"}}><a href="#">Charget too much</a></Box>
				<Box sx={{marginRight:"40px",marginTop:"30px"}}><a href="#">Invite or remove Family plan members</a></Box>
				<Box sx={{marginRight:"55px",marginTop:"30px"}}><a href="#">How to change your payment details</a></Box>
			</Box>
			<Box marginTop={"70px"} sx={{width:"100%",height:"20vh"}}>
				<Typography variant='h3' marginTop={"5px"}>Visit our Community</Typography>
				<Typography sx={{marginTop:"100px"}} variant='p' fontSize={"18px"}>Have questions? Find answers from our worldwide Community of expert fans!</Typography>
				
			</Box>
			<Button sx={{backgroundColor:"#806AAD",color:"white",width:{xs:"200px",md:"14%"},height:"8vh",borderRadius:"20px",marginTop:{xs:"60px",md:"20px"}}}>Go to Community</Button>
			<Footer />
		</Box>
	)
}

export default Support