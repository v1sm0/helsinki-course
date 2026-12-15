import { Link } from 'react-router-dom'
import { Button, Card, CardContent, Typography } from '@mui/material'

const Blog = ({ blog }) => {
  const blogStyle = {
    listStyleType: 'none',
    margin: 10,
    padding: 10,
  }
  return (
    <div style={blogStyle} className="blog">
      <Card>
        <CardContent>
          <Typography variant="h6" component="div">
            <Link to={`/blogs/${blog.id}`}>{blog.title} {blog.author}</Link>
          </Typography>
        </CardContent>
      </Card>
    </div>
  )
}

export default Blog
