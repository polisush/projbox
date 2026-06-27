let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskList = document.getElementById("taskList");

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    if (task.done) li.classList.add("done");

    li.innerHTML = `
      <b>${task.title}</b> | ${task.category} | ${task.priority} 
      <br> ⏱ ${task.timer} мин
    `;


    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Готово";
    doneBtn.onclick = () => {
      task.done = !task.done;
      save();
      render();
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Удалить";
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      save();
      render();
    };

  
    const editBtn = document.createElement("button");
    editBtn.textContent = "Редактировать";
    editBtn.onclick = () => {
      const newTitle = prompt("Новое название", task.title);
      if (newTitle) task.title = newTitle;
      save();
      render();
    };

    li.appendChild(doneBtn);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });
}

function addTask() {
  const title = document.getElementById("taskInput").value;
  const category = document.getElementById("category").value;
  const priority = document.getElementById("priority").value;
  const timer = document.getElementById("timer").value;

  if (!title) return alert("Введите задачу!");

  const newTask = {
    title,
    category,
    priority,
    timer,
    done: false
  };

  tasks.push(newTask);
  save();
  render();

  document.getElementById("taskInput").value = "";
  document.getElementById("timer").value = "";
}


render();