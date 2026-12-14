import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import blogService from './services/blogs'
import LoginForm from './components/LoginForm'
import BlogSubmit from './components/BlogSubmit'
import Notification from './components/Notification'
import loginService from './services/login'
import '../index.css'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)
  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs( blogs )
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
  }

  const handleBlogSubmit = async (event) => {
    event.preventDefault()
    try {
      const newBlog = await blogService.create(title, author, url)
      setTitle('')
      setAuthor('')
      setUrl('')
      setBlogs(blogs.concat(newBlog))
      setNotification({ type: 'success', message: 'Blog created successfully' })
      setTimeout(() => {
        setNotification(null)
      }, 5000)
    } catch (error) {
      console.log('error creating blog', error.response.data)
      setNotification({ type: 'error', message: error.response.data.error })
      setTimeout(() => {
        setNotification(null)
      }, 5000)
    }
  }
  return (
    <div>
      <Notification notification={notification} />
      {user ? (
        <>
          <h2>blogs</h2>
          <p>{user.name} logged in</p>
          <button onClick={handleLogout}>logout</button>
          {blogs.map(blog =>
            <Blog key={blog.id} blog={blog} />
          )}
          <BlogSubmit title={title} author={author} url={url} setTitle={setTitle} setAuthor={setAuthor} setUrl={setUrl} handleBlogSubmit={handleBlogSubmit} />
        </>
      ) : (
        <LoginForm username={username} password={password} setUsername={setUsername} setPassword={setPassword} setUser={setUser} setNotification={setNotification} />
      )}

    </div>
  )
}

export default App