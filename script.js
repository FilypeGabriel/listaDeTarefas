const inputBox = document.getElementById("input");
const containerLi = document.getElementById("listContainer");
function addTasks () {
    if (inputBox.value === "") {
        alert("O campo de texto não pode estar vazio")
    }
    else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        containerLi.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
        saveData();
      
    }
    inputBox.value = null
}
function addEnter(event) {
    if(event.key === "Enter") {
        addTasks();
    }
}

listContainer.addEventListener("click", (e) => {
    if (e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
}, false);

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");  
}
showTask();

function removeList() {
    listContainer.innerHTML = null;
    saveData();
}
