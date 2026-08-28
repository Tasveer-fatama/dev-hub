import React , {useState }from 'react'

const state = () => {
    const [num, setNum] = useState(0)
function addNumber() {
    setNum(num+1)
}
  return (
    <div>
      <h1> click here for adding new number {num}</h1>
      <button onClick={addNumber}> click here</button>
    </div>
  )
}

export default state
