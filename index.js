const express = require('express');
const cors = require('cors');
const path = require('path');

const repository = require('./persistance');

const app = express();
app.use(cors())

const PORT = process.env.PORT || 3000
const TODO_PATH = '/todo'

app.use(express.json())

app.use(express.static(path.join(__dirname, 'public')))


// --------------- controllers/ routes ---------------


app.get('/health', (req,res) => {
  res.status(200).send("Hello World!")
});


app.get(`${TODO_PATH}/`, async (req, res) => {
  res.status(200).send(await repository.getAllTodos())
});


app.post(`${TODO_PATH}/`, async (req, res) => {
  const{todo} = req.body
  let newTodo = await repository.save({"todo":todo, "checked":false})

  res.status(201).send(newTodo)
})

app.delete(`${TODO_PATH}/:todoid`, async (req,res) => {

  const{todoid} = req.params

  const deleted = await repository.deleteTodoById(todoid)

  if (!deleted) 
    res.status(404).send("Todo with given id not present")
  
  else res.status(204).end()
  
})

app.patch(`${TODO_PATH}/:todoid`, async (req,res) => {
  const{todoid} = req.params
  const{todo, checked} = req.body

  const savedTodo = await repository.findTodoById(parseInt(todoid))

  if (!savedTodo) return res.status(404).end()

  savedTodo.todo = todo ?? savedTodo.todo
  savedTodo.checked = checked ?? savedTodo.checked

  const updatedTodo = await repository.save(savedTodo)
  res.status(200).send(updatedTodo)

})


app.listen(PORT, () => {console.log(`The application successfully started at: http://localhost:${PORT}`)})

