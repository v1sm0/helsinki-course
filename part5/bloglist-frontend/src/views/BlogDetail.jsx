import { useParams, useNavigate } from 'react-router-dom'
import { Button, Card, CardContent, Typography } from '@mui/material'

export default function BlogDetail({ blogs, updateBlog, deleteBlog, user }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const blog = blogs.find(blog => blog.id === id)

  const blogDetailStyle = {
    margin: 10,
    padding: 10,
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
  const buttonStyle = {
    margin: 10,
    padding: 2,
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      deleteBlog(blog.id)
      navigate('/')
    }
  }

  return (
    <div style={blogDetailStyle}>
      <Card>
        <CardContent>
          <Typography variant="h6" component="h1">{blog.title}</Typography>
          <Typography variant="subtitle1" >by {blog.author}</Typography>
          <Typography variant="body1" component="a" href={blog.url}>{blog.url}</Typography>
          <Typography variant="body1">
            likes: {blog.likes}
            {user && <Button style={buttonStyle} variant="contained" size="small" color="primary" onClick={handleLike}>like</Button>}
            {isCreator && <Button style={buttonStyle} variant="outlined" size="small" color="secondary" onClick={handleDelete}>delete</Button>}
          </Typography>
          { user && blog.user && <Typography variant="body1">added by {blog.user.name}</Typography>}
        </CardContent>
      </Card>
    </div>
  )
}
