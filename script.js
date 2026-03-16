const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const popup = document.getElementById("popup");
const popupMessage = document.getElementById("popupMessage");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];



const messages = [
"🔥 Great job! Keep going!",
"🚀 Task completed like a champion!",
"💪 Progress made today!",
"🌟 Small wins lead to big success!",
"👏 Awesome! You’re unstoppable!"
];



function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}



function displayTasks(){

taskList.innerHTML="";

tasks.forEach((task,index)=>{

const li = document.createElement("li");

if(task.completed){
li.classList.add("completed");
}

li.innerHTML = `
<span>${task.text}</span>

<div class="task-buttons">
<button class="complete-btn" onclick="completeTask(${index})">✔</button>
<button class="delete-btn" onclick="deleteTask(${index})">🗑</button>
</div>
`;

taskList.appendChild(li);

});

}


function addTask(){

const taskText = taskInput.value.trim();

if(taskText === "") return;

const taskObject = {
text: taskText,
completed:false
};

tasks.push(taskObject);

saveTasks();
displayTasks();

taskInput.value="";

}



function completeTask(index){

tasks[index].completed = true;

saveTasks();
displayTasks();

showPopup();

}


function deleteTask(index){

tasks.splice(index,1);

saveTasks();
displayTasks();

}


function showPopup(){

const randomMessage =
messages[Math.floor(Math.random()*messages.length)];

popupMessage.innerText = randomMessage;

popup.classList.add("show");

setTimeout(()=>{
popup.classList.remove("show");
},2000);

}



addBtn.addEventListener("click",addTask);



taskInput.addEventListener("keypress",function(e){

if(e.key === "Enter"){
addTask();
}

});



displayTasks();