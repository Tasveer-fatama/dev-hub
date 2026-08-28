import React,{useState} from "react";

const twowaybinding = () => {
  const [name, setName] = useState("");

  function Submithandler (e){
    e.preventDefault();
    console.log(name);
    
  }
  return (
    <div>
      <form onSubmit={(e)=>{Submithandler(e)}}>
        <input type="text" placeholder="Enter your name" value={name} onChange={(e)=>{setName(e.target.value)}}/>
       
       <button>Submit Now</button>
      </form>
    </div>
  );
};

export default twowaybinding;
