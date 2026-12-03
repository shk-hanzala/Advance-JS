let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("btn");
let taskList = document.getElementById("taskList");
let clearBtn = document.getElementById("clearBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function (task, index) {

        let li = document.createElement("li");

        li.textContent = task;

        let removeBtn = document.createElement("button");

        removeBtn.textContent = "Remove";

        removeBtn.addEventListener("click", function () {

            tasks.splice(index, 1);

            saveTasks();

            showTasks();

        });

        li.appendChild(removeBtn);

        taskList.appendChild(li);

    });

}

addBtn.addEventListener("click", function () {

    if (taskInput.value.trim() !== "") {

        tasks.push(taskInput.value.trim());

        saveTasks();

        showTasks();

        taskInput.value = "";

    }

});

clearBtn.addEventListener("click", function () {

    tasks = [];

    localStorage.removeItem("tasks");

    showTasks();

});

showTasks();