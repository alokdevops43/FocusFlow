/*=========================================================
    FocusFlow Dashboard
    script.js
    PART 1 / 3

    ✔ Live Clock
    ✔ Dark Mode
    ✔ Daily Goal
    ✔ Random Quotes
=========================================================*/


/*=========================
    Live Clock
=========================*/

const clock = document.getElementById("clock");
const date = document.getElementById("date");

function updateClock() {

    const now = new Date();

    clock.textContent = now.toLocaleTimeString();

    date.textContent = now.toLocaleDateString(
        "en-US",
        {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    );

}

updateClock();

setInterval(updateClock,1000);




/*=========================
    Theme Toggle
=========================*/

const themeBtn = document.getElementById("themeBtn");

const savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark"){

    document.body.classList.add("dark");

    themeBtn.textContent = "☀️";

}

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeBtn.textContent="☀️";

    }

    else{

        localStorage.setItem("theme","light");

        themeBtn.textContent="🌙";

    }

});





/*=========================
    Daily Goal
=========================*/

const goalInput = document.getElementById("goalInput");

const saveGoal = document.getElementById("saveGoal");


const savedGoal = localStorage.getItem("goal");

if(savedGoal){

    goalInput.value = savedGoal;

}


saveGoal.addEventListener("click",()=>{

    const goal = goalInput.value.trim();

    localStorage.setItem("goal",goal);

    saveGoal.textContent="Saved ✓";

    setTimeout(()=>{

        saveGoal.textContent="Save Goal";

    },1500);

});






/*=========================
    Quotes
=========================*/

const quotes=[

"Small progress is still progress.",

"Discipline beats motivation.",

"Dream big. Start small.",

"One task at a time.",

"Consistency creates success.",

"Focus on what matters.",

"Success loves preparation.",

"Keep showing up.",

"Done is better than perfect.",

"Every day is a fresh start.",

"Believe in your process.",

"Your future is built today.",

"Stay patient. Stay focused.",

"Progress over perfection.",

"You are capable of amazing things."

];


const quote=document.getElementById("quote");


function randomQuote(){

    const random=Math.floor(Math.random()*quotes.length);

    quote.textContent=quotes[random];

}


randomQuote();


/*=========================================================
    FocusFlow Dashboard
    script.js
    PART 2 / 3

    ✔ Todo List
    ✔ LocalStorage
    ✔ Delete Task
    ✔ Complete Task
    ✔ Progress Bar
=========================================================*/


/*=========================
    Elements
=========================*/

const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");


/*=========================
    Load Tasks
=========================*/

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


/*=========================
    Save Tasks
=========================*/

function saveTasks(){

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


/*=========================
    Update Progress
=========================*/

function updateProgress(){

    if(tasks.length === 0){

        progressFill.style.width = "0%";
        progressText.textContent = "0%";

        return;

    }

    const completed = tasks.filter(task => task.completed).length;

    const percent = Math.round((completed / tasks.length) * 100);

    progressFill.style.width = percent + "%";

    progressText.textContent = percent + "%";

}


/*=========================
    Render Tasks
=========================*/

function renderTasks(){

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li = document.createElement("li");

        if(task.completed){

            li.classList.add("completed");

        }


        li.innerHTML = `

            <div class="task-left">

                <input
                    type="checkbox"
                    ${task.completed ? "checked" : ""}
                >

                <span>${task.text}</span>

            </div>

            <button class="delete-btn">
                🗑️
            </button>

        `;


        /* Toggle Complete */

        const checkbox = li.querySelector("input");

        checkbox.addEventListener("change",()=>{

            tasks[index].completed = checkbox.checked;

            saveTasks();

            renderTasks();

        });


        /* Delete */

        const deleteBtn = li.querySelector(".delete-btn");

        deleteBtn.addEventListener("click",()=>{

            tasks.splice(index,1);

            saveTasks();

            renderTasks();

        });


        taskList.appendChild(li);

    });

    updateProgress();

}


/*=========================
    Add Task
=========================*/

function createTask(){

    const text = taskInput.value.trim();

    if(text === "") return;

    tasks.push({

        text:text,

        completed:false

    });

    saveTasks();

    renderTasks();

    taskInput.value = "";

    taskInput.focus();

}


/*=========================
    Button
=========================*/

addTask.addEventListener("click", createTask);


/*=========================
    Enter Key
=========================*/

taskInput.addEventListener("keypress",(e)=>{

    if(e.key === "Enter"){

        createTask();

    }

});


/*=========================
    Initial Render
=========================*/

renderTasks();

/*=========================================================
    FocusFlow Dashboard
    script.js
    PART 3 / 3

    ✔ Pomodoro Timer
    ✔ Notes Auto Save
    ✔ Final Initialization
=========================================================*/


/*=========================
    Pomodoro Timer
=========================*/

const timer = document.getElementById("timer");
const startTimer = document.getElementById("startTimer");
const pauseTimer = document.getElementById("pauseTimer");
const resetTimer = document.getElementById("resetTimer");

let totalSeconds = 25 * 60;
let timerInterval = null;
let running = false;


/* Display Timer */

function updateTimerDisplay(){

    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    timer.textContent =
        `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;

}


/* Start */

startTimer.addEventListener("click",()=>{

    if(running) return;

    running = true;

    timer.classList.add("running");

    timerInterval = setInterval(()=>{

        totalSeconds--;

        updateTimerDisplay();

        if(totalSeconds <= 0){

            clearInterval(timerInterval);

            running = false;

            timer.classList.remove("running");

            alert("🎉 Pomodoro Completed!");

        }

    },1000);

});


/* Pause */

pauseTimer.addEventListener("click",()=>{

    clearInterval(timerInterval);

    running = false;

    timer.classList.remove("running");

});


/* Reset */

resetTimer.addEventListener("click",()=>{

    clearInterval(timerInterval);

    running = false;

    totalSeconds = 25 * 60;

    timer.classList.remove("running");

    updateTimerDisplay();

});


updateTimerDisplay();





/*=========================
    Notes
=========================*/

const notes = document.getElementById("notes");


/* Load Notes */

const savedNotes = localStorage.getItem("notes");

if(savedNotes){

    notes.value = savedNotes;

}


/* Auto Save */

notes.addEventListener("input",()=>{

    localStorage.setItem("notes",notes.value);

});






/*=========================
    Keyboard Shortcut

    Ctrl + D
    Toggle Theme
=========================*/

document.addEventListener("keydown",(event)=>{

    if(event.ctrlKey && event.key.toLowerCase()==="d"){

        event.preventDefault();

        themeBtn.click();

    }

});






/*=========================
    Welcome Message
=========================*/

window.addEventListener("load",()=>{

    console.log("FocusFlow Dashboard Loaded");

});







renderTasks();

updateProgress();

updateTimerDisplay();

randomQuote();

