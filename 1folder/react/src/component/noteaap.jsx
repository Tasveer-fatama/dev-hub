import React, { useState } from "react";

const noteaap = () => {
const [title,setTitle]=useState('')
  const [details,setDetails]=useState('')
  const [task,setTask]=useState([])
  const submitHandler =(e)=>{
    e.preventDefault();
    const copyTask=[...task];
    copyTask.push({title,details})
    setTask(copyTask)
    setTitle('')
    setDetails('')
  }

  
  return (
   <div>
 <div className="h-screen bg-black  text-white flex justify-center">
      <div className="m-24 p-10 bg-white text-black  h-96">
        <h1 className="font-semibold  text-base">Make Notes</h1>

        <form onSubmit={(e)=>{submitHandler(e)}}  className="flex justify-between items-start  p-10">
          <div className="flex gap-4 w-full items-start flex-col">
            <input
              type="text"
              placeholder="enter notes heading "
              className="px-5 w-full py-2  border-2 outline-none rounded"
              value={title}
              onChange={(e)=>setTitle(e.target.value)}
            />
            <input
              type="text"
              placeholder="write details "
              className=" px-5 w-full py-2  h-32 border-2 outline-none rounded"
              value={details}
              onChange={(e)=>setDetails(e.target.value)}
            />
            <button className="bg-black w-full outline-none  text-white px-5 py-2">
              Add Notes
            </button>
          </div>
        </form>
      </div>
      <div>
        <img className=" m-10 p-10 rotate-y-90" src="/writer.png" alt="" />
      </div>
    </div>
<div className=" bg-black p-10 border-t-4">
<h1 className="text-3xl font-bold" > your Notes</h1>
<div className="flex flex-wrap gap-5 mt-5 ">
{/* <div className="h-52 w-40 rounded-2xl bg-white "></div>
<div className="h-52 w-40 rounded-2xl bg-white "></div> */}
{task.map(function(elem,idx){
  return  <div key={idx} className="h-52 w-40 rounded-xl text-black py-9 px-4 bg-cover bg-[url('https://t4.ftcdn.net/jpg/20/17/72/69/360_F_2017726910_GPh4X9A0bHsNRut6UbuMpG2jWZzaErTA.jpg')] ">
<h3 className="leading-tight text-xl font-bold">{elem.title}</h3>
<p className="mt-2 leading-tight font-medium text-gray-600">{elem.details}</p>
  </div>
})}
</div>

</div>

   </div>
  );
};

export default noteaap;
