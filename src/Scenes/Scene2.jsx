import React from 'react'

const Scene2 = () => {
  return (
    <section id='Scene2' className='w-full h-screen absolute top-full left-0 z-50 overflow-hidden'>
        <div id='Scene2Container' className=" bg-amber-500 w-full h-screen relative">
           
  
           <img id='Scene2ImageBg'
             className='absolute inset-0 w-full h-screen object-cover z-10' 
             src="/Images/Scene2/WWBg.png" 
             alt="Background" 
           />

           <h1 className='font-[BreakingBad]'></h1>
           
  
           <img id='Scene2ImagePng'
             className='absolute inset-0 w-full h-screen object-cover z-20' 
             src="/Images/Scene2/WWPng.png" 
             alt="Foreground Element" 
           />


           
        </div>
    </section>
  )
}

export default Scene2