import React from "react";

const Scene1 = () => {
  return (
    <section className="w-full h-screen overflow-hidden relative z-50 lg:rotate-0">
      <div className="Container w-full h-screen relative">
        
        {/* ========================================================= */}
        {/* SCENE 1 BACKGROUND & CORE ASSETS (z-10)                   */}
        {/* ========================================================= */}
        <div
          id="Scene"
          className="Images absolute inset-0 z-10 [perspective:1200px]"
        >
          <img
            id="Grass"
            className="absolute inset-0 w-full h-screen object-cover z-40 origin-left"
            src="/Images/Scene1/Grass1.webp"
            alt=""
          />
          <img
            id="Van"
            className="absolute bottom-40 left-0 lg:inset-0 w-[200vw] lg:w-full lg:h-screen object-contain object-left-bottom lg:object-cover z-30"
            src="/Images/Scene1/Van.webp"
            alt=""
          />
          <img
            id="Logo"
            className="absolute opacity-0 lg:w-120 w-60 md:w-70 lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  object-cover z-20 origin-left -rotate-y-5 -rotate-5"
            src="/Images/Scene1/Logo.png"
            alt=""
          />
          <img
            id="Bg"
            className="absolute inset-0 w-full h-screen object-cover z-0"
            src="/Images/Scene1/Bg.webp"
            alt=""
          />
        </div>

        {/* ========================================================= */}
        {/* INTEGRATED SCENE 2 LAYER (z-40)                           */}
        {/* Starts hidden, sits cleanly under the money elements      */}
        {/* ========================================================= */}
        <div
          id="Scene2"
          className="w-full h-screen absolute inset-0 z-40 overflow-hidden pointer-events-none"
        >
          <div id="Scene2Container" className="w-full h-screen relative">
            <img
              id="Scene2ImageBg"
              className="absolute inset-0 w-full h-screen object-cover z-10"
              src="/Images/Scene2/WWBg.webp"
              alt="Background"
            />

            <div className="w-full h-screen flex justify-center lg:p-20 lg:pl-40 md:pl-0 pl-40 md:pt-40 pt-80">
              <h1
                id="BryanText"
                className="w-80 lg:w-90 lg:leading-20 md:leading-20 leading-10 font-[BreakingBad] text-[18vw] lg:text-[8vw] text-white absolute z-20"
              >
                Bryan cranston
              </h1>
            </div>

            <img
              id="Scene2ImagePng"
              className="absolute top-40 md:top-20 left-40 md:left-80 -translate-x-1/2 w-full h-screen object-contain z-30 lg:inset-0 lg:w-full lg:h-screen lg:translate-x-0 lg:object-cover"
              src="/Images/Scene2/WWPng.webp"
              alt="Foreground Element"
            />
          </div>
        </div>

        {/* ========================================================= */}
        {/* TRANSITION OVERLAYS & MONEY SWEEP LAYER (z-60)           */}
        {/* ========================================================= */}
        <div className="w-full h-screen absolute inset-0 z-60 pointer-events-none">
          <img
            id="Overlay"
            className="absolute inset-0 lg:w-full lg:h-screen w-full h-screen object-cover"
            src="/Images/Scene1.2/WWEye.webp"
            alt=""
          />
          <img
            id="Money1"
            className="MoneyItem absolute inset-0 lg:w-150 object-cover"
            src="/Images/Scene1.2/Money.webp"
            alt=""
          />
          <img
            id="Money2"
            className="MoneyItem absolute inset-0 lg:w-200 object-cover"
            src="/Images/Scene1.2/Money2.webp"
            alt=""
          />
          <img
            id="Money3"
            className="absolute top-0 lg:w-full lg:h-screen w-full h-screen object-contain lg:object-cover"
            src="/Images/Scene1.2/Money3.webp"
            alt=""
          />
        </div>

      </div>
    </section>
  );
};

export default Scene1;