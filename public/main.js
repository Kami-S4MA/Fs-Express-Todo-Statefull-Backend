const uri = ""

function getInputItem(){
    const inputStr = document.getElementById("input").value
    return inputStr
}

function clearInput(){
    document.getElementById("input").value = "" 
}

function onSubmit(){
    addElement(getInputItem())
    clearInput()
}

var items = []

var count = items.length > 0 ? Math.max(...items.map(i => i.id)) : 0

function drawList(){
    const listElement = document.getElementById("todo-list")
    listElement.replaceChildren()

    const child = document.createElement("template")

    for(const i of items){
        child.innerHTML = `<div class="item ${i.done ? "item-done" : ""}">
                <input type="checkbox" class="done" data-id="${i.id}" ${i.done ? "checked" : ""}>
                <!-- <button class="edit">Edit</button> -->
                <p>${i.item}</p>
                <div class="delete" id="${i.id}"><i class="fa-solid fa-trash-can"></i></div>

            </div>`
        listElement.appendChild(child.content)
    }

    for(const i of document.getElementsByClassName("delete")){
        i.addEventListener('click', () => onDelete(i.id))
    }

    for(const i of document.getElementsByClassName("done")){
    i.addEventListener('change', () => onCheck(i.dataset.id))
    }
}


function addElement(item){
    createTodo(item)

}

function deleteElement(itemId){
    deleteTodo(itemId)
    
}

function onDelete(itemId){
    deleteElement(itemId)
}

function onCheck(itemId){
    const item = items.find((i) => i.id == itemId)
    updateTodo(itemId,{
        done: !item.done
    })
}


var button = document.getElementById('submit');
button.addEventListener('click', onSubmit);

document.getElementById('input').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        onSubmit()
    }
})

getTodos()

// ---------------service functions---------------


function getTodos(){
    const requestOptions = {
    method: "GET",
    redirect: "follow"
    };

    fetch(`${uri}/todo`, requestOptions)
    .then((response) => response.text())
    .then((result) => {
        let resultJSON = JSON.parse(result)
        items = resultJSON.map(getItemFromTodo)
        drawList()
        
    })
    .catch((error) => console.error(error));
}

function createTodo(todoItemString){
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
    "todo": todoItemString
    });

    const requestOptions = {
    method: "POST",
    headers: myHeaders,
    body: raw,
    redirect: "follow"
    };

    fetch(`${uri}/todo`, requestOptions)
    .then((response) => response.text())
    .then((result) => {
        const resultJson = JSON.parse(result)
        items.push(getItemFromTodo(resultJson))
        drawList()  
        
    })
    .catch((error) => console.error(error));
}

function deleteTodo(id){
    const requestOptions = {
    method: "DELETE",
    redirect: "follow"
    };

    fetch(`${uri}/todo/${id}`, requestOptions)
    .then((response) => {
        const status = response.status
        if (status === 204) {
            items = items.filter(i => i.id != id)
            drawList()
        }
    })
    .catch((error) => console.error(error));
}

function updateTodo(id,partialItem){


    const partialTodo = {
        checked: partialItem.done,
        todo: partialItem.item
    }

    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify(partialTodo);

    const requestOptions = {
    method: "PATCH",
    headers: myHeaders,
    body: raw,
    redirect: "follow"
    };

    fetch(`${uri}/todo/${id}`, requestOptions)
    .then((response) => response.text())
    .then((result) => {
        const todo = JSON.parse(result)

        const item = items.find((i) => i.id == id)

        item.item = todo.todo
        item.done = todo.checked

        drawList()
    })
    .catch((error) => console.error(error));
}

function getItemFromTodo(todo){
    return {
        id: todo.todoid,
        item: todo.todo,
        done: todo.checked
    }
}