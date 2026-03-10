import { useState } from "react";
import ToDo from "../ToDo/ToDo";

export default function TodoList() {
    const [todos, setTodos] = useState([
        {id:1, text:"Todo Item 1", completed:false},
        {id:2, text:"Todo Item 2", completed:false},
        {id:3, text:"Todo Item 3", completed:false},
    ]);

    const handleDelete = (id) => {
        const updatedTodos = todos.filter(todo => todo.id !== id);
        setTodos(updatedTodos);
    }
    
    const isCompleted = (id) => {
        const updatedTodos = todos.map(todo => {
            if (todo.id === id) {
                return {...todo, completed: !todo.completed};
            }
            return todo;
        });
        setTodos(updatedTodos);
    };


  return (
    <div style={{minHeight:300,backgroundColor:'gray' , margin:10,borderRadius:10}}>
       <ul style={{listStyle:"none",paddingLeft:0 , padding:10}}>
         {todos.map(todo => <ToDo key={todo.id} todo={todo} onDelete={handleDelete} isCompleted={isCompleted}/>)}
       </ul>
    </div>
  )
}
