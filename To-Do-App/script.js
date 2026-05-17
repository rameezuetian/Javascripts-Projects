const todoInput = document.getElementById('todo-input');
const addButton = document.getElementById('add-btn');
const todoList = document.getElementById('list-container');

const STORAGE_KEY = 'todos';

// Load todos from localStorage on page load
loadTodos();

// Event listeners
addButton.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

function addTodo() {
    const todoText = todoInput.value.trim();

    if (todoText !== '') {
        const todo = {
            id: Date.now(),
            text: todoText,
            completed: false
        };

        const listItem = createTodoElement(todo);
        todoList.appendChild(listItem);
        
        saveTodos();
        todoInput.value = '';
        todoInput.focus();
    }
}

function createTodoElement(todo) {
    const listItem = document.createElement('li');
    listItem.setAttribute('data-id', todo.id);
    
    if (todo.completed) {
        listItem.classList.add('checked');
    }

    const span = document.createElement('span');
    span.textContent = todo.text;
    span.addEventListener('click', toggleTodo);

    const deleteBtn = document.createElement('button');
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.addEventListener('click', deleteTodo);

    listItem.appendChild(span);
    listItem.appendChild(deleteBtn);
    
    return listItem;
}

function toggleTodo(e) {
    const listItem = e.target.closest('li');
    listItem.classList.toggle('checked');
    saveTodos();
}

function deleteTodo(e) {
    const listItem = e.target.closest('li');
    listItem.remove();
    saveTodos();
}

function saveTodos() {
    const todos = Array.from(todoList.querySelectorAll('li')).map(li => ({
        id: li.getAttribute('data-id'),
        text: li.querySelector('span').textContent,
        completed: li.classList.contains('checked')
    }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function loadTodos() {
    const savedTodos = localStorage.getItem(STORAGE_KEY);
    if (savedTodos) {
        const todos = JSON.parse(savedTodos);
        todos.forEach(todo => {
            const listItem = createTodoElement(todo);
            todoList.appendChild(listItem);
        });
    }
}