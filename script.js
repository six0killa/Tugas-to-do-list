const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

document.addEventListener("DOMContentLoaded", loadTodos);

todoForm.addEventListener("submit", function (e) {
    e.preventDefault(); 

    const text = todoInput.value.trim();

    if (text === "") {
        alert("Tugas tidak boleh kosong!");
        return;
    }

    addTodo(text, false);      
    saveTodo(text, false);     

    todoInput.value = ""; 
});

function addTodo(text, isCompleted) {
    const li = document.createElement("li");
    li.classList.add("todo-item");

    if (isCompleted) {
        li.classList.add("completed");
    }

    li.innerHTML = `
        <span class="todo-text">${text}</span>
        <div class="item-buttons">
            <button class="complete-btn">Selesai</button>
            <button class="delete-btn">Hapus</button>
        </div>
    `;

    li.querySelector(".complete-btn").addEventListener("click", function () {
        li.classList.toggle("completed");
        updateTodoStatus(text);     
    });

    li.querySelector(".delete-btn").addEventListener("click", function () {
        todoList.removeChild(li);
        deleteTodo(text);           
    });

    todoList.appendChild(li);
}

function saveTodo(text, isCompleted) {
    const todos = getTodos();
    todos.push({ text, completed: isCompleted });
    localStorage.setItem("todos", JSON.stringify(todos));
}

function getTodos() {
    return localStorage.getItem("todos")
        ? JSON.parse(localStorage.getItem("todos"))
        : [];
}

function loadTodos() {
    const todos = getTodos();
    todos.forEach(todo => addTodo(todo.text, todo.completed));
}

function updateTodoStatus(text) {
    const todos = getTodos();
    const updated = todos.map(todo => {
        if (todo.text === text) {
            return {
                text: todo.text,
                completed: !todo.completed
            };
        }
        return todo;
    });
    localStorage.setItem("todos", JSON.stringify(updated));
}

function deleteTodo(text) {
    const todos = getTodos();
    const filtered = todos.filter(todo => todo.text !== text);
    localStorage.setItem("todos", JSON.stringify(filtered));
}
