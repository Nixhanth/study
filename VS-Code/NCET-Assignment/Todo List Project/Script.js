function AddElement() {
    const taskText = document.getElementById("text").value.trim();
    if (taskText === "") return;

    const taskList = document.getElementById("TaskContainer");

    const li = document.createElement("li");
    li.className = "task-item";

    const span = document.createElement("span");
    span.textContent = taskText;
    span.onclick = () => span.classList.toggle("completed");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => {
        const newText = prompt("Edit your task:", span.textContent);
        if (newText !== null) {
            span.textContent = newText.trim();
        }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => li.remove();

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
    document.getElementById("text").value = "";
}
