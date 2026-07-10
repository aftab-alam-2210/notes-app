import React, { useState } from 'react'

const App = () => {
const [title, setTitle]= useState('')
const [details , setDetails]= useState('')
const[task, setTask]= useState([])

const submitHandler = (e) =>{
  e.preventDefault()
// for save the data into new card 
const copyTask = [...task];

copyTask.push({title,details})
setTask(copyTask)







  //for erase the recent input from box and make empty for new one 
  setTitle('')
  setDetails('')


  console.log(title)
  console.log(details)

}
const notesDelete = (idx)=>{
  const copyTask =[...task]
  copyTask.splice(idx,1)
  setTask(copyTask)
}


  return (
    <div className='h-screen  bg-black text-white lg:flex '>
      
        <form onSubmit={(e) =>{
          submitHandler(e)
        } }
        className='flex  gap-4 p-10 flex-col items-start lg:w-1/2  '>

        
          <input  className='px-5 w-full py-3 border-2 rounded outline-none '
  type="text"
  placeholder="Enter Notes Heading"
value={title}
onChange={(e)=>{
setTitle(e.target.value)
}}
/>
<textarea className='px-5 w-full py-4 h-38 p-4 border-2 rounded gap-2 outline-none items-start flex-row '
type='text' 
placeholder='Enter Details!'
value={details}
onChange={(e)=>{
  setDetails(e.target.value)

}

}
/>
 <button className='px-5 py-2  w-full  border-2 rounded-xl bg-white text-black outline-none active:scale-90 cursor-pointer '>
        Add Notes
      </button>
 </form>

<div className='  p-5 lg:w-1/2'>
<h1 className='text-2xl font-bold p-4'> Recent Notes</h1>
      <div className=' items-start flex flex-wrap  gap-5'>
   {task.map( function(elem,idx){

    return <div key={idx} className=' bg-cover min-h-24 w-42 rounded-2xl bg-[url("https://www.onlygfx.com/wp-content/uploads/2022/03/realistic-notebook-notepage-paper-background-2-cover.jpg")] text-black p-4 '>
      <h2 className='leading-tight font-bold text-xl '> {elem.title} </h2>
      <p className=' text-gray-600 p-2  '> {elem.details} </p>
      <button 
       onClick={() => notesDelete(idx)
        
      }

      
      className='w-full active:scale-90 cursor-pointer font-bold rounded bg-red-500 mb-0 '
      
      > Delete</button>
    </div>



   }

   )}
  
      </div>
</div>

      </div>
    
  )

}
export default App
