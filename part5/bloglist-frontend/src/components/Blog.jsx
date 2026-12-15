import { Link } from 'react-router-dom'

const Blog = ({ blog }) => {
  const blogStyle = {
    listStyleType: 'none',
  }
  return (
    <div style={blogStyle} className="blog">
      <ul>
        <li><Link to={`/blogs/${blog.id}`}>{blog.title} {blog.author}</Link></li>
      </ul>
    </div>
  )
}

export default Blog
