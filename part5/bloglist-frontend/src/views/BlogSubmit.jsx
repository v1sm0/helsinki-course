import { useState } from 'react'
import { Input, Button, TextField } from '@mui/material'

export default function BlogSubmit({ createBlog, onClose }) {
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
      onClose()
    }
  }

  const handleCancel = () => {
    onClose()
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    alignItems: 'start',
  }

  return (
    <div className="formDiv">
      <h2>Create new blog</h2>
      <form style={formStyle} onSubmit={handleSubmit}>
        <TextField label="title" value={title} onChange={(event) => setTitle(event.target.value)} />
        <TextField label="author" value={author} onChange={(event) => setAuthor(event.target.value)} />
        <TextField label="url" value={url} onChange={(event) => setUrl(event.target.value)} />
        <Button variant="contained" label="create" type="submit">Create</Button>
        <Button variant="contained" label="cancel" type="button" onClick={handleCancel}>Cancel</Button>
      </form>
    </div>
  )
}
