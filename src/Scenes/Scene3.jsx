import React from 'react'

const Scene3 = () => {
  return (
    <section id="Scene3" className='w-full h-screen bg-black z-[60] absolute top-full left-0 overflow-hidden'>
        <div id='Scene3Container' className=" w-full h-screen relative flex items-center justify-center">

        {/* 2nd Image: Skyler - Left side, partially cut off */}
        <img 
          id="Skyler"
          className="absolute lg:-left-120 lg:bottom-0 md:-left-80 md:bottom-40 w-[60vw] -left-40 bottom-25 object-contain object-bottom z-40" 
          src="/Images/Scene3/Skyler.webp" 
          alt="Skyler" 
        />

        {/* Skyler Name */}
        <h2
          id="SkylerName"
          className="absolute -left-10 bottom-[40%]  lg:-left-120 lg:bottom-[40%] md:-left-65 md:bottom-[40%]  text-white lg:text-[5vw] text-[10vw] md:text-[8vw] font-[BreakingBad] z-50 opacity-0 -translate-x-20"
        >
          anna gunN
        </h2>

        {/* 3rd Image: Saul - Mid-ground, slightly left of center, behind Jesse */}
        <img 
          id="Saul"
          className="absolute left-[42%] bg top-[55%] -translate-x-1/3 -translate-y-1/5  w-[40vw] object-contain z-30 opacity-100" 
          src="/Images/Scene3/SauG.webp" 
          alt="Saul" 
        />

        {/* Saul Name */}
        <h2
          id="SaulName"
          className="absolute left-[35%] top-[40%] lg:left-[22%] lg:top-[40%] md:left-[22%] md:top-[50%] text-white text-[8vw] md:text-[4vw] lg:text-[4vw] font-[BreakingBad] z-50 opacity-0 -translate-x-10"
        >
          Bob odenkirk
        </h2>
        
        {/* 1st Image: Jesse - Large foreground focal point, shifted right */}
        <img 
          id="Jessie"
          className="absolute lg:left-[65%] lg:top-[60%] md:left-[65%] md:top-[70%] left-[65%] top-[80%] w-full h-auto  object-contain z-40" 
          src="/Images/Scene3/Jessie.webp" 
          alt="Jessie" 
        />

        {/* Jesse Name */}
        <h2
          id="JessieName"
          className="absolute -left-[10%] top-[70%] md:left-[0%] md:top-[50%] lg:left-[20%] lg:top-[50%]  text-white lg:text-[5vw] md:text-[8vw] text-[8vw] font-[BreakingBad] z-50  translate-x-20"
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