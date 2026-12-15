import { useState } from 'react'

const Blog = ({ blog, updateBlog, deleteBlog, user }) => {
  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }
  const buttonStyle = {
    marginLeft: 5
  }
  const contentStyle = {
    paddingLeft: 2
  }
  const titleStyle = {
    fontWeight: 'bold'
  }
  const [view, setView] = useState(false)

  const viewBlog = () => {
    setView(!view)
  }
  const likeBlog = () => {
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
    }
  }

  const showDelete = blog.user && user && blog.user.username === user.username

  return (
    <div style={blogStyle} className="blog">
      <div style={buttonStyle}>
        <span style={titleStyle}>{blog.title} {blog.author}</span>
        <button onClick={() => viewBlog()}>{view ? 'hide' : 'view'}</button>
      </div>
      {view && (
        <div style={contentStyle}>
          <p><strong>URL:</strong> {blog.url}</p>
          <p><strong>Likes:</strong> {blog.likes} <button onClick={() => likeBlog()}>like</button></p>
          {blog.user && <p>{blog.user.name}</p>}
          {showDelete && <button onClick={() => handleDelete()}>delete</button>}
        </div>
      )}
    </div>
  )
}

export default Blog