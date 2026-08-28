import React from 'react'

const button = () => {
    function handleclick (){
  console.log("clicked")
   
    
   }
   
  return (
    <div>
      <button onClick={handleclick} >
click here
      </button>
    </div>
  )
}

export default button
