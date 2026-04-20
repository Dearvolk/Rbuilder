import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import {Link} from 'react-router-dom';
import { Tooltip } from '@mui/material';



function Header() {
    const intro= "At rBuilder, we understand that a great career starts with a great resume. Our mission is to simplify the resume creation process for students, job seekers, and professionals by providing an intuitive and user-friendly tool that helps you craft personalized, visually appealing, and ATS-friendly resumes — without the need for design or formatting skills."
  return (
     <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{backgroundColor:"purple"}}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            {/* <MenuIcon /> */}
            {/* {icon} */}
            <img width={'40px'}  alt='' src="https://th.bing.com/th/id/OIP.NrA-9OYRjZYkik9c_KThuAHaHa?w=178&h=188&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            <Link to={'/'} className='text-light text-decoration-none'>RBuilder</Link>
          </Typography>
         <Tooltip title={intro}> <Button color="inherit">About us</Button></Tooltip>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header