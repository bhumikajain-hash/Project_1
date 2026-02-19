import { toast } from "react-toastify"

const Read = (props) => {
    const Todo = props.Todo
    const setTodo = props.setTodo
    const DeleteHandler=(id)=>{
       const filtertodo =  Todo.filter((todo)=>{
       return( todo.id != id);
        })

        setTodo(filtertodo);
        toast.error("Successfully deleted")
        
    }



    const rendertodo = Todo.map((todo)=>{
    return (
      <li key={todo.id} className="w-[25rem] p-2 bg-gray-800 mb-2 flex justify-between">

        <h3>{todo.title}</h3>
        <button className="bg-gray-500 w-15" onClick={()=>{DeleteHandler(todo.id)}}>Delete</button>

      </li>
    )
  })

  return (
    <div className="w-3/5 bg-gray-600 m-5 overflow-auto overflow-x-hidden flex flex-col items-center p-5">
      <h1 className="text-3xl font-bold mb-6"><u>Saved Tasks</u></h1>
      <ol className="list-decimal list-inside">{rendertodo}</ol>

    </div>
  )
}

export default Read