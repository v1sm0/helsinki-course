import { AppBar, Toolbar, Button, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

export default function NavBar({ user, handleLogout }) {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ marginRight: 2 }}>
          Blog List
        </Typography>
        <Button color="inherit" component={Link} to="/">
          blogs
        </Button>
        {user && (
          <Button color="inherit" component={Link} to="/create">
            new Blog
          </Button>
        )}
        <div style={{ flexGrow: 1 }} />
        {user
          ? (
            <Button color="inherit" onClick={handleLogout}>logout</Button>
          )
          : (
            <Button color="inherit" component={Link} to="/login">
              login
            </Button>
          )
        }
      </Toolbar>
    </AppBar>
  )
}
