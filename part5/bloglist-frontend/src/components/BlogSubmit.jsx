import React, { useState } from 'react'

export default function BlogSubmit({ createBlog, setIsCreatingBlog }) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    const created = await createBlog({ title, author, url })
    if (created) {
      setTitle('')
      setAuthor('')
      setUrl('')
    }
  }

  const handleCancel = () => {
    setIsCreatingBlog(false)
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <div>
      <h2>Create new blog</h2>
      <form onSubmit={handleSubmit}>
        <div>Title</div>
        <input type="text" value={title} onChange={(event) => setTitle(event.target.value)} />
        <div>Author</div>
        <input type="text" value={author} onChange={(event) => setAuthor(event.target.value)} />
        <div>Url</div>
        <input type="text" value={url} onChange={(event) => setUrl(event.target.value)} />
        <button type="submit">Create</button>
        <button type="button" onClick={handleCancel}>Cancel</button>
      </form>
    </div>
  )
}
