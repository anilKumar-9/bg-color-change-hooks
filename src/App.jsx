
import React from 'react'
import { useState } from 'react'
import './App.css' 
function App() {
    let [color,setColor]=useState("olive");

  return (
    <div className='w-full h-screen duration-200' 
    style={{backgroundColor: color}}>

    <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2' >
        <div className='fixed flex flex-wrap justify-center 
        gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl '>
         <button onClick={()=>setColor("RED")}
         className='outline-none px-4 py-1 rounded-full'
         style={{backgroundColor: "red"}}>Red</button>
         <button onClick={()=>setColor("Black")}
         className='outline-none px-4 py-1 rounded-full'
         style={{backgroundColor: "black"}}>Black</button>
         <button onClick={()=>setColor("Blue")}
         className='outline-none px-4 py-1 rounded-full'
         style={{backgroundColor: "blue"}}>Blue</button>
         <button onClick={()=>setColor("Green")}
         className='outline-none px-4 py-1 rounded-full'
         style={{backgroundColor: "Green"}}>Green</button>
         <button onClick={()=>setColor("Yellow")}
         className='outline-none px-4 py-1 rounded-full'
         style={{backgroundColor: "Yellow", color:"black"}}>Yellow</button>
         <button onClick={()=>setColor("Olive")}
         className='outline-none px-4 py-1 rounded-full'
         style={{backgroundColor: "Olive"}}>Olive</button>
         <button onClick={()=>setColor("Brown")}
         className='outline-none px-4 py-1 rounded-full'
         style={{backgroundColor: "Brown"}}>Brown</button>
         <button onClick={()=>setColor("Pink")}
         className='outline-none px-4 py-1 rounded-full'
         style={{backgroundColor: "Pink", color:"black"}}>Pink</button>
         <button onClick={()=>setColor("Purple")}
         className='outline-none px-4 py-1 rounded-full'
         style={{backgroundColor: "Purple"}}>Purple</button>
        </div>    
    </div>
    </div>
  )
}

export default App