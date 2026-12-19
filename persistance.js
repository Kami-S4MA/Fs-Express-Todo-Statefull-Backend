// --------------- data layer ---------------

var counter = 3

var todos = [{
  'todoid': 1, 'todo': 'Stay alive', 'checked': false
},
{
  'todoid': 2, 'todo': 'eat', 'checked': true
}];

function getAllTodos(){
  return todos
}

function findTodoById(id){
  return todos.find(i => i.todoid === id)
}

function deleteTodoById(id){
  const oldLength = todos.length

  todos = todos.filter(i => i.todoid != id)

  if (oldLength === todos.length) 
    return false

  return true
}

function save(todo){
  const existingTodo = todos.find(i => i.todoid === todo.todoid)

  if (!existingTodo){
    todo.todoid = counter++
    todos.push(todo)
    return todo
  }

  existingTodo.todoid = todo.todoid
  existingTodo.todo = todo.todo
  existingTodo.checked = todo.checked

  return todo

}

module.exports = {
  getAllTodos,
  findTodoById,
  deleteTodoById,
  save
};