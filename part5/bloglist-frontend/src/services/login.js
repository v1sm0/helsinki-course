import axios from 'axios'
const baseUrl = '/api/login'

const login = async credentials => {
  const response = await axios.post(baseUrl, credentials)
  return response.data
}

const logout = () => {
  window.localStorage.removeItem('user')
  delete axios.defaults.headers.common['Authorization']
}

const setToken = (token) => {
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
}

const getUser = () => {
  const user = window.localStorage.getItem('user')
  return user ? JSON.parse(user) : null
}

const setUser = (user) => {
  window.localStorage.setItem('user', JSON.stringify(user))
}

export default { login, setToken, logout, getUser, setUser }