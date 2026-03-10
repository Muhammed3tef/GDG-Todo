
export default function ToDo({todo, onDelete, isCompleted}) {
  return (
    <div>

        <li>
            <span>{todo.text}</span> 
            <button onClick={() => onDelete(todo.id)}>Delete</button> 
            <button onClick={() => isCompleted(todo.id)}>{todo.completed ? '✅' : '❌'}</button>
          </li>
    </div>
  )
}
