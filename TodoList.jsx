import { useState } from "react"
import { v4 as uuidv4 } from 'uuid';

export default function TodoList()
{
    let [todos, setTodos] = useState([{task:"Samaple Task",id:uuidv4(),isDone:false}]);
    let [newTodo, setNewTodo] = useState("");
    let addNewTask=()=>
    {
       console.log("We have to add new task in todo");
       // adding new task in todo list
       setTodos((prevTodos)=>{
        return [...prevTodos, {task:newTodo, id:uuidv4()}]
       });
       setNewTodo("");
    }
    let updateTodoValue=(event)=>
    {
        setNewTodo(event.target.value);
        //console.log("New todo value is", event.target.value);
       
    }
    const deleteTodo = (id) => {
        const updatedTodos = todos.filter((todo) => todo.id !== id);
        setTodos(updatedTodos);};
        const upperCaseAll=()=>
        {
            setTodos((prev)=>(
                prev.map((todo)=>
                {
                    return {
                    ...todo,
                        task: todo.task.toUpperCase()
                    }
                })
            ))
        }
        let upperCaseOne=(id)=>
        {
            setTodos((prev)=>
                prev.map((todo)=>
                {
                    if(todo.id===id)
                    {
                        return{
                            ...todo,
                            task:todo.task.toUpperCase(),

                        }
                    }
                    else{
                        return todo;
                    }
                })
            )
        }
        const handleDone = (id) => {
            setTodos((prev) =>
              prev.map((todo) => {
                if (todo.id === id) {
                  return {
                    ...todo,
                    isDone: !todo.isDone, // Toggle the isDone status
                  };
                } else {
                  return todo;
                }
              })
            );
          };
    return(
        <div>
            
            <input type="text" placeholder="Add a new task"  value={newTodo} onChange={updateTodoValue}/>
            <br></br><br></br>
            <button onClick={addNewTask}>Add Task</button>
            <br></br>
            <hr/>
            <h2>Tasks Todo</h2>
            <ul>
                {todos.map((todo, index) => (
                    <li key={todo.id || index}>
                        {todo.isDone?<span style={{color:"red", textDecoration:"line-through"}}>{todo.task}</span>: todo.task} 
                        &nbsp;&nbsp;
                        <button onClick={() => {
                            deleteTodo(todo.id);
                        }}>Delete</button>
                          <button onClick={() => {
                            upperCaseOne(todo.id);
                        }}>UpperCase one</button>
                            &nbsp;&nbsp;
                        <button onClick={()=>handleDone(todo.id)}>Mark as Done</button>
                      
                    </li>
                ))}                  
            </ul>
            <br></br>
            <button onClick={upperCaseAll}>Uppercase All Tasks</button>
            </div>
            

    )
}