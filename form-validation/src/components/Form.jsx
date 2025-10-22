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
    <div className='flex flex-col gap-2 align-middle p-10 m-auto' >
        <form  onSubmit={(e)=>{
formHandler(e)
        }} action="" className='flex flex-col gap-2 align-middle p-10 m-auto'>
        <input 
         className='border-1 py-2 px-1 rounded-2xl outline-none' 
         type="text" 
         value={name}
         onChange={(e)=>{
            setname(e.target.value)
         }}
         placeholder='enter your name' />
        <input className='border-1 py-2 px-1 rounded-2xl outline-none' type="text"
        value={desc}
        onChange={(e)=>{
            setdesc(e.target.value)
        }}
        placeholder='enter your description'/>
        <button className='border-1 text-white py-2 px-1 rounded-2xl outline-none bg-blue-400 font-semibold text-xl' >submit</button>
        </form>

        <div className='flex flex-wrap gap-2'>
{/* <div className='w-32 h-42 bg-black rounded '></div> */}
{task.map(function(e, idx){
return <div key={idx} className='w-32 h-42 bg-black text-white p-2 rounded '>{e.name}</div>
})}
        </div>
    </div> 
  )
}

export default Form