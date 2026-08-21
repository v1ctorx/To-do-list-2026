const input = document.querySelector("#taskInput");
const button = document.querySelector("#addButton");
const list = document.querySelector("#taskList");


button.addEventListener("click", function () {

    const task = input.value;

    if (task === "") {
        return;
    }

    const li = document.createElement("li");

    const taskText = document.createElement("span");

    taskText.textContent = task;


    taskText.addEventListener("click", function () {

        taskText.classList.toggle("completed");

    });


    const deleteButton = document.createElement("span");

    deleteButton.innerHTML = '<i class="fa-solid fa-x"></i>';

    deleteButton.classList.add("delete-button");


    deleteButton.addEventListener("click", function () {

        li.remove();

    });


    li.appendChild(taskText);

    li.appendChild(deleteButton);

    list.appendChild(li);


    input.value = "";

});