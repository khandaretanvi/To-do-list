// script.js
function addTask(){
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if(task === ""){
        alert("Please enter task");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `${task} <span onclick="deleteTask(this)">✖</span>`;

    li.addEventListener("click", function(){
        li.classList.toggle("completed");
    });

    document.getElementById("taskList").appendChild(li);

    input.value="";
}

function deleteTask(element){
    element.parentElement.remove();
}