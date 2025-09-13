import React, {  useRef, useState, useEffect } from 'react'

const Home = () => {
  // setting up tasks list
    const [taskList, setTask]=useState([])

// setting inputref to collect data from the input 
    const inputRef=useRef()

    // function for adding tasks to the list 
    const addTask=()=>{
        const newTask=inputRef.current.value
        if (!newTask.trim()) return ;
        setTask([...taskList,newTask])
    }

    // setting up function for removing completed tasks 
    const removeTask=(indexToRemove)=>{
        const updatedList= taskList.filter((_,index)=> index !==indexToRemove)
        setTask(updatedList)
        addCompletedTask( taskList[indexToRemove])
       
    }
    
    const addCompletedTask=(task)=>{
        setCompletedTaskList([...completedTaskList,{id:Date.now(),task}])
    }

    // saving completed  task in local storage
    
    const [completedTaskList,setCompletedTaskList]=useState(()=>{
        const saved=  localStorage.getItem("completedTask")
        if (!saved || saved ==="undefined") return[]
        try{
          return saved? JSON.parse(saved):[];
        } catch (err){
          console.log("Failed to parse completedTask from localStorage",err)
          return [];
        }
         
    })
    useEffect(()=>{
        localStorage.setItem("completedTask", JSON.stringify(completedTaskList))
    },[completedTaskList])

  return (
    <div>
      <h1 className='title'>Get work done!!</h1>
      <h3 className='sub-title'>boosting your productity with todos </h3>
      <div className='input-container'>
        <input ref={inputRef}   className='task-input' type="text" placeholder='Enter Task' />
        <button onClick={addTask} className='task-button'>Add Task</button>
      </div>
    <div className="task-container">
<h3 className='task-title'>Your Tasks</h3>
      <ul>
        {taskList.map(
            (task, index)=>(

                 <li className="task-item" key={index}>{task} <button className='remove-task-button' onClick={()=>removeTask(index)}>Completed</button></li> 
            )
        )}

      </ul>
    </div>
    


<div className="completed-container task-container">
 <h2 className='completed-title title'>Completed Tasks</h2>
      <ul>
        {completedTaskList.map((completedtask)=>(
            <li className='task-item completed-item' key={completedtask.id}> {completedtask.task}</li>
        ))}
      </ul>
</div>
     

    </div>
  )
}

export default Home
