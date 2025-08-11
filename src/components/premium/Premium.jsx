import React from 'react'
import {Card, Typography, CardContent,Button,CardActions, Stack, List, ListItem, Box} from '@mui/material'
import FitbitIcon from '@mui/icons-material/Fitbit';
import {Footer} from '../index'

const Premium = () => {
	//
	const informations = [
		{
			lezeged:"US$1 for 1 month",
			sentry:"Premium",
			title:"Indivuval",
			sui:"US$1 for 1 month",
			text:"US$5.49/month after",
			lists: {listone:"1 Premium account",listtwo:"Cancel anytime"},
			btn:"Try 1 month for Us$5.49"
		},
		{
			lezeged:"US$2.45 for 1 month",
			sentry:"Premium",
			title:"Student",
			sui:"US$2.45 for 1 month",
			text:"US$7.49/month after",
			lists: {listone:"1 verified Premium account",listtwo:"Cancel anytime"},
			btn:"Try 2.45 month for Us$7.49"
		},
		{
			lezeged:"US$3 for 1 month",
			sentry:"Premium",
			title:"Family",
			sui:"US$3 for 1 month",
			text:"US$9/month after",
			lists: {listone:"1 Premium account",listtwo:"Cancel anytime"},
			btn:"Try 1 month for Us$9"
		}
	]

	return (
		<Box>
			<Typography variant='h1' sx={{textAlign:"center",fontSize:"30px",marginTop:{xs:"120px",md:"65px"}}}>
				Premiums
			</Typography>
		<Stack
		direction={{xs:"flex", md:'row'}}
		justifyContent={'space-between'}
		alignItems={'center'}
		gap={3}
		margin={"40px"}
		>
			{informations.map(item => (
				<Card sx={{width:"50vh",height:"500px",marginTop:"30px",backgroundColor:"#292929ff",borderRadius:"20px"}}>
			<CardContent>
				<Typography sx={{marginRight:"100px",marginBottom:"50px", color:"white"}}>
					{item.lezeged}
				</Typography>
				<Typography sx={{color:"white",marginTop:"30px",marginLeft:"5px"}}>
					<FitbitIcon sx={{marginRight:"5px"}} />
					{item.sentry}
				</Typography>
				<Typography variant='h3' fontSize={"30px"} sx={{marginTop:"20px",color:"#806ADD"}}>
					{item.title}
				</Typography>
				<Typography variant='p' fontSize={"20px"} margin={"10px"} sx={{marginTop:"10px",color:"white"}}>
					{item.sui}
					<p color='gray' style={{fontSize:"17px",marginTop:"10px", color:"gray"}}>{item.text}</p>
				</Typography>
				<hr />
				<List sx={{marginLeft:"20px",color:"#806ADD"}}>
					<ul >
						<li style={{fontSize:"17px"}}>{item.lists.listone}</li>
					  <li style={{fontSize:"17px"}}>{item.lists.listtwo}</li>
					</ul>
				</List>
				<Button sx={{marginTop:"60px",marginLeft:"27px",backgroundColor:"white",borderRadius:"20px",color:"#806ADD"}}>{item.btn}</Button>
			</CardContent>
		</Card>
			))}
		</Stack>
		<Footer />
		</Box>
	)
}

export default Premium