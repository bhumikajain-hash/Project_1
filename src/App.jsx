
import { useState } from "react";
import Create from "./components/Create";
import Read from "./components/Read";

const App = () => {

  const [Todo, setTodo] = useState([])


  return (
    <div className = "flex w-[50rem] h-[30rem] bg-gray-800 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <Create Todo={Todo} setTodo={setTodo} />
      <Read Todo = {Todo} setTodo={setTodo}/>
    </div>
  )
}

export default App