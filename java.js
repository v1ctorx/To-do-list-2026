const input = document.querySelector("#taskInput");
const addButton = document.querySelector("#addButton");
const taskList = document.querySelector("#taskList");
const filterButtons = document.querySelectorAll(".filters-btn");

// The selected filter starts as "all" - O FILTRO SELECIONADO COMEÇA COMO "TOODS".
let currentFilter = "all";

// Add task by clicking the button - PARA ADD A TASK AO CLICAR NO BOTÃO.
addButton.addEventListener("click", addTask);

// Add task by pressing Enter - ADD A TASK PRESSIONANDO "ENTER"
input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Add a new task - PARA ADD A NOVA TASK (ATVIDADE) obs: No caso O "<li>".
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

    // Complete or undo the task 
    taskText.addEventListener("click", function () {
        li.classList.toggle("completed");

        applyFilter();
    });

    // Delete the task - 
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

// Events for filter buttons - FILTRA OS BOTÕES
filterButtons.forEach(function (filterButton) {

    filterButton.addEventListener("click", function () {

        // Remove "active" from every button -
        filterButtons.forEach(function (button) {
            button.classList.remove("active");
        });

        // Add "active" to the clicked button
        filterButton.classList.add("active");

        // Get all, active or completed
        currentFilter = filterButton.dataset.filter;

        applyFilter();
    });

});

// Show or hide tasks - MOSTRA OU ESCONDE AS ATIVIDADES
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

// O PROJETO NÃO ESTÁ TOTALMENTE COMPLETO POIS COMECEI COOM UM SIMPLES TO-DO LSIT E AOS POUCOS ESTOU FAZENDO MELHORIAS. AND THE PROJECT IS NOT DONE YET, COZ I AM CODING SLOWLY AND MAKING SOME IMPROVIMENT ON VS CODE AND AFTER SETTLE I'LL UPLOAD