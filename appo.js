const addTodoBtn = document.getElementById("addTodoBtn")
const inputTag = document.getElementById("todoInput")
// populatting ke liye
const todoListUl = document.getElementById("todoList")


let todoText
let todos = [];
//  saving in local storage list of objects arrays
// now at last
// when we reload the console it doesnt store the todos ,it displays []empty, so we do basicaly we are saying that if we have todos in the local storage then parse it if not it returns empty,but we set so so so , we have initially 3 todos and when we submit todo list add then , it increases its count
let todosString = localStorage.getItem("todos")
if (todosString) {
    todos = JSON.parse(todosString)
}

// ab populate karna hai todo ko
const populateTodos = () => {
    let string = ""
    for (const todo of todos) {
        string += `< id="todo-${todo.id}" li class="todo-item" ${todo.isCompleted?"Completed":""}>
                    <input type="checkbox" class="todo-checkbox" ${todo.isCompleted?"checked":""}>
                    <span class="todo-text">${todo.title}</span>
                    <button class="delete-btn">×</button>
        </li>`
    }
    todoListUl.innerHTML =  string


}




addTodoBtn.addEventListener("click", () => {
    // console.log("i just clicked")         everything works fine so remove it ,we have to show it on screen not on console(populate on screen)
    todoText = inputTag.value
    // console.log(todoText)also
    inputTag.value = " "

    // locally store values and then push(update it in todos )and convert it in string as it doesnot store numbers
    let todo = {
        id:todos.length,
        title: todoText,
        isCompleted: true,

    }
    todos.push(todo)
    localStorage.setItem("todos", JSON.stringify(todos))
    populateTodos()
})

populateTodos()
const todoCheckboxes=document.querySelectorAll(".todo-checkbox")
// matlab ye sabhi checkbox ko call karega then modify
todoCheckboxes.forEach((Element)=>{
    // console.log(Element)

    // yaha se modify
    Element.addEventListener("click", (e)=>{
        // console.log("clicked")
        // console.log(e.target.checked)
        if(e.target.checked){
            Element.parentNode.classList.add("completed")
            // grab this todo and from todos arraay and update the todos array to set this todo iscompleted atttriute as true
todos=todos.map(todo=>{
    if("todo-" + todo-id==Element.parentNode.id){
        return{...todo, isCompleted :true}
    }
    else{
        return todo
    }
})
localStorage.setItem("todos", JSON.stringify(todos))
        }
        else{
             Element.parentNode.classList.remove("completed")
               // grab this todo and from todos arraay and update the todos array to set this todo iscompleted atttriute as false
todos=todos.map(todo=>{
    if("todo-" + todo-id==Element.parentNode.id){
        return{...todo, isCompleted :false}
    }
    else{
        return todo
    }
})
localStorage.setItem("todos", JSON.stringify(todos))
        }
    })
})








