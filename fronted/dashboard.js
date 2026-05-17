// ================= PROTECT THE PAGE =================

// Check if user is logged in (we stored this during login)
const isLoggedIn = localStorage.getItem("isLoggedIn");

// If not logged in, redirect to login page
if (!isLoggedIn) {
  window.location.href = "login.html";
}


// ================= LOAD CURRENT USER =================

// Get the currently logged-in user from localStorage
const user = JSON.parse(localStorage.getItem("currentUser"));

// Display user's name in the welcome message
document.getElementById("welcome").textContent = 
  `Welcome, ${user.name}`;


// ================= LOGOUT FUNCTION =================

// Select logout button
const logoutBtn = document.getElementById("logoutBtn");

// Add click event
logoutBtn.addEventListener("click", () => {

  // Remove login data from storage
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("currentUser");

  // Redirect to login page
  window.location.href = "login.html";
});


// ================= TASK MANAGEMENT =================

// Function to get tasks from localStorage
function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

// Function to save tasks back to localStorage
function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


// ================= RENDER TASKS =================

// Display tasks on the page
function renderTasks(filteredTasks = null) {

  // Select task list container
  const taskList = document.getElementById("taskList");

  // Clear previous tasks
  taskList.innerHTML = "";

  // Use filtered tasks if provided, otherwise all tasks
  const tasks = filteredTasks || getTasks();

  // Loop through each task
  tasks.forEach((task, index) => {

    // Create list item
    const li = document.createElement("li");

    // Add text and buttons inside
    li.innerHTML = `
      <span style="text-decoration: ${task.completed ? 'line-through' : 'none'}">
        ${task.text}
      </span>

      <button onclick="toggleTask(${index})">
        ${task.completed ? 'Undo' : 'Complete'}
      </button>

      <button onclick="deleteTask(${index})">
        Delete
      </button>
    `;

    // Add to the list
    taskList.appendChild(li);
  });
}


// ================= ADD TASK =================

// Select input and button
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");

// When button is clicked
addTaskBtn.addEventListener("click", () => {

  const text = taskInput.value.trim(); // remove spaces

  // Prevent empty task
  if (!text) {
    alert("Enter a task");
    return;
  }

  // Get current tasks
  const tasks = getTasks();

  // Add new task object
  tasks.push({
    text: text,
    completed: false
  });

  // Save updated tasks
  saveTasks(tasks);

  // Clear input
  taskInput.value = "";

  // Re-render tasks
  renderTasks();
});


// ================= DELETE TASK =================

// Remove a task by index
function deleteTask(index) {

  const tasks = getTasks();

  // Remove item from array
  tasks.splice(index, 1);

  // Save updated list
  saveTasks(tasks);

  // Re-render tasks
  renderTasks();
}


// ================= TOGGLE TASK =================

// Mark task as complete or incomplete
function toggleTask(index) {

  const tasks = getTasks();

  // Flip the completed status
  tasks[index].completed = !tasks[index].completed;

  // Save changes
  saveTasks(tasks);

  // Re-render
  renderTasks();
}


// ================= SEARCH TASK =================

// Select search input
const searchInput = document.getElementById("searchInput");

// Listen for typing
searchInput.addEventListener("input", () => {

  const query = searchInput.value.toLowerCase();

  const tasks = getTasks();

  // Filter tasks that match search
  const filtered = tasks.filter(task =>
    task.text.toLowerCase().includes(query)
  );

  // Render filtered tasks
  renderTasks(filtered);
});


// ================= DARK MODE =================

// Select toggle button
const toggleTheme = document.getElementById("toggleTheme");

// When clicked, toggle a CSS class on body
toggleTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});


// ================= INITIAL LOAD =================

// Run this when page loads to display tasks
renderTasks();