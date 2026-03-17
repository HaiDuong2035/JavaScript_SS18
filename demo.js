let todos = [
    {id: 1, task: "Nghe nhạc", isDone: false},
    {id: 2, task: "Chơi game", isDone: false},
    {id: 3, task: "Học bài", isDone: false}
];
let autoId = 3;
let list = document.getElementById("list");
const render = () => {
    todos = JSON.parse(localStorage.getItem("tasks")) || todos;
    localStorage.setItem("tasks", JSON.stringify(todos));
    list.innerHTML = ``;
    todos.forEach(todo => {
        let todoItem = document.createElement("li");
        todoItem.innerHTML = `
        <p>${todo.task}</p>
        <button id="delete-btn" onclick="deleteTask(${todo.id})">Xóa</button>
        <button id="edit-btn" onclick="editTask(${todo.id})">Sửa</button>
        `;
        list.appendChild(todoItem);
    });
};
render();
let addBtn = document.getElementById("add-task");
let taskName = document.getElementById("task-name");
addBtn.addEventListener("click", () => {
    autoId++;
    let task = {id: autoId, task: taskName.value, isDone: false};
    todos.push(task);
    localStorage.setItem("tasks", JSON.stringify(todos));
    render();
});
const deleteTask = (id) => {
    let index = todos.findIndex(todo => todo.id === id);
    todos.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(todos));
    render();
};
const editTask = (id) => {
    let index = todos.findIndex(todo => todo.id === id);
    let editName = prompt("Nhập tên mới cho công việc");
    todos[index].task = editName;
    localStorage.setItem("tasks", JSON.stringify(todos));
    render();
};