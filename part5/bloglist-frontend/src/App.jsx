import { useState, useEffect } from 'react'
import { Link, Routes, Route, useNavigate, Navigate } from 'react-router-dom'
import blogService from './services/blogs'
import LoginForm from './components/LoginForm'
import Notification from './components/Notification'
import loginService from './services/login'
import Blogs from './views/Blogs'
import BlogSubmit from './views/BlogSubmit'
import BlogDetail from './views/BlogDetail'
import '../index.css'

const byLikes = (blogs) => [...blogs].sort((a, b) => b.likes - a.likes)

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs(byLikes(blogs))
    )
  }, [])

  useEffect(() => {
    const loggedUser = loginService.getUser()
    if (loggedUser) {
      setUser(loggedUser)
      loginService.setToken(loggedUser.token)
    }
  }, [])

  const handleLogout = () => {
    loginService.logout()
    setUser(null)
    navigate('/')
  }

  const createBlog = async (blog) => {
    try {
      const newBlog = await blogService.create(blog.title, blog.author, blog.url)
      setBlogs(byLikes(blogs.concat(newBlog)))
      setNotification({ type: 'success', message: 'Blog created successfully' })
      setTimeout(() => {
        setNotification(null)
      }, 5000)
      return true
    } catch (error) {
      console.log('error creating blog', error.response.data)
      setNotification({ type: 'error', message: error.response.data.error })
      setTimeout(() => {
        setNotification(null)
      }, 5000)
      return false
    }
  }

  const updateBlog = async (id, blog) => {
    try {
      const updatedBlog = await blogService.update(id, blog)
      setBlogs(byLikes(blogs.map(b => b.id === id
        ? { ...updatedBlog, user: updatedBlog.user && updatedBlog.user.name ? updatedBlog.user : b.user }
        : b
      )))
    } catch (error) {
      console.log('error updating blog', error.response.data)
    }
  }

  const deleteBlog = async (id) => {
    try {
      await blogService.remove(id)
      setBlogs(blogs.filter(b => b.id !== id))
    } catch (error) {
      console.log('error deleting blog', error.response.data)
    }
  }

  return (
    <div>
      <Notification notification={notification} />
      <div>
        <Link style={{ marginRight: '10px' }} to="/">blogs</Link>
        {user && <Link style={{ marginRight: '10px' }} to="/create">new Blog</Link>}
        {user
          ? <span>{user.name} logged in <button onClick={handleLogout}>logout</button></span>
          : <Link to="/login">login</Link>
        }
      </div>
      <Routes>
        <Route path="/" element={<Blogs blogs={blogs} />} />
        <Route path="/blogs/:id" element={
          <BlogDetail blogs={blogs} updateBlog={updateBlog} deleteBlog={deleteBlog} user={user} />
        } />
        <Route path="/create" element={
          user
            ? <BlogSubmit createBlog={createBlog} onClose={() => navigate('/')} />
            : <Navigate to="/login" />
        } />
        <Route path="/login" element={
          user
            ? <Navigate to="/" />
            : <LoginForm username={username} password={password} setUsername={setUsername} setPassword={setPassword} setUser={setUser} setNotification={setNotification} />
        } />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  )
}

export default App
