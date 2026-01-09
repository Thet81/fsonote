// test_helper.js

const Note = require('../models/note')
const User = require('../models/user')
const initialNotes = [
  {
    content : 'HTML is easy',
    important : false,
  },
  {
    content : 'Browser can execute only JavaScript',
    important : true,
  }
]

const nonExistingId = async () => {
  const note = new Note({ content : 'willremovethissoon' })
  await note.save()
  await note.deleteOne()

  return note._id.toString()
}

const notesInDB = async() => {
  const notes = await Note.find({})
  return notes.map(note => note.toJSON())
}
// the function is async and we have to wait
const userInDb = async ()=> {
  const user = await User.find({})
  return user.map(user => user.toJSON())
}
module.exports = {
  initialNotes, 
  nonExistingId,
  notesInDB,
  userInDb,
}