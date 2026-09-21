const input = document.querySelector("#taskInput");
const addButton = document.querySelector("#addButton");
const taskList = document.querySelector("#taskList");
const filterButtons = document.querySelectorAll(".filters-btn");

let currentFilter = "all";

addButton.addEventListener("click", addTask);

input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

function addTask() {
    const task = input.value.trim();

    if (task === "") {
        return;
    }

    const li = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.classList.add("task-text");
    taskText.textContent = task;

    const deleteButton = document.createElement("span");
    deleteButton.classList.add("delete-button");
    deleteButton.innerHTML = '<i class="fa-solid fa-x"></i>';

    taskText.addEventListener("click", function () {
        li.classList.toggle("completed");

        applyFilter();
    });

    deleteButton.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(taskText);
    li.appendChild(deleteButton);

    taskList.appendChild(li);

    input.value = "";
    input.focus();

    applyFilter();
}

filterButtons.forEach(function (filterButton) {

    filterButton.addEventListener("click", function () {

        filterButtons.forEach(function (button) {
            button.classList.remove("active");
        });

        filterButton.classList.add("active");


        currentFilter = filterButton.dataset.filter;

        applyFilter();
    });

});

function applyFilter() {
    const tasks = document.querySelectorAll("#taskList li");

    tasks.forEach(function (task) {
        const isCompleted = task.classList.contains("completed");

        if (currentFilter === "all") {
            task.classList.remove("hidden");
        }

        if (currentFilter === "active") {
            if (isCompleted) {
                task.classList.add("hidden");
            } else {
                task.classList.remove("hidden");
            }
        }

        if (currentFilter === "completed") {
            if (isCompleted) {
                task.classList.remove("hidden");
            } else {
                task.classList.add("hidden");
            }
        }
    });
}
