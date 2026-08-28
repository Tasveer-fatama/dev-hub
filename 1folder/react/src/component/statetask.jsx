import React from 'react'
import { useState } from 'react'

const statetask = () => {
    const [client,NewClient]=useState({user:"tasveer",password:"1234"})
 function Changeuser(){
    const newuser={...client}
    newuser.user="hena khann"
    NewClient(newuser)
 }

  return (

    <div>
      <h1>user name :{client.user} password :{client.password}</h1>
      <button onClick={Changeuser}>change user</button>
    </div>
  )
}

export default statetask
