// middlewars.js

const logger = require('./logger')

function unknownEndpoint (request,response) {
  return response.status(404).json({
    error : 'unknownEndpoint'
  }
  )
}

function requestLogger (request,response,next) {
  logger.info('Method', request.method)
  logger.info('Path', request.path)
  logger.info('Body', request.body)

  next()
}
function errorHandler (err,request,response,next) {
  if (err.name === 'CastError') {
    logger.error(err)
    response.status(400).send('Malformed ID')
  }else if (err.name === 'ValidationError') {
    response.status(400).json({
      'error' : error.message
    })
  }else if (err.name === 'MongoServerError' && err.message.includes('E11000 duplicate key error')) {
    return response.status(400).json({err : 'expected `username` to be unique'})
  }
  next(err)
}

module.exports = {
  unknownEndpoint,
  errorHandler,
  requestLogger,
}