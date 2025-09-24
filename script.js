const inputBox = document.getElementById("input-box");
const prioritySelect = document.getElementById("priority");
const columns = document.querySelectorAll(".task-list");

function addTask() {
  const taskText = inputBox.value.trim();
  const priority = prioritySelect.value;

  if (!taskText) {
    alert("You must write something!");
    return;
  }

  let li = document.createElement("li");
  li.className = `task ${priority}`;
  li.draggable = true;
  li.innerHTML = `
    <span class="text">${taskText}</span>
    <div>
      <span class="edit">✏️</span>
      <span class="delete">❌</span>
    </div>
  `;

  li.querySelector(".delete").onclick = () => li.remove();
  li.querySelector(".edit").onclick = () => editTask(li);

  li.addEventListener("dragstart", dragStart);
  li.addEventListener("dragend", dragEnd);

  document.getElementById("todo").appendChild(li);
  inputBox.value = "";
}

function editTask(taskElement) {
  const textSpan = taskElement.querySelector(".text");
  const newText = prompt("Edit task:", textSpan.textContent);
  if (newText) textSpan.textContent = newText;
}

// Drag and drop
let dragged = null;

function dragStart(e) {
  dragged = this;
  setTimeout(() => this.style.display = "none", 0);
}

function dragEnd(e) {
  dragged.style.display = "flex";
  dragged = null;
}

columns.forEach(col => {
  col.addEventListener("dragover", e => e.preventDefault());
  col.addEventListener("drop", function(e) {
    this.appendChild(dragged);
  });
});
