import React from 'react'
import loginService from '../services/login'

export default function LoginForm({username, password, setUsername, setPassword, setUser, setErrorMessage}) {

  const handleLogin = async (event) => {
    event.preventDefault()
    try { 
      const user = await loginService.login({ username, password })
      loginService.setUser(user)
      loginService.setToken(user.token)
      setUser(user)
      setUsername('')
      setPassword('')
      setErrorMessage(null)
    } catch (error) {
      console.log('wrong credentials', error.response.data)
      setErrorMessage('Wrong credentials')
      setTimeout(() => {
        setErrorMessage(null)
      }, 5000)
    }
  }

  return (
    <div>
    <h2>Login</h2>
    <form onSubmit={handleLogin}>
      <div>
        <label>
          username
          <input
            type="text"
            value={username}
            onChange={({ target }) => setUsername(target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          password
          <input
            type="password"
            value={password}
            onChange={({ target }) => setPassword(target.value)}
          />
        </label>
      </div>
      <button type="submit">login</button>
    </form>
    </div>
  )
}
