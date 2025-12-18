const express = require('express')
const app = express()
app.get('/gadgets', (req, res) => {
  res.sendFile('./gadgets.html', {root: __dirname})
})
app.listen(3000, () => {
  console.log('Server is running at http://localhost:3000/gadgets')
})
module.exports = app
