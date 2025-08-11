import React from 'react'
import {Hero,Avatars, Trending,Playlists, Footer} from '../index'
import { Box } from '@mui/material'

const Section = () => {
	return (
		<Box>
			<Box>
				<Hero />
				<Avatars />
				<Trending />
				<Playlists />
				<Footer />
			</Box>
		</Box>
	)
}

export default Section