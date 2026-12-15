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
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)
  const [isCreatingBlog, setIsCreatingBlog] = useState(false)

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

  const createBlog = async (blog) => {
    try {
      const newBlog = await blogService.create(blog.title, blog.author, blog.url)
      setBlogs(blogs.concat(newBlog))
      setIsCreatingBlog(false)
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
      setBlogs(blogs.map(b => b.id === id
        ? { ...updatedBlog, user: updatedBlog.user && updatedBlog.user.name ? updatedBlog.user : b.user }
        : b
      ))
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
      {user ? (
        <>
          <h2>blogs</h2>
          <div>
            <p>{user.name} logged in <br />
              <button onClick={handleLogout}>logout</button>
            </p>
          </div>
          {isCreatingBlog ? (
            <BlogSubmit createBlog={createBlog} setIsCreatingBlog={setIsCreatingBlog} />
          ) : (
            <>
              <button onClick={() => setIsCreatingBlog(true)}>create new blog</button>
              {blogs.sort((a, b) => b.likes - a.likes).map(blog => (
                <Blog key={blog.id} blog={blog} updateBlog={updateBlog} deleteBlog={deleteBlog} user={user} />
              ))}
            </>
          )}
        </>
      ) : (
        <LoginForm username={username} password={password} setUsername={setUsername} setPassword={setPassword} setUser={setUser} setNotification={setNotification} />
      )}

    </div>
  )
}

export default App