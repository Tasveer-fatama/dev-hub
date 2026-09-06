import React from 'react'

const local = () => {

const user = {
  username:"tasveer",
  age:23,
  education:"bca",
  address:"jaunpur"

}


    localStorage.setItem("user",JSON.stringify(user))
    const Data = JSON.parse(localStorage.getItem('user'))
    console.log(Data);
    
  return (
    <div>
      <h1>app</h1>
    </div>
  )
}

export default local
