const inputElement = document.querySelector(".new-task-input");
const addTaskButton = document.querySelector(".new-task-button");
const taskContainer = document.querySelector(".tasks-container");

// Validação do input
const validateInput = () => inputElement.value.trim().length > 0;

// Adicionando classes de erro
const handleAddTask = () => {
  const inputIsValid = validateInput();
  if (!inputIsValid) {
    return inputElement.classList.add("error");
  }

  // Criando o container do item da tarefa
  const taskItemContainer = document.createElement("div");
  taskItemContainer.classList.add("task-item");

  const taskContent = document.createElement("p");
  taskContent.innerText = inputElement.value;

  taskContent.addEventListener("click", () => handleClick(taskContent));

  // Adicionando o botão de remover a tarefa
  const deleteItem = document.createElement("i");
  deleteItem.classList.add("far", "fa-trash-alt");

  deleteItem.addEventListener("click", () =>
    handleDelete(taskItemContainer, taskContent)
  );

  taskItemContainer.appendChild(taskContent);
  taskItemContainer.appendChild(deleteItem);
  taskContainer.appendChild(taskItemContainer);
  inputElement.value = "";

  updateLocalStorage();
};

// Marcando tarefas como concluídas
const handleClick = (taskContent) => {
  const tasks = taskContainer.childNodes;

  for (const task of tasks) {
    if (task.firstChild.isSameNode(taskContent)) {
      task.firstChild.classList.toggle("completed");
    }
  }

  updateLocalStorage();
};

// Removendo tarefas
const handleDelete = (taskItemContainer, taskContent) => {
  const tasks = taskContainer.childNodes;
  for (const task of tasks) {
    if (task.firstChild.isSameNode(taskContent)) {
      taskItemContainer.remove();
    }
  }
  updateLocalStorage();
};

// Removendo classes de erro
const hadleInputChange = () => {
  const inputIsValid = validateInput();
  if (inputIsValid) {
    return inputElement.classList.remove("error");
  }
};

const updateLocalStorage = () => {
  const tasks = taskContainer.childNodes;

  const localStorageTasks = [...tasks].map((task) => {
    const content = task.firstChild;
    const isCompleted = content.classList.contains("completed");

    return { description: content.innerText, isCompleted };
  });
  localStorage.setItem("tasks", JSON.stringify(localStorageTasks));
};

// Lê os dados da tarefa do localStorage
const refreshTasks = () => {
  const tasksFromLocalStorage = JSON.parse(localStorage.getItem("tasks"));

  if (!tasksFromLocalStorage) {
    return;
  }

  for (const task of tasksFromLocalStorage) {
    const taskItemContainer = document.createElement("div");
    taskItemContainer.classList.add("task-item");

    const taskContent = document.createElement("p");
    taskContent.innerText = task.description;

    if (task.isCompleted) {
      taskContent.classList.add("completed");
    }

    taskContent.addEventListener("click", () => handleClick(taskContent));

    // Adicionando o botão de remover a tarefa
    const deleteItem = document.createElement("i");
    deleteItem.classList.add("far", "fa-trash-alt");

    deleteItem.addEventListener("click", () =>
      handleDelete(taskItemContainer, taskContent)
    );

    taskItemContainer.appendChild(taskContent);
    taskItemContainer.appendChild(deleteItem);
    taskContainer.appendChild(taskItemContainer);
  }
};

refreshTasks();

addTaskButton.addEventListener("click", () => handleAddTask());

inputElement.addEventListener("change", () => hadleInputChange());
