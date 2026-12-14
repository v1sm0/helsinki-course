import React from 'react'

export default function BlogSubmit({ title, author, url, setTitle, setAuthor, setUrl, handleBlogSubmit }) {

    return (
    <div>
      <h2>Create new blog</h2>
      <form onSubmit={handleBlogSubmit}>
        <div>Title</div>
        <input type="text" value={title} onChange={(event) => setTitle(event.target.value)} />
        <div>Author</div>
        <input type="text" value={author} onChange={(event) => setAuthor(event.target.value)} />
        <div>Url</div>
        <input type="text" value={url} onChange={(event) => setUrl(event.target.value)} />
        <button type="submit">Create</button>
      </form>
    </div>
  )
}
