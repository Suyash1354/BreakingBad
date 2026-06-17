import React from 'react'
import { useRef } from 'react'

const Scene2 = () => {

    const SecondSceneRef = useRef(null)
  return (
    <section id='Scene2' ref={SecondSceneRef} className='w-full h-screen absolute top-full left-0 z-60 '>
        <div className="Container bg-amber-500 w-full h-screen relative">
           <img className='w-full h-screen object-cover' src="/Images/Scene2/WWEye.png" alt="" />
        </div>
    </section>
  )
}

export default Scene2