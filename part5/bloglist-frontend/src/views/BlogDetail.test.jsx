import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import BlogDetail from './BlogDetail'

const blog = {
  id: '1',
  title: 'Component testing is done with react-testing-library',
  author: 'Edsger W. Dijkstra',
  url: 'https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html',
  likes: 12,
  user: { username: 'mluukkai', name: 'Matti Luukkainen' }
}

const renderDetail = (user) => render(
  <MemoryRouter initialEntries={['/blogs/1']}>
    <Routes>
      <Route path="/blogs/:id" element={<BlogDetail blogs={[blog]} user={user} updateBlog={user && user.updateBlog} deleteBlog={() => {}} />} />
    </Routes>
  </MemoryRouter>
)

test('shows the blog information and likes without buttons when the user is not logged in', () => {
  renderDetail(null)

  expect(screen.getByRole('heading', { name: 'Edsger W. Dijkstra : Component testing is done with react-testing-library' })).toBeDefined()
  expect(screen.getByText(blog.url)).toBeDefined()
  expect(screen.getByText('likes: 12', { exact: false })).toBeDefined()
  expect(screen.getByText('added by Matti Luukkainen', { exact: false })).toBeDefined()
  expect(screen.queryByRole('button', { name: 'like' })).toBeNull()
  expect(screen.queryByRole('button', { name: 'delete' })).toBeNull()
})

test('shows only the like button to a logged-in user who did not create the blog', () => {
  renderDetail({ username: 'hellas', name: 'Arto Hellas' })

  expect(screen.getByRole('button', { name: 'like' })).toBeDefined()
  expect(screen.queryByRole('button', { name: 'delete' })).toBeNull()
})

test('shows the like and delete buttons to the creator', () => {
  renderDetail({ username: 'mluukkai', name: 'Matti Luukkainen' })

  expect(screen.getByRole('button', { name: 'like' })).toBeDefined()
  expect(screen.getByRole('button', { name: 'delete' })).toBeDefined()
})

test('clicking the like button twice calls the event handler twice', async () => {
  const updateBlog = jest.fn()
  render(
    <MemoryRouter initialEntries={['/blogs/1']}>
      <Routes>
        <Route path="/blogs/:id" element={
          <BlogDetail blogs={[blog]} user={{ username: 'mluukkai', name: 'Matti Luukkainen' }} updateBlog={updateBlog} deleteBlog={() => {}} />
        } />
      </Routes>
    </MemoryRouter>
  )

  const user = userEvent.setup()
  const likeButton = screen.getByRole('button', { name: 'like' })
  await user.click(likeButton)
  await user.click(likeButton)

  expect(updateBlog.mock.calls).toHaveLength(2)
  expect(updateBlog.mock.calls[0][0]).toBe('1')
  expect(updateBlog.mock.calls[0][1].likes).toBe(13)
})
