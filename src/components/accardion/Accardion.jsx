import { Accordion, AccordionDetails, AccordionSummary, Box, IconButton, Typography } from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import ChecklistRtlIcon from '@mui/icons-material/ChecklistRtl';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import CropPortraitIcon from '@mui/icons-material/CropPortrait';
import DevicesIcon from '@mui/icons-material/Devices';
import React from 'react'

const Accardion = () => {
	
	const iformations = [
		{
			icon:<CreditCardIcon />,
			title:"Paymets&billings",
			text:"As we continue to grow our platform, we are updating our Premium prices so that we can keep innovating in changing market conditions. These updates will help us continue delivering value to fans."
		},
		{
			icon:<ChecklistRtlIcon />,
			title:"Manage your account",
			text:"If you don’t remember your email or username, go to password reset and enter possible email addresses you own. We will only send the reset email to a KyMusic registered email address."
		},
		{
			icon:<FormatAlignRightIcon />,
			title:"Premium plans",
			text:"With Premium Student, eligible college/university students get Premium at a discount for up to 4 years (you need to renew and reverify every 12 months)."
		},
		{
			icon:<CropPortraitIcon />,
			title:"In-app featured",
			text:"KyMusic includes explicit content because we offer it how the artist intends it to be heard."
		},
		{
			icon:<DevicesIcon />,
			title:"Devices&troubleshooting",
			text:"With KyMusic Connect, you can use one device to remotely control listening on another.To check if your device is compatible with KyMusic Connect"
		}
	]
	
	return (
		<Box width={{xs:"250px",md:"450px"}} marginTop={"60px"} marginLeft={"34%"}>
			{iformations.map(item =>(
				<Accordion disableGutters square sx={{marginTop:0,color:"white",backgroundColor:"#2b2a2aff",padding:"16px",}}>
			<AccordionSummary
			expandIcon={<ExpandMoreIcon sx={{color:"white"}} />}
			aria-controls='panel1-content'
			id='panel1-header'
			>
				<IconButton sx={{marginRight:"20px",color:"white"}}>{item.icon}</IconButton>
				<Typography component={"span"} marginTop={"10px"} >{item.title}</Typography>
			</AccordionSummary>
			<AccordionDetails color='white' sx={{padding:"16px",lineHeight:"1.6"}}>
				{item.text}
			</AccordionDetails>
		</Accordion>
			))}
		</Box>
	)
}

export default Accardion