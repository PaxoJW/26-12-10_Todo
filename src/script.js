import "./style.css";

//Todo factory function
function Todo() {
    const title;
    const description;
    const dueDate;
    const priority;
    const notes;
    const checklist;
    const complete;
    return {};
}

//project factory function
function project() {
    const todos;
}

//IIFE containing all todo functions
const todoFnc = (function() {
    const createTodo = () => Todo();
    function completeTodo() {
        Todo.complete ? Todo.complete = false : Todo.complete = true;
    }
})();


//IIFE containing all project functions
const projFnc = (function() {
    const createProj = () => project();
})

