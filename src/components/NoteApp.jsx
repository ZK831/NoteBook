import React, { useState } from 'react'

const NoteApp = () => {

const [Heading, setHeading] = useState("");
const [Notes, setNotes] = useState("");
const [Tasks, setTasks] = useState([]);

function SubmitForm(){
  console.log("task created",{"Title": Heading, "Topics":Notes});

  console.log(Tasks);

let card = [...Tasks];
card.push({"Title": Heading, "Topics":Notes}) ;
setTasks(card);

  setHeading("");
  setNotes("");


}

  return (
    <>
    <section className='lg:flex items-center justify-center'>

        <div className='lg:w-1/2 h-screen flex items-center justify-center   '>

        <form className='bg-[#222] rounded-xl p-6'
         onSubmit={(e)=>{
          e.preventDefault();
          SubmitForm();
        }} >

        <h1 className='text-center text-3xl font-bold'>create your notes</h1>

        <input type="text"  className='bg-[#555] px-4 py-2 outline-none text-white rounded-md block my-4 w-96 focus:ring-2 focus:ring-blue-600 ' placeholder='heding' onChange={(e)=>{setHeading(e.target.value)}}/>

        <textarea  rows="5" className='bg-[#555] px-4 py-2 outline-none text-white rounded-md block my-4 w-96 focus:ring-2 focus:ring-blue-600 ' placeholder='topics' onChange={(e)=>{setNotes(e.target.value)}}></textarea>

        <input type="submit" value="create note" className='w-96 px-4 py-2 bg-cyan-400 active:scale-95 active:bg-cyan-200 active:text-cyan-600 rounded-2xl' />

        </form>
        </div>


        {/* notes */}
        <div className='lg:w-1/2 h-screen max-lg:border-l-2 lg:border-l-2 border-dashed border-white p-8 flex flex-wrap gap-4 justify-center overflow-auto'> 

        {Tasks.map((task,id)=>{

          return(
          <div className='w-full max-w-72 h-78 bg-white shadow-2xl rounded-4xl flex items-end justify-center pb-4 relative'>

          <img src="./pin.png" alt="" className='w-14 h-12 absolute z-10 top-9 '/>

          <div className='bg-orange-100 rounded-4xl w-64 h-58 p-4'>
         
           <h1 className='text-3xl text-orange-400 py-2'>0{id + 1}</h1>  
          <h1 className='text-center text-xl font-semibold text-black py-2'>{task.Title}</h1>
          <p className='text-md text-gray-400 font-medium'>{task.Topics}</p>
          </div>
        </div>)
        })}
        
        </div>
    </section>
    </>
  )
}

export default NoteApp