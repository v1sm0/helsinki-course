import { useParams, useNavigate } from 'react-router-dom'

export default function BlogDetail({ blogs, updateBlog, deleteBlog, user }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const blog = blogs.find(blog => blog.id === id)

  const blogDetailStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    alignItems: 'start',
  }

  const buttonStyle = {
    backgroundColor: 'blue',
    color: 'white',
    padding: '10px',
    borderRadius: '5px',
  }

  if (!blog) {
    return <p>blog not found</p>
  }

  const isCreator = user && blog.user && user.username === blog.user.username

  const handleLike = () => {
    updateBlog(blog.id, {
      title: blog.title,
      author: blog.author,
      url: blog.url,
      likes: blog.likes + 1
    })
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      deleteBlog(blog.id)
      navigate('/')
    }
  }

  return (
    <div style={blogDetailStyle}>
      <h1>{blog.author} : {blog.title}</h1>
      <a href={blog.url}>{blog.url}</a>
      <p>
        likes: {blog.likes}
        {user && <button style={buttonStyle} onClick={handleLike}>like</button>}
      </p>
      <p>added by {blog.user ? blog.user.name : ''}</p>
      {isCreator && <button style={buttonStyle} onClick={handleDelete}>delete</button>}
    </div>
  )
}
