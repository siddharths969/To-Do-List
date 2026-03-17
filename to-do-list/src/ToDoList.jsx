import React,{useState} from "react"



function ToDoList(){
    const[tasks,setTasks]=useState([]);
    const[newTask,setNewTask]=useState("");

  function handleInputChange(event) {
    setNewTask(event.target.value);

    }
        function addTask(){
            if(newTask.trim()!==""){
                setTasks(t=>[...t,newTask]);
            setNewTask("");
            }
        }
       function deletetask(index) {

        const updatedTasks= tasks.filter((_,i) => i!==index);
        setTasks(updatedTasks);

        }

       function moveTaskUp(index) {
  setTasks((prevTasks) => {
    if (index === 0) return prevTasks;

    const updatedTasks = [...prevTasks];

    [updatedTasks[index], updatedTasks[index - 1]] =
      [updatedTasks[index - 1], updatedTasks[index]];

    return updatedTasks;
  });
}

function movetaskdown(index) {
  setTasks((prevTasks) => {
    if (index === prevTasks.length - 1) return prevTasks;

    const updatedTasks = [...prevTasks];

    [updatedTasks[index], updatedTasks[index + 1]] =
      [updatedTasks[index + 1], updatedTasks[index]];

    return updatedTasks;
  });
}
        return(<>
            <div className="to-do-list">
                <h1>To-Do-List</h1>
                <div>
                    <input type="text" placeholder="Enter a Task..." value={newTask}
                    onChange={handleInputChange} onKeyDown={(event)=>{
                        if(event.key==="Enter"){
                            addTask();
                        }
                    }}/>
                    <button className="add-button" onClick={addTask}>Add</button>
                </div>
                <ol>
                    {tasks.map((task,index)=>
                    <li key={index}>
                        <span className="text">{task}</span>
                        <button className="delete-button" onClick={()=> deletetask(index)}>Delete</button>
                        <button className="move-button" onClick={()=> moveTaskUp(index)}>Move-Up</button>
                        <button className="move-button" onClick={()=> movetaskdown(index)}>Move-Down</button>
                    </li>
                    
                    
                    )}
                </ol>
            </div>
           
            </>
        );
}

export default ToDoList