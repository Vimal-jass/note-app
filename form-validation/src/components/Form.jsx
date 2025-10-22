import React, { useState } from 'react'

const Form = () => {
    
   const [name, setname] = useState('')
   const [desc, setdesc] = useState('')
   const [task, settask] = useState([])

    const formHandler = (e)=>{
        e.preventDefault();
        console.log("form submitted", name , "and his description is", desc)

         const addTask = [...task]  //destructuring

        if(name.trim()=== "" || desc.trim()===""){
            alert("all field is mandatory to filled")
        }
        else{
             addTask.push({name, desc});
        }

          
   

settask(addTask)
console.log(addTask)
    

    

        setname('')
        setdesc('') 
    }

 
    

    

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-5">

  {/* Heading */}
  <h1 className="text-3xl font-bold text-gray-700 mb-6">My Notes</h1>

  {/* Form Section */}
  <form
    onSubmit={(e) => formHandler(e)}
    className="bg-white shadow-md p-6 rounded-2xl w-full max-w-md flex flex-col gap-3"
  >
    <input
      className="border border-gray-300 py-2 px-3 rounded-xl outline-blue-400"
      type="text"
      value={name}
      onChange={(e) => setname(e.target.value)}
      placeholder="Enter your Title"
    />

    <input
      className="border border-gray-300 py-2 px-3 rounded-xl outline-blue-400"
      type="text"
      value={desc}
      onChange={(e) => setdesc(e.target.value)}
      placeholder="Enter your Description"
    />

    <button className="bg-blue-500 hover:bg-blue-600 transition text-white py-2 px-3 rounded-xl font-semibold text-lg">
      Add Note
    </button>
  </form>

  {/* Notes List */}
<div className="w-full max-w-4xl mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
  {task.length === 0 ? (
    <p className="text-gray-500 text-center w-full">No notes yet... ✍️</p>
  ) : (
    task.map((e, idx) => (
      <div
        key={idx}
        className="bg-white shadow-md border border-gray-200 p-4 rounded-xl hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer"
      >
        <p className="font-bold text-gray-800 text-lg mb-1">{e.name}</p>
        <p className="text-sm text-gray-500 leading-snug">{e.desc}</p>
      </div>
    ))
  )}
</div>


</div>

  )
}

export default Form