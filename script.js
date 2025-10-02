const todoList = JSON.parse(localStorage.getItem("todoList")) || [];

renderTodoList();

function renderTodoList() {
  let todoListHTML = "";

  for (let i = 0; i < todoList.length; i++) {
    const todoObject = todoList[i];
    const name = todoObject.name;
    const dueDate = todoObject.dueDate;
    const html = `
    <div class="grid-rows">
        <div>${name}</div>
        <div>${dueDate}</div>
    
    <button class="delete-button" onclick=
    "todoList.splice(${i}, 1);
    renderTodoList();
    saveToStorage();
    ">Delete</button>
  
    </div>`;
    todoListHTML += html;
  }

  document.querySelector(".js-todo-list").innerHTML = todoListHTML;
}

function addTodo() {
  const text = document.querySelector(".text-js");
  const name = text.value;

  const datetext = document.querySelector(".js-due-date-input");
  const duedate = datetext.value;
  todoList.push({
    name: name,
    dueDate: duedate,
  });

  text.value = "";

  renderTodoList();
  saveToStorage();
}
function saveToStorage() {
  localStorage.setItem("todoList", JSON.stringify(todoList));
}
document.querySelector(".text-js").addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTodo();
  }
});
