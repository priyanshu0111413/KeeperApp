import React from "react";
import { useState } from "react";

function CreateArea(props) {
  const [fulltitle,setTitlefulltitle]=useState({
    title:"",
    content:"",
  });
  function handleChange(event){
    
  const {name,value}=event.target;
  setTitlefulltitle((previous)=>{
   return {
    ...previous,
    [name]:value,
   }
  })
  }
  return (
    <div>
      <form>
        <input onChange={handleChange} name="title" placeholder="Title" value={fulltitle.title} />
        <textarea onChange={handleChange} name="content" placeholder="Take a note..." rows="3" value={fulltitle.content}/>
        <button onClick={()=>{
          props.onAdd(fulltitle);
          setTitlefulltitle("");
        }}>Add</button>
      </form>
    </div>
  );
}

export default CreateArea;
