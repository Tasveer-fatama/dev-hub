import React from 'react'

const form = () => {
    function SubmitHandler (e){
        e.preventDefault();
        console.log("data submitted");
        
    }
  return (
    <form onSubmit={(e)=>{SubmitHandler(e)}}>
      <input type="text" placeholder="name" />
      <input type="email" placeholder="email"/>
      <button>Submit</button>
    </form>
  )
}

export default form
