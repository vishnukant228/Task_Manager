const addTodoBtn=document.getElementById("addTodoBtn")
const inputTag=document.getElementById("todoInput")
let todoText
let todos=[];

let todosString=localStorage.getItem("todos")
if(todosString){
    todos=JSON.parse(todosString)
}
addTodoBtn.addEventListener("click", ()=>{
    todoText=inputTag.value
    inputTag.value=" "

    
     let todo={
title:todoText,
isCompleted: false,
date: "january 15",
    }
    todos.push(todo)
    localStorage.setItem("todos", JSON.stringify(todos))
})