const textarea = document.querySelector('textarea')
const addBtn = document.getElementById('addBtn')
const todoContainer = document.querySelector('.todoContainer')

let todoList = []

// see the code on the very bottom to understand this one
function initialLoad(){
    if (!localStorage.getItem('todos')) {return} // if there is no todos folder on local storage, returns nothing
    todoList = JSON.parse(localStorage.getItem('todos')).todoList // convert the text into data to use it again, find the items called todoList inside the todos folder to use it again
    updateUI()
}

// adding new todo list
function addTodo(){
    const todo = textarea.value // todo is the value inputted to the text area
    if (!textarea.value) {return} // if theres no input, return nothing
    console.log('Added todo: ', todo) // if theres input, confirm on console.log
    todoList.push(todo) // add the element to the array of todoList
    textarea.value='' // resets to empty
    updateUI()
}

function editTodo(index){
    textarea.value = todoList[index] // set the textarea value to be the same as the selected index that's going to be edited, so the text area is not empty at first
    // the filter method is like a sieve, only the items that pass the test get added to the list 
    todoList = todoList.filter((element,elementIndex) => {
        if (index === elementIndex) {return false} //so this means remove the index element that has been chosen to edit from the list of available todo, because now its being edited, it will appear below again if it's readded to todo
        return true //if the index is not the same as the one being edited, keep it in the list
    })
    updateUI()
}

function deleteTodo(index){
    todoList = todoList.filter((element,elementIndex) => {
        if (index === elementIndex) {return false} //delete the selected index from the list
        return true
    })
    updateUI()
}

// update the todoContainer everytime the function is called
function updateUI(){
    let newInnerHTML='' //initialize as empty string

    // forEach method loops every element on todoList array
    // inside forEach((x,y) ...) x (todoElement) is always the value and y (todoIndex) is always the index number
    todoList.forEach((todoElement, todoIndex) => {
        newInnerHTML += `
        <div class="todo">
            <p>${todoElement}</p>
            <div class="btnContainer">
                <button class="iconBtn" onclick="editTodo(${todoIndex})"><i class="fa-solid fa-pen-to-square"></i></button>
                <button class="iconBtn" onclick="deleteTodo(${todoIndex})"><i class="fa-solid fa-xmark"></i></button>
            </div>
        </div>
        ` // use back tex to add html ``
        // append the html into newInnerHTML variable
    })

    todoContainer.innerHTML = newInnerHTML
    // before, the todoContainer div is empty, but now it's replaced by newInnerHTML everytime the function is triggered

    // to save to local storage
    localStorage.setItem('todos',JSON.stringify({todoList}))
    // local storage method is browser local storage
    // localStorage.setItem makes a small filing cabinet built into your browser
    // todos is just the name of the folder we give to the local storage
    // JSON.stringify translates the list into a format the computer can understand (turns data into text to save it)
    // JSON.parse is the opposite which turns text into data to use it again
}

addBtn.addEventListener('click',addTodo)

initialLoad()