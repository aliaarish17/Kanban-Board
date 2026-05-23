let taskData = {} // for local storage
const todo = document.querySelector('#todo')
const progress = document.querySelector('#progress')
const done = document.querySelector("#completed")
let dragElement = null;
const columns = [todo, progress, done];



const tasks = document.querySelectorAll('.task')

tasks.forEach(task => {
    task.addEventListener("drag", (e)=>{
        dragElement=task;
    })
})


let addDragEventsOnColumn=(...columns)=>{
    columns.forEach(column=>{
        column.addEventListener("dragenter",(e)=>{
            e.preventDefault();
            column.classList.add("hover-over");
        });
        column.addEventListener("dragleave",(e)=>{
            e.preventDefault();
            column.classList.remove("hover-over");
        });

        column.addEventListener("dragover",(e)=>{ //using drag over
            e.preventDefault()});

    });
}

addDragEventsOnColumn(todo,progress,done);

// by drfault you cannot drop an element on another element so we have to find the solution for that=>



let addDrop =(...columns)=>{
    columns.forEach(column=>{
        column.addEventListener("drop",(e)=>{
            e.preventDefault();
            column.appendChild(dragElement);
            column.classList.remove("hover-over");

            columns.forEach(column=>{
                const tasks= column.querySelectorAll(".task");
                const count = column.querySelector(".right")

                count.innerText = tasks.length;
            })

        })
    })
}
addDrop(todo,progress,done);

const addTaskBtn = document.querySelector("#toggle-modal")
const modal = document.querySelector(".modal")
const bg = document.querySelector('.modal #bg')

addTaskBtn.addEventListener("click",()=>{
   modal.classList.toggle("active");
})

bg.addEventListener("click",()=>{
    modal.classList.remove("active");
})

let addTask = document.querySelector("#taskadd")

addTask.addEventListener("click", ()=>{
    const taskTitle = document.querySelector("#title").value;
    const taskDesc = document.querySelector("#desc").value;
    const div = document.createElement("div");
    
    div.classList.add("task")
    div.setAttribute("draggable","true");

    div.innerHTML= `
    <h2>${taskTitle}</h2>
    <p>${taskDesc}</p>
    <button>Delete</button>`
    todo.appendChild(div);

    

    div.addEventListener("drag",(e)=>{
        dragElement= div;
    })

    columns.forEach(col=>{
                const tasks= col.querySelectorAll(".task");
                const count = col.querySelector(".right")
                taskData[col.id] = Array.from(tasks).map(t=>{
                    return{
                        title: t.querySelector("h2").innerText,
                        desc: t.querySelector("p").innerText
                    }
                })

                localStorage.setItem("tasks", JSON.stringify(taskData));

                // const todoTasks = todo.querySelectorAll(".task");
                count.innerText = tasks.length;
            })


    modal.classList.remove("active");
})

