// select elements
let inputBox = document.getElementById("inputBox");
let addTaskBtn = document.getElementById("addTaskBtn");
let tasksListUL = document.getElementById("tasksList");

// create task function
addTaskBtn.addEventListener("click", createListItem);
inputBox.addEventListener("keyup", function (event) {
    if (event.key == "Enter") {
        createListItem();
    }
});

// single source of truth
let Tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderList();

function renderList() {

    tasksListUL.innerHTML = "";

    Tasks.forEach(task => {
        renderLiHtml(task);
    });

}

// render html list
function renderLiHtml(task) {
    //============================== creating list item li
    // create list item (li)
    let li = document.createElement("li");

    // classList => create remvoe read classes of elements
    li.classList.add("task-li", "p-3", "mb-2");

    // span
    // list item content
    let span = document.createElement("span");
    span.textContent = task.title;
    if (task.completed == true) {
        span.classList.add("completed-task")
    } else {
        span.classList.remove("completed-task")
    }


    // creating new checkbox element
    let checkbox = document.createElement("input");

    // creating checkbox to check completed task
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.classList.add("form-check-input", "me-2");
    checkbox.addEventListener("click", function () {

        task.completed = checkbox.checked;

        if (task.completed == true) {
            span.classList.add("completed-task")
        } else {
            span.classList.remove("completed-task")
        }

        saveTasksStorage();
        renderList();

    });

    // parent element for span and checkbox
    let parentDiv = document.createElement("div");
    parentDiv.append(checkbox, span);

    // append checkbox to li
    li.append(parentDiv);


    //===============================   delete button
    let delBtn = document.createElement("button");
    delBtn.classList.add("btn", "btn-sm", "btn-danger");
    delBtn.textContent = "Delete";


    // create event listener add delete functionality
    delBtn.addEventListener("click", function () {

        Tasks = Tasks.filter(function (ts) {
            return task.id !== ts.id;
        });
        saveTasksStorage();
        renderList();

    });
    li.append(delBtn);

    // appending a child element inside a parent element at the end of children
    tasksListUL.append(li);
}


// add event listener
function createListItem() {

    // get input value
    let inputVal = inputBox.value.trim();

    let singleTask = {
        id: Tasks.length + 1,
        title: inputVal,
        completed: false
    }

    Tasks.push(singleTask);

    // save to localstorage
    saveTasksStorage();


    // rendering html list items
    renderLiHtml(singleTask);

    // empty input field
    inputBox.value = "";
}

// save tasks to localStorage
function saveTasksStorage() {
    localStorage.setItem("tasks", JSON.stringify(Tasks));
}


