
import express from 'express'
import path from 'path'

const app = express()
const PORT = 4173
const distPath = path.resolve('dist')

app.use(
  express.static(distPath, {
    setHeaders(res, filePath) {
      if (filePath.includes(`${path.sep}assets${path.sep}`)) {
        res.setHeader(
          'Cache-Control',
          'public, max-age=31536000, immutable'
        )
      } else if (filePath.endsWith('index.html')) {
        res.setHeader('Cache-Control', 'no-cache')
      }
    },
  })
)

// Support React Router routes
app.get('/{*splat}', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache')
  res.sendFile(path.join(distPath, 'index.html'))
})

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
