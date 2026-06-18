import React from 'react'

const Scene3 = () => {
  return (
    <section id="Scene3" className='w-full h-screen bg-black z-[60] absolute top-full left-0 overflow-hidden'>
        <div id='Scene3Container' className=" w-full h-screen relative flex items-center justify-center">

        {/* 2nd Image: Skyler - Left side, partially cut off */}
        <img 
          id="Skyler"
          className="absolute -left-120 bottom-0  w-[60vw] object-contain object-bottom z-40" 
          src="/Images/Scene3/Skyler.webp" 
          alt="Skyler" 
        />

        {/* Skyler Name */}
        <h2
          id="SkylerName"
          className="absolute -left-140 bottom-[20%] text-white text-[5vw] font-[BreakingBad] z-50 opacity-0 -translate-x-20"
        >
          anna gunN
        </h2>

        {/* 3rd Image: Saul - Mid-ground, slightly left of center, behind Jesse */}
        <img 
          id="Saul"
          className="absolute left-[42%] bg top-[55%] -translate-x-1/3 -translate-y-1/5  w-[40vw] object-contain z-30 opacity-100" 
          src="/Images/Scene3/Saul.webp" 
          alt="Saul" 
        />

        {/* Saul Name */}
        <h2
          id="SaulName"
          className="absolute left-[22%] top-[40%] text-white text-[4vw] font-[BreakingBad] z-50 opacity-0 -translate-x-10"
        >
          Bob odenkirk
        </h2>
        
        {/* 1st Image: Jesse - Large foreground focal point, shifted right */}
        <img 
          id="Jessie"
          className="absolute left-[65%] top-[60%] w-full h-auto object-contain z-40" 
          src="/Images/Scene3/Jessie.webp" 
          alt="Jessie" 
        />

        {/* Jesse Name */}
        <h2
          id="JessieName"
          className="absolute left-[20%] top-[50%] text-white text-[5vw] font-[BreakingBad] z-50  translate-x-20"
        >
         aaroN paul
        </h2>

        {/* Background */}
        <img
          id="Scene2ImageBg"
          className="absolute inset-0 w-full h-screen object-cover z-10"
          src="/Images/Scene2/WWBg.webp"
          alt="Background"
        />

      </div>  
    </section>
  )
}

export default Scene3