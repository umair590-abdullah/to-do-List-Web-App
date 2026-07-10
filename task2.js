let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function saveTasks()
{
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addtask()
{
    let input = document.getElementById("textinput");

    let task = input.value.trim();

    if(task=="")
    {
        alert("Please enter a task.");
        return;
    }

    tasks.push(task);

    saveTasks();

    displayTasks();

    input.value="";
}

function displayTasks()
{
    let list = document.getElementById("tasklist");

    list.innerHTML="";

    tasks.forEach((task,index)=>{

        let li=document.createElement("li");

        li.innerHTML=`

        <span class="task">${task}</span>

        <div class="actions">

        <button class="edit" onclick="editTask(${index})">
        Edit
        </button>

        <button class="delete" onclick="deleteTask(${index})">
        Delete
        </button>

        </div>

        `;

        list.appendChild(li);

    });

}

function editTask(index)
{
    let updated=prompt("Edit Task",tasks[index]);

    if(updated!==null)
    {
        updated=updated.trim();

        if(updated!="")
        {
            tasks[index]=updated;

            saveTasks();

            displayTasks();
        }
    }
}

function deleteTask(index)
{
    if(confirm("Delete this task?"))
    {
        tasks.splice(index,1);

        saveTasks();

        displayTasks();
    }
}