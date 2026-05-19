const todo = document.querySelector('#todo')
const progress = document.querySelector('#progress')
const done = document.querySelector("#completed")
let dragElement = null;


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

        })
    })
}
addDrop(todo,progress,done);



