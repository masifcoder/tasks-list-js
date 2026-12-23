// select elements
let inputBox = document.getElementById("inputBox");
let addTaskBtn = document.getElementById("addTaskBtn");
let tasksList = document.getElementById("tasksList");

// create task function
addTaskBtn.addEventListener("click", createListItem);
inputBox.addEventListener("keyup", function (event) {
    if (event.key == "Enter") {
        createListItem();
    }
});



// add event listener
function createListItem() {


    // get input value
    let inputVal = inputBox.value.trim();

    //============================== creating list item li
    // create list item (li)
    let li = document.createElement("li");

    // classList => create remvoe read classes of elements
    li.classList.add("task-li", "p-3", "mb-2");

    // list item content
    let span = document.createElement("span");
    span.textContent = inputVal;


    //================================== checkbox

    // creating new checkbox element
    let checkbox = document.createElement("input");

    // changing type to checkbox
    checkbox.type = "checkbox";
    checkbox.classList.add("form-check-input", "me-2");

    // completing task
    checkbox.addEventListener("click", function (event) {
        if (event.target.checked) {
            li.classList.add("completed-task");

            // completed and pending
            let completedTasks = document.querySelectorAll("#tasksList li.completed-task").length;
            document.querySelector("#completed_tasks").innerText = completedTasks;

            let totalTasks = document.querySelectorAll("#tasksList li").length;
            let pendingTasks = totalTasks - completedTasks;

            document.querySelector("#pending_tasks").innerText = pendingTasks;

            // progress bar update
            let percentage = completedTasks / totalTasks * 100;
            document.querySelector(".progress-bar").style.width = `${percentage}%`;
            document.querySelector(".progress-bar").innerText = `${Math.round(percentage)}%`;


        } else {
            li.classList.remove("completed-task");
            // completed and pending
            let completedTasks = document.querySelectorAll("#tasksList li.completed-task").length;
            document.querySelector("#completed_tasks").innerText = completedTasks;

            let totalTasks = document.querySelectorAll("#tasksList li").length;
            let pendingTasks = totalTasks - completedTasks;

            document.querySelector("#pending_tasks").innerText = pendingTasks;

            // progress bar update
            let percentage = completedTasks / totalTasks * 100;
            document.querySelector(".progress-bar").style.width = `${percentage}%`;
            document.querySelector(".progress-bar").innerText = `${Math.round(percentage)}%`;
        }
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
    li.append(delBtn);

    // create event listener add delete functionality
    delBtn.addEventListener("click", () => { li.remove(); });




    // appending a child element inside a parent element at the end of children
    tasksList.append(li);


    // count total tasks
    let totalTasks = document.querySelectorAll("#tasksList li").length;
    document.querySelector("#total_tasks").innerText = totalTasks;



    // empty input field
    inputBox.value = "";
}



