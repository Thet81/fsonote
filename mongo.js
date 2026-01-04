// mongo.js

// mongo.js

const mongoose = require('mongoose')
require("dotenv").config()
// if (process.argv.length < 3) {
//   console.log('give password as argument')
//   process.exit(1)
// }

// const password = process.argv[2]

const url = process.env.TEST_MONGODB_URI;

mongoose.set('strictQuery',false)
console.log('Connecting to ', url)
mongoose.connect(url, { family: 4 })

const noteSchema = new mongoose.Schema({
  content: String,
  important: Boolean,
})

noteSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})

const Note = mongoose.model('Note', noteSchema)

const note = new Note({
  content: 'CSS is hard',
  important: false,
})


note.save().then(result => {
  console.log('note saved!')
  mongoose.connection.close()
})

