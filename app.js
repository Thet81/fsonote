// app.js

const express = require('express')
const cors = require('cors')
const mongoose = require ('mongoose')
const config = require('./utlis/config')
const notesController = require('./controllers/notes')
const usersRouter = require('./controllers/users')
const middlewares = require('./utlis/middlewares')
const logger = require('./utlis/logger')
const app = express()

const url = config.MONGODB_URI

logger.info('Connecting to ', url)

mongoose.connect(url,{ family:4 })
  .then(() => {
    logger.info('Connected to the database')
  })
  .catch ((error) => {
    logger.info(error)
  })


app.use(express.static('dist'))
// this middleware stays on top so that we can use req.body
app.use(express.json())
// req.body is used in this middleware
app.use(middlewares.requestLogger)
// cors
app.use(cors())

app.use('/api/notes',notesController)
app.use('/api/users', usersRouter)
// this middleware is only called if no route handlers process the HTTP request
app.use(middlewares.unknownEndpoint)
// error handler middleware has to be called at the end
app.use(middlewares.errorHandler)
const PORT = config.PORT
app.listen(PORT,() => {
  console.log('server is running on ', PORT)
})

module.exports = app