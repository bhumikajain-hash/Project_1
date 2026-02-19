import { nanoid } from "nanoid";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const Create = (props) => {

    const Todo = props.Todo
    const setTodo = props.setTodo

    const {
    register, // for two way binding
    handleSubmit, //for submission
    reset,   // to reset the form
    formState: { errors }, // for finding errors
  } = useForm({
    defaultValues: {title : "",
      text: "",
       isCompleted: false } // Fixes the checkbox issue
  });

  /*const [title, setTitle] = useState("");
  const [completed, setcompleted] = useState(false);
  const [Textarea, setTextarea] = useState("")*/

    const Submithandler= (data)=>{
     
  const newTodo = {
    ...data,
    id: nanoid()
  };

  setTodo([...Todo, newTodo]); // Update the global state
  console.log( newTodo); // Verify text is here
  toast.success("Successfully created");
  reset(); 


   /* e.preventDefault();
    const newtodo = {
      id: nanoid(),
      title: title,
      text: Textarea,
      iscompleted : false
    }

    setTitle("")
    setTextarea("")
    setcompleted(false)*/
  }

  return (
    <div className= "w-2/5 m-5 p-5 bg-gray-600 flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-6"><u>Create Task:</u></h1>
      <form onSubmit={handleSubmit(Submithandler)} >
        <input
        {...register("title", {
          required: "title cannot be empty",
        })}
        className="border-b w-full h-7"
       /* onChange={(e)=>setTitle(e.target.value)}
         value={title} used for two way binding*/
         type="text" placeholder="Enter task name" />

        <small className="text-red-400 font-thin">{errors?.title?.message}</small> 
      
        <br />
        <br />
        <textarea
         
        {...register("text", {
           required: "Description is compulsory",

        })}
        className="border rounded-sm w-full h-[7rem]"
        /*value={Textarea}
        onChange={(e)=>setTextarea(e.target.value)}  for two way binding*/
         placeholder="Description" required></textarea>

          <small className="text-red-400 font-thin">{errors?.text?.message}</small> 
        <br />
        <input
        {...register("isCompleted")}
        className="w-8 h-5 mt-5"
        /*checked ={completed}
        onChange={(e)=>setcompleted(e.target.checked)}   for two way binding*/
        type="checkbox"/>Completed
        <br />
        <br />
        <button className ="rounded-sm active:scale-95 duration-75 bg-gray-800 w-[5rem] h-[2rem] transition-transform">Create</button>
      </form>
    </div>
  )
}

export default Create