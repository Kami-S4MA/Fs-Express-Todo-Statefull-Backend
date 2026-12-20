// --------------- data layer ---------------
const fs = require('fs/promises')

var counter
const filePath = './data.txt'

async function counterInit(){
  readData()
    .then(todos => todos.map(todo => todo.todoid + 1))
    .then(ids => {
      counter = Math.max(0, ...ids)
      console.log(`Counter inititialized to: ${counter}`);
    })

  
}

counterInit()


async function readData(){
  
  try {    
    const rawData = await fs.readFile(filePath, 'utf8');    
    const todos = JSON.parse(rawData);
    return todos;

  } catch (error) {
    if (error.name === 'Error' && error.code === 'ENOENT')return [];
    console.log(error.name);
  }
}

async function writeData(todos){
  try {
    const jsonString = JSON.stringify(todos, null, 2);
    await fs.writeFile(filePath, jsonString, 'utf8');
  } catch (err) {
    console.error('Error writing JSON file:', err);
  }
}

function getAllTodos(){
  const todos = readData()

  console.log(todos);
  
  
  return todos
}

async function findTodoById(id){
  const todos = await readData()

  return todos.find(i => i.todoid === id)
}

async function deleteTodoById(id){
  var todos = await readData()

  const oldLength = todos.length

  todos = todos.filter(i => i.todoid != id)

  await writeData(todos)

  if (oldLength === todos.length) 
    return false

  return true
}

async function save(todo){
  var todos = await readData()

  const existingTodo = todos.find(i => i.todoid === todo.todoid)  

  if (!existingTodo){
    todo.todoid = counter++    
    todos.push(todo)
  }
  else{
    existingTodo.todo = todo.todo
    existingTodo.checked = todo.checked
  }
  
  await writeData(todos)
  return todo

}

module.exports = {
  getAllTodos,
  findTodoById,
  deleteTodoById,
  save
};