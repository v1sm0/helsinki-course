import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Blog from './Blog'

const blog = {
  id: '1',
  title: 'Component testing is done with react-testing-library',
  author: 'Edsger W. Dijkstra',
  url: 'https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html',
  likes: 12
}

test('renders the title and author as a link and does not show the url or likes', () => {
  render(
    <MemoryRouter>
      <Blog blog={blog} />
    </MemoryRouter>
  )

  const link = screen.getByRole('link', { name: 'Component testing is done with react-testing-library Edsger W. Dijkstra' })
  expect(link).toHaveAttribute('href', '/blogs/1')

  const url = screen.queryByText(blog.url)
  const likes = screen.queryByText('12')
  expect(url).toBeNull()
  expect(likes).toBeNull()
})
