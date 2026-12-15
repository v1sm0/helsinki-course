import { useNavigate } from 'react-router-dom'
import loginService from '../services/login'
import { Button, TextField } from '@mui/material'

export default function LoginForm({ username, password, setUsername, setPassword, setUser, setNotification }) {
  const navigate = useNavigate()

  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      const user = await loginService.login({ username, password })
      loginService.setUser(user)
      loginService.setToken(user.token)
      setUser(user)
      setUsername('')
      setPassword('')
      setNotification(null)
      navigate('/')
    } catch (error) {
      console.log('wrong credentials', error.response.data)
      setNotification({ type: 'error', message: error.response.data.error })
      setTimeout(() => {
        setNotification(null)
      }, 5000)
    }
  }

  const buttonStyle = {
    marginTop: 10
  }

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div>
          <TextField
            type="text"
            label="username"
            variant='standard'
            value={username}
            onChange={({ target }) => setUsername(target.value)}
          />
        </div>
        <div>
          <TextField
            type="password"
            label="password"
            variant='standard'
            value={password}
            onChange={({ target }) => setPassword(target.value)}
          />
        </div>
        <Button style={buttonStyle} variant="contained" type="submit">login</Button>
      </form>
    </div>
  )
}
