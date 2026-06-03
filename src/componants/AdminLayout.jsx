import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import ListIcon from '@mui/icons-material/List'
import React, { useState } from 'react'
import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import DashboardIcon from '@mui/icons-material/Dashboard';
import { Outlet, useNavigate } from 'react-router-dom'

const AdminLayout = () => {
  const [isDrawerOpen, setisDrawerOpen] = useState(false)
  const navigate = useNavigate()
  
  let handleDrawerOpen = () => {
    console.log("Drawer Open Clicked")
    setisDrawerOpen(true)
  }
  let handleDrawerClose = () => {
    setisDrawerOpen(false)
  }
  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position='static'>
          <Toolbar>
            <IconButton
              onClick={() => { handleDrawerOpen() }}
              size='large'
              edge='start'
              color='inherit'
              aria-label='menu'
              sx={{ mr: 2 }}
            >
              <ListIcon />
            </IconButton>
            <Typography variant='h6' component="div" sx={{ flexGrow: 1 }}>
              Admin
            </Typography>
            <Button color='inherit'>Settings</Button>
          </Toolbar>
        </AppBar>
      </Box>
      <Box sx={{ flexGrow: 1 }}>
        <Outlet />
      </Box>
      <Drawer anchor='left' open={isDrawerOpen} onClose={handleDrawerClose}>
        <List>
          <ListItem >
            <ListItemIcon>
              <DashboardIcon />
            </ListItemIcon>
            <ListItemText>
              Dashboard
            </ListItemText>
          </ListItem>
          <ListItem >
            <ListItemText>
              Student
            </ListItemText>
          </ListItem>
          <ListItem >
            <ListItemText>
              Admission
            </ListItemText>
          </ListItem>
          <ListItem
            onClick={()=> navigate("/admin/departments")}>
            <ListItemText>
              Department
            </ListItemText>
          </ListItem>
          <ListItem>
            <ListItemText>
              Course
            </ListItemText>
          </ListItem>
          <ListItem >
            <ListItemText>
              Qualification
            </ListItemText>
          </ListItem>
          <ListItem >
            <ListItemText>
              Document
            </ListItemText>
          </ListItem>
          <ListItem>
            <ListItemText>
              Payment
            </ListItemText>
          </ListItem>
          <ListItem >
            <ListItemText>
              Saff User
            </ListItemText>
          </ListItem>
          <ListItem >
            <ListItemText>
              Report
            </ListItemText>
          </ListItem>
        </List>
      </Drawer>
    </>
  )
}

export default AdminLayout