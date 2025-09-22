import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";
import { useState } from "react";

function App() {
  const [item,setItems]=useState([]);

  function additems(fulltitle){
    event.preventDefault();
    setItems((previous)=>{
       return [...previous,fulltitle]
       
    })
  }
  function deteItem(id){
    setItems((previous)=>{
      return previous.filter((item,index)=>{
        return index!==id
      })
    })

  }
  return (
    <div>
      <Header />
      <CreateArea onAdd={additems}/>
      {item.map((items,index)=>( <Note key={index} id={index} title={items.title} content={items.content} oncheaked={deteItem} />))
      }
      <Footer />
    </div>
  );
}

export default App;
