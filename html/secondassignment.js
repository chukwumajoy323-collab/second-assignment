const input = document.getElementById("taskInput");
const btn = document.getElementById("addTaskBtn");
const list = document.getElementById("taskList");
const totalSpan = document.getElementById("totalCount");
const completeSpan = document.getElementById("completedCount");

// 1. Update Counters
function update() {
  totalSpan.innerText = list.children.length;
  completeSpan.innerText = list.querySelectorAll(".line-through").length;
}

// 2. Add Task
btn.onclick = () => {
  if (input.value.trim() === "") return alert("Please enter a task.");

  const li = document.createElement("li");
  li.className = "flex justify-between p-2 border-b cursor-pointer";
  li.innerHTML = `<span>${input.value}</span> <button class="text-red-500">Delete</button>`;

  // 3. Mark Completed (Click text)
  li.onclick = () => {
    li.querySelector("span").classList.toggle("line-through");
    li.querySelector("span").classList.toggle("text-gray-400");
    update();
  };

  // 4. Delete Task (Click button)
  li.querySelector("button").onclick = (e) => {
    e.stopPropagation(); // Stops the task from toggling "complete" when deleting
    li.remove();
    update();
  };

  list.appendChild(li);
  input.value = "";
  update();
};

// 5. Clear All
document.getElementById("clearAllBtn").onclick = () => {
  list.innerHTML = "";
  update();
};
