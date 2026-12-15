const { test, expect, beforeEach, describe } = require('@playwright/test')

const createBlog = async (page, title, author, url) => {
  await page.getByRole('button', { name: 'create new blog' }).click()
  await page.getByLabel('Title').fill(title)
  await page.getByLabel('Author').fill(author)
  await page.getByLabel('Url').fill(url)
  await page.getByRole('button', { name: 'Create' }).click()
}

const likeBlog = async (page, title, times) => {
  const blog = page.locator('.blog').filter({ hasText: title })
  await blog.getByRole('button', { name: 'view' }).click()

  for (let likes = 1; likes <= times; likes++) {
    await blog.getByRole('button', { name: 'like' }).click()
    await expect(blog.getByText(`Likes: ${likes}`)).toBeVisible()
  }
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

  test('Login form is shown', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
    await expect(page.getByLabel('username')).toBeVisible()
    await expect(page.getByLabel('password')).toBeVisible()
    await expect(page.getByRole('button', { name: 'login' })).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await page.getByLabel('username').fill('mluukkai')
      await page.getByLabel('password').fill('salainen')
      await page.getByRole('button', { name: 'login' }).click()

      await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await page.getByLabel('username').fill('mluukkai')
      await page.getByLabel('password').fill('wrong')
      await page.getByRole('button', { name: 'login' }).click()

      await expect(page.getByText('invalid username or password')).toBeVisible()
      await expect(page.getByText('Matti Luukkainen logged in')).not.toBeVisible()
    })
  })
  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await page.getByLabel('username').fill('mluukkai')
      await page.getByLabel('password').fill('salainen')
      await page.getByRole('button', { name: 'login' }).click()
    })

    test('a new blog can be created', async ({ page }) => {
      await page.getByRole('button', { name: 'create new blog' }).click()
      await page.getByLabel('Title').fill('Canonical string reduction')
      await page.getByLabel('Author').fill('Edsger W. Dijkstra')
      await page.getByLabel('Url').fill('https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html')
      await page.getByRole('button', { name: 'Create' }).click()

      await expect(page.getByText('Canonical string reduction')).toBeVisible()
      await expect(page.getByText('Edsger W. Dijkstra')).toBeVisible()
    })

    describe('and a blog exists', () => {
      beforeEach(async ({ page }) => {
        await page.getByRole('button', { name: 'create new blog' }).click()
        await page.getByLabel('Title').fill('Canonical string reduction')
        await page.getByLabel('Author').fill('Edsger W. Dijkstra')
        await page.getByLabel('Url').fill('https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html')
        await page.getByRole('button', { name: 'Create' }).click()
        await page.getByRole('button', { name: 'view' }).click()
      })

      test('a blog can be liked', async ({ page }) => {
        await page.getByRole('button', { name: 'like' }).click()
        await expect(page.getByText('Likes: 1')).toBeVisible()
      })

      test('the user who created a blog can delete it', async ({ page }) => {
        page.once('dialog', dialog => dialog.accept())
        await page.getByRole('button', { name: 'delete' }).click()
        await expect(page.getByText('Canonical string reduction')).not.toBeVisible()
      })

      test('only the creator sees the delete button', async ({ page, request }) => {
        await request.post('http://localhost:3003/api/users', {
          data: {
            name: 'Arto Hellas',
            username: 'hellas',
            password: 'secret'
          }
        })

        await expect(page.getByRole('button', { name: 'delete' })).toBeVisible()

        await page.getByRole('button', { name: 'logout' }).click()
        await page.getByLabel('username').fill('hellas')
        await page.getByLabel('password').fill('secret')
        await page.getByRole('button', { name: 'login' }).click()

        await expect(page.getByText('Arto Hellas logged in')).toBeVisible()
        await page.getByRole('button', { name: 'view' }).click()
        await expect(page.getByText('Canonical string reduction')).toBeVisible()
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
