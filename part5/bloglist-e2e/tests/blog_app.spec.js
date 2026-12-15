const { test, expect, beforeEach, describe } = require('@playwright/test')

const createBlog = async (page, title, author, url) => {
  await page.getByRole('link', { name: 'new Blog' }).click()
  await page.getByLabel('Title').fill(title)
  await page.getByLabel('Author').fill(author)
  await page.getByLabel('Url').fill(url)
  await page.getByRole('button', { name: 'Create' }).click()
  await expect(page.getByRole('link', { name: `${title} ${author}` })).toBeVisible()
}

const openBlog = async (page, title) => {
  await page.getByRole('link', { name: title }).click()
}

const login = async (page, username, password) => {
  await page.getByRole('link', { name: 'login' }).click()
  await page.getByLabel('username').fill(username)
  await page.getByLabel('password').fill(password)
  await page.getByRole('button', { name: 'login' }).click()
}

const likeBlog = async (page, title, times) => {
  await openBlog(page, title)

  for (let likes = 1; likes <= times; likes++) {
    await page.getByRole('button', { name: 'like' }).click()
    await expect(page.getByText(new RegExp(`likes: ${likes}(?!\\d)`))).toBeVisible()
  }

  await page.getByRole('link', { name: 'blogs' }).click()
}

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset')
    await request.post('http://localhost:3003/api/users', {
      data: {
        name: 'Matti Luukkainen',
        username: 'mluukkai',
        password: 'salainen'
      }
    })
    await page.goto('http://localhost:5173')
  })

  test('blog list is shown and the login form is at /login', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'blogs' })).toBeVisible()
    await page.getByRole('link', { name: 'login' }).click()
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
    await expect(page.getByLabel('username')).toBeVisible()
    await expect(page.getByLabel('password')).toBeVisible()
    await expect(page.getByRole('button', { name: 'login' })).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await login(page, 'mluukkai', 'salainen')

      await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible()
      await expect(page.getByRole('heading', { name: 'blogs' })).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await login(page, 'mluukkai', 'wrong')

      await expect(page.getByText('invalid username or password')).toBeVisible()
      await expect(page.getByText('Matti Luukkainen logged in')).not.toBeVisible()
    })
  })
  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await login(page, 'mluukkai', 'salainen')
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(
        page,
        'Canonical string reduction',
        'Edsger W. Dijkstra',
        'https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html'
      )

      await expect(page.getByRole('link', { name: 'Canonical string reduction Edsger W. Dijkstra' })).toBeVisible()
    })

    describe('and a blog exists', () => {
      beforeEach(async ({ page }) => {
        await createBlog(
          page,
          'Canonical string reduction',
          'Edsger W. Dijkstra',
          'https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html'
        )
        await openBlog(page, 'Canonical string reduction')
      })

      test('a blog can be liked', async ({ page }) => {
        await page.getByRole('button', { name: 'like' }).click()
        await expect(page.getByText(/likes: 1(?!\d)/)).toBeVisible()
      })

      test('the user who created a blog can delete it', async ({ page }) => {
        page.once('dialog', dialog => dialog.accept())
        await page.getByRole('button', { name: 'delete' }).click()
        await expect(page.getByText('Canonical string reduction')).not.toBeVisible()
      })

      test('another user can open the blog', async ({ page, request }) => {
        await request.post('http://localhost:3003/api/users', {
          data: {
            name: 'Arto Hellas',
            username: 'hellas',
            password: 'secret'
          }
        })

        await expect(page.getByRole('button', { name: 'delete' })).toBeVisible()

        await page.getByRole('button', { name: 'logout' }).click()
        await login(page, 'hellas', 'secret')

        await expect(page.getByText('Arto Hellas logged in')).toBeVisible()
        await openBlog(page, 'Canonical string reduction')
        await expect(page.getByRole('heading', { name: 'Edsger W. Dijkstra : Canonical string reduction' })).toBeVisible()
        await expect(page.getByRole('button', { name: 'like' })).toBeVisible()
        await expect(page.getByRole('button', { name: 'delete' })).not.toBeVisible()
      })
    })

    test('blogs are arranged by likes, most likes first', async ({ page }) => {
      await createBlog(page, 'Least liked blog', 'Author A', 'http://example.com/least')
      await createBlog(page, 'Most liked blog', 'Author B', 'http://example.com/most')
      await createBlog(page, 'Middle liked blog', 'Author C', 'http://example.com/middle')

      const blogs = page.locator('.blog')
      await expect(blogs.nth(0)).toContainText('Least liked blog')
      await expect(blogs.nth(1)).toContainText('Most liked blog')
      await expect(blogs.nth(2)).toContainText('Middle liked blog')

      await likeBlog(page, 'Middle liked blog', 1)

      await expect(blogs.nth(0)).toContainText('Middle liked blog')
      await expect(blogs.nth(1)).toContainText('Least liked blog')
      await expect(blogs.nth(2)).toContainText('Most liked blog')

      await likeBlog(page, 'Most liked blog', 3)
      await likeBlog(page, 'Least liked blog', 1)

      await expect(blogs.nth(0)).toContainText('Most liked blog')
      await expect(blogs.nth(1)).toContainText('Middle liked blog')
      await expect(blogs.nth(2)).toContainText('Least liked blog')
    })
  })
})
