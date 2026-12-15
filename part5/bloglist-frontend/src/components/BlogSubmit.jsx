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
        <label>Title
          <input label="title" type="text" value={title} onChange={(event) => setTitle(event.target.value)} />
        </label>
        <label>Author
          <input label="author" type="text" value={author} onChange={(event) => setAuthor(event.target.value)} />
        </label>
        <label>Url
          <input label="url" type="text" value={url} onChange={(event) => setUrl(event.target.value)} />
        </label>
        <button label="create" type="submit">Create</button>
        <button label="cancel" type="button" onClick={handleCancel}>Cancel</button>
      </form>
    </div>
  )
}
