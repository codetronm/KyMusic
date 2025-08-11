import { Box, IconButton, InputBase } from '@mui/material'
import React, {useState} from 'react'
import SearchIcon from "@mui/icons-material/Search";
import {useNavigate} from 'react-router-dom'

const SearchBarTwo = () => {
	const navigate = useNavigate()
	const [value, setValue] =useState('')
	const changeHandler = e => {
		e.preventDefault()
		if(value) {
			navigate(`/search/${value}`)
		}
	}
	return (
		<Box  component={"form"} onSubmit={changeHandler}
				sx={{
									backgroundColor: "#1f1f1f",
									px: 2,
									py: 0.5,
									borderRadius: "20px",
									display: "flex",
									alignItems: "center",
								}}
							>
								<InputBase
								onChange={e=> setValue(e.target.value)}
									placeholder="Search..."
									sx={{ color: "#fff", ml: 1 }}
								/>
								<IconButton size="small" sx={{ color: "#aaa" }}>
									<SearchIcon />
								</IconButton>
							</Box>				
	)
}

export default SearchBarTwo