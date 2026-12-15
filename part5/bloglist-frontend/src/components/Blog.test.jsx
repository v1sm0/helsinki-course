import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

const blog = {
  title: 'Component testing is done with react-testing-library',
  author: 'Edsger W. Dijkstra',
  url: 'https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html',
  likes: 12
}

test('renders title and author but does not render url or likes by default', () => {
  render(<Blog blog={blog} />)

  const title = screen.getByText('Component testing is done with react-testing-library', { exact: false })
  const author = screen.getByText('Edsger W. Dijkstra', { exact: false })
  expect(title).toBeDefined()
  expect(author).toBeDefined()

  const url = screen.queryByText('https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html')
  const likes = screen.queryByText('12')
  expect(url).toBeNull()
  expect(likes).toBeNull()
})

test('shows url and likes when the view button is clicked', async () => {
  render(<Blog blog={blog} />)

  const user = userEvent.setup()
  const button = screen.getByText('view')
  await user.click(button)

  const url = screen.getByText('https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html', { exact: false })
  const likes = screen.getByText('12', { exact: false })
  expect(url).toBeDefined()
  expect(likes).toBeDefined()
})

test('clicking the like button twice calls the event handler twice', async () => {
  const updateBlog = jest.fn()
  render(<Blog blog={blog} updateBlog={updateBlog} />)

  const user = userEvent.setup()
  const button = screen.getByText('view')
  await user.click(button)

  const likeButton = screen.getByText('like')
  await user.click(likeButton)
  await user.click(likeButton)

  expect(updateBlog.mock.calls).toHaveLength(2)
})