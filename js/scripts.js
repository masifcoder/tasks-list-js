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

// universal truth
let tasks = [];

renderList();

// add event listener
function createListItem() {

    // get input value
    let inputVal = inputBox.value.trim();

    let singleTask = {
        id: tasks.length + 1,
        title: inputVal,
        completed: false
    }

    tasks.push(singleTask);

    // save to localstorage
    let tasksJson = JSON.stringify(tasks);
    localStorage.setItem("tasks", tasksJson);


    // rendering html list items
    renderLiHtml(singleTask);

    // empty input field
    inputBox.value = "";
}


// render html list
function renderLiHtml(task) {
        //============================== creating list item li
        // create list item (li)
        let li = document.createElement("li");

        // classList => create remvoe read classes of elements
        li.classList.add("task-li", "p-3", "mb-2");

        // list item content
        li.textContent = task.title;


        // appending a child element inside a parent element at the end of children
        tasksList.append(li);
}

function renderList() {

    console.log("render list run");

     let tasksData = JSON.parse(localStorage.getItem("tasks"));


     tasksData.forEach(task => {
        renderLiHtml(task);
     });

}



