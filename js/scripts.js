// select elements
let inputBox    = document.getElementById("inputBox");
let addTaskBtn  = document.getElementById("addTaskBtn");
let tasksList   = document.getElementById("tasksList");

// create task function
addTaskBtn.addEventListener("click", createListItem);

// add event listener
function createListItem() {

   
    // get input value
    let inputVal  = inputBox.value.trim();

//============================== creating list item li
    // create list item (li)
    let li = document.createElement("li");

    // dummy content
    li.textContent = inputVal;

    // classList => create remvoe read classes of elements
    li.classList.add("task-li", "p-3", "mb-2");

//================================== checkbox

    // creating new checkbox element
    let checkbox = document.createElement("input");

    // changing type to checkbox
    checkbox.type = "checkbox";
    checkbox.classList.add("form-check-input");

    // append checkbox to li
    li.prepend(checkbox);


//===============================   delete button
    let delBtn = document.createElement("button");
    delBtn.classList.add("btn", "btn-sm", "btn-danger");
    delBtn.textContent = "Delete";
    li.append(delBtn);

    // create event listener add delete functionality
    delBtn.addEventListener("click", () => { li.remove(); });    



    
    // appending a child element inside a parent element at the end of children
    tasksList.append(li);

    // empty input field
    inputBox.value = "";
}
