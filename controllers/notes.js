// notes.js

const notesRouter = require('express').Router()
const Note = require('../models/note')

notesRouter.get('/',(request,response) => {
	Note.find({})
		.then((note)=> {
			response.json(note)
		})
}) 

notesRouter.get('/:id',(request,response,next)=> {
	const id = request.parmas.id

	Note.findById(id)
		.then((note)=> {
			if (note){
				response.json(note)
			}else {
				response.status(404).end()
			}
		})
		.catch (err => next(error))
})

notesRouter.post('/',(request,response,next)=> {
	const {content, important} = request.body;

	const note = new Note({
		content : content,
		important : important || false,
	})
	note.save()
		.then((savedNote)=> {
			response.json(savedNote);
		})
		.catch(err => next(err));
})

notesRouter.delete('/:id',(request,response)=> {
	const id = request.parmas.id;

	Note.findById(id)
		.then((result)=> {
			response.status(204).end()
		})
		.catch (err=> next(err))
})

notesRouter.put('/:id',(request,response)=> {
	const id = request.parmas.id;
	const {content, important} = request.body
	Note.findById(id)
		.then((note)=>{
			if (!note){
				return response.status(404).end()
			}
			note.content = content
			note.important = important
			note.save()
				.then((updatedNote)=> {
					response.json(updatedNote)
				})
				.catch(err=> next(err))
		})
		.catch(err=> next(err))
})

module.exports = notesRouter