// DOM elements
const itemName = document.getElementById("itemName");
const deadline = document.getElementById("deadline");
const priority = document.getElementById("priority");
const addBtn = document.getElementById("addBtn");

const todayTasks = document.getElementById("todayTasks");
const futureTasks = document.getElementById("futureTasks");
const completedTasks = document.getElementById("completedTasks");

// Function to switch to date type and auto-fill today
function setDateInput(input) {
    input.type = "date";

    // Always set today's date on click
    const today = new Date().toISOString().split("T")[0]; // yyyy-mm-dd
    input.value = today;
}

function resetDateInput(input) {
    if (!input.value) {
        input.type = "text";  // back to text to show placeholder
    }
}



// Load todos from localStorage
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Render Todos
function renderTodos() {
    todayTasks.innerHTML = "";
    futureTasks.innerHTML = "";
    completedTasks.innerHTML = "";

    const today = new Date().toISOString().split("T")[0]; // format yyyy-mm-dd

    todos.forEach((todo, index) => {
        const taskDiv = document.createElement("div");
        taskDiv.classList.add("task");

        // Icons
        let deleteIcon = `<img src="Asset/White Bin.svg" alt="Delete" width="18" height="18">`;
        let checkIcon = `<img src="Asset/Checked.svg" alt="Complete" width="18" height="18">`;

        // If completed, change delete icon
        if (todo.completed) {
            deleteIcon = `<img src="Asset/Black Bin.svg" alt="Delete Completed" width="18" height="18">`;
        }

        taskDiv.innerHTML = `
            <div class="task-row">
                <span class="col index">${index + 1}.</span>
                <span class="col name">${todo.name}</span>
                <span class="col date">${todo.date}</span>
                <span class="col priority">Priority: ${todo.priority}</span>
            </div>
            <div class="actions">
                ${!todo.completed ? `<button onclick="toggleComplete(${index})" title="Mark Complete">${checkIcon}</button>` : ""}
                <button onclick="deleteTask(${index})" title="Delete Task">
                    ${deleteIcon}
                </button>
            </div>
        `;

        // Sorting into sections
        if (todo.completed) {
            taskDiv.classList.add("completed");
            completedTasks.appendChild(taskDiv);
        } else {
            taskDiv.classList.add("active");
            if (todo.date === today) {
                todayTasks.appendChild(taskDiv);
            } else {
                futureTasks.appendChild(taskDiv);
            }
        }
    });
}

// Add Task
function addTask() {
    if (!itemName.value || !deadline.value || !priority.value) {
        return alert("Please fill all fields (Name, Date, Priority).");
    }

    todos.push({
        name: itemName.value,
        date: deadline.value,
        priority: priority.value,
        completed: false
    });

    localStorage.setItem("todos", JSON.stringify(todos));

    itemName.value = "";
    deadline.value = "";
    priority.value = "";

    renderTodos();
}

// Delete Task
function deleteTask(index) {
    todos.splice(index, 1);
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos();
}

// Toggle Completed
function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos();
}

// Event Listener
addBtn.addEventListener("click", addTask);

// Initial render
renderTodos();
