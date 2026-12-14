import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import blogService from './services/blogs'
import LoginForm from './components/LoginForm'
import BlogSubmit from './components/BlogSubmit'
import loginService from './services/login'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const [user, setUser] = useState(null)
  const [successMessage, setSuccessMessage] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)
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
      setSuccessMessage('Blog created successfully')
      setTimeout(() => {
        setSuccessMessage(null)
      }, 5000)
    } catch (error) {
      console.log('error creating blog', error.response.data)
      setErrorMessage('Error creating blog')
      setTimeout(() => {
        setErrorMessage(null)
      }, 5000)
    }
  }
  return (
    <div>
      {successMessage && <div style={{ color: 'green' }}>{successMessage}</div>}
      {errorMessage && <div style={{ color: 'red' }}>{errorMessage}</div>}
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
        <LoginForm username={username} password={password} setUsername={setUsername} setPassword={setPassword} setUser={setUser} setErrorMessage={setErrorMessage} />
      )}

    </div>
  )
}

export default App