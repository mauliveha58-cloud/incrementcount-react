import React, { useState } from 'react'

function App() {

   const[count,setcount]=useState(0)

   function minushandler(){
     setcount(count-1);
   }

   function addhandler(){
    setcount(count+1);
   }

   function resethandler(){
    setcount(0);
   }

  return (
    <div className=' flex flex-col justify-center items-center  bg-[#344151] h-[100vh] w-[100vw] gap-10'>
       <div className='text-[#0398d4] font-medium text-2xl'>
         <h2>Increment && Decrement</h2>
       </div>
       <div className='bg-white flex justify-center gap-12 py-3 rounded-sm text-[25px] text-[#344151]'>
          
          <button onClick={minushandler} className='border-r-2 text-center w-20 border-[#bfbfbf] text-5xl'>
            -
          </button>
           <button>
             {count}
           </button>
            <button onClick={addhandler} className='border-l-2 text-center w-20 border-[#bfbfbf] text-5xl' >
              +
              </button>
       </div>
       <div>
        <button onClick={resethandler} className='bg-[#0398d4] text-white px-5 py-2 rounded-sm text-lg'>
          Reset</button>
       </div>
    </div>
  )
}

export default App
