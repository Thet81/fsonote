// notes.js

const notesRouter = require('express').Router()
const Note = require('../models/note')
const User = require('../models/user')

notesRouter.get('/',async (request,response) => {
  // Note.find({})
  // 	.then((note)=> {
  // 		response.json(note)
  // 	})
  const notes = await Note.find({}).populate('user')
  response.json(notes)
})

notesRouter.get('/:id',async (request,response,next) => {
  const id = request.params.id
  const note = await Note.findById(id)
  if (!note) {
    return response.status(404).end()
  }
  response.json(note)
})

notesRouter.post('/',async (request,response,next) => {
 const body = request.body;

 // get the associated user
 const user = await User.findById(body.userId)

 if (!user) {
  return response.status(400).json({error : 'userId missing or not valid'})
 }

  const note = new Note({
    content : body.content,
    important : body.important || false,
    user : user._id,
  })
  const savedNote = await note.save()
  user.notes = user.notes.concat(savedNote._id)
  await user.save()
  response.status(201).json(savedNote)
})

notesRouter.delete('/:id',async (request,response) => {
  const id = request.params.id
  await Note.findByIdAndDelete(id)
  response.status(204).end()
})

notesRouter.put('/:id',(request,response) => {
  const id = request.params.id
  const { content, important } = request.body
  Note.findById(id)
    .then((note) => {
      if (!note){
        return response.status(404).end()
      }
      note.content = content
      note.important = important
      note.save()
        .then((updatedNote) => {
          response.json(updatedNote)
        })
        .catch(err => next(err))
    })
    .catch(err => next(err))
})

module.exports = notesRouter