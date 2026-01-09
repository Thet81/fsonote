// note_api.test.js

const { test, after, beforeEach, describe } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const Note = require('../models/note')
const app = require('../app')
const api = supertest(app)
const helper = require('./test_helper.js')
const bcrypt = require('bcrypt');
const User = require('../models/user')


describe('when there is initially one user in db', ()=> {
  beforeEach(async () => {
    await User.deleteMany({})
    const passwordHash = await bcrypt.hash('sekret', 10)
    const user = new User ({username : 'root', passwordHash})
    await user.save()
  })

// this user get created if only we run test
  test.only('creation succeeds with a fresh username ', async ()=> {
  const usersAtStart = await helper.userInDb()
  console.log(usersAtStart)
  const newUser = {
    username : 'muluukkai',
    name : 'Matti Luukkainen',
    password  : 'salainen',
  }

  await api
    .post('/api/users')
    .send(newUser)
    .expect(201)
    .expect('Content-type', /application\/json/)

  const usersAtEnd = await helper.userInDb()
  console.log(usersAtEnd)
  // assert.strictEqual(usersAtEnd.length, usersAtStart.length + 1)
  // const usernames = usersAtEnd.map(u => u.username);
  // assert(usernames.includes(newUser.username))
})

test.only ('test fails with proper status code and message if the username is already taken', async ()=> {
  const usersAtStart = await helper.userInDb();

  const newUser = {
    username : 'root',
    name : 'super user',
    password : 'sekret'
  } 

  await api
    .post('/api/users')
    .send(newUser)
    .expect(400)
    .expect('Content-type', /application\/json/)

    const usersAtEnd = await helper.userInDb()
    assert(usersAtStart.length, usersAtEnd.length)
})
})


describe ('when there is initially some notes saved', () => {
  beforeEach(async() => {
    await Note.deleteMany({})
    console.log('cleared')
    const noteObjects = helper.initialNotes.map((note) => new Note(note))
    const notesArray = noteObjects.map((note) => note.save())
    await Promise.all(notesArray)
    console.log('saved')
    console.log('done')
  })

  test('notes are returned as json', async () => {
    console.log('entered test')
    await api
      .get('/api/notes')
      .expect(200)
      .expect('Content-type',/application\/json/)
  })

  test('all notes are returned', async() => {
    const response = await api.get('/api/notes')
    assert.strictEqual(response.body.length, helper.initialNotes.length)
  })

  test('a specific note is within the returned notes', async() => {
    const response = await api.get('/api/notes')
    const contents = response.body.map(e => e.content)
    assert.strictEqual(contents.includes('HTML is easy'),true)
  })

  test('all notes are returned', async() => {
    const response = await api.get('/api/notes')
    assert.strictEqual(response.body.length, helper.initialNotes.length)
  })

})

describe('viewing a specific note', () => {
  test('succeeds with a valid id ', async () => {
    const noteAtStart = await helper.notesInDB()
    const noteToView = noteAtStart[0]
    const resultNote = await api
      .get(`/api/notes/${noteToView.id}`)
      .expect(200)
      .expect('Content-type', /application\/json/)
    assert.deepStrictEqual(resultNote.body, noteToView)
  })
  test('fails with statuscod 404 if note does not exist',async() => {
    const validNoneexistingId = await helper.nonExistingId()
    await api.get(`/api/notes/${validNoneexistingId}`).expect(404)
  })
})
test('a valid note can be added', async () => {
  const newNote = {
    content : 'async/await simplifies making async call',
    important : true,
  }

  await api
    .post('/api/notes')
    .send(newNote)
    .expect(201)
    .expect('Content-type',/application\/json/)


  const noteAtDB = await helper.notesInDB()
  assert.strictEqual(noteAtDB.length, helper.initialNotes.length + 1)
})

test('a note without content will not be saved',async() => {
  const newNote = {
    important : false
  }

  await api
    .post('/api/notes')
    .send(newNote)
    .expect(400)

  const noteAtDB = await helper.notesInDB()
  assert.strictEqual(noteAtDB.length, helper.initialNotes.length)
})

test('a specific note can be viewed',async() => {
  const noteAtStart = await helper.notesInDB()
  const noteToView = noteAtStart[0]
  console.log(noteToView.id)
  const resultNote = await api.get(`/api/notes/${noteToView.id}`)
    .expect(200)
    .expect('Content-type',/application\/json/)

  assert.deepStrictEqual(resultNote.body,noteToView)
})

test('a note can be deleted', async() => {
  const noteAtStart = await helper.notesInDB()
  const noteToDelete = noteAtStart[0]
  await api.delete(`/api/notes/${noteToDelete.id}`)
    .expect(204)

  const noteAtEnd = await helper.notesInDB()
  const ids = noteAtEnd.map(e => e.id)
  assert(!ids.includes(noteToDelete.id))

  assert.strictEqual(noteAtEnd.length, helper.initialNotes.length -1 )
})
after(async () => {
  await mongoose.connection.close()
})