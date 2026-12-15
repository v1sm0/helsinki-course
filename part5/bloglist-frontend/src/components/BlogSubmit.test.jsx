import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogSubmit from './BlogSubmit'

test('calls the event handler with the right details when a new blog is created', async () => {
  const createBlog = jest.fn()
  const user = userEvent.setup()

  render(<BlogSubmit createBlog={createBlog} setIsCreatingBlog={() => {}} />)

  const inputs = screen.getAllByRole('textbox')
  await user.type(inputs[0], 'Canonical string reduction')
  await user.type(inputs[1], 'Edsger W. Dijkstra')
  await user.type(inputs[2], 'https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html')
  await user.click(screen.getByText('Create'))

  expect(createBlog.mock.calls).toHaveLength(1)
  expect(createBlog.mock.calls[0][0]).toEqual({
    title: 'Canonical string reduction',
    author: 'Edsger W. Dijkstra',
    url: 'https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html'
  })
})
