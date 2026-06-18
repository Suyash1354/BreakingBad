import React from "react";

const Scene2 = () => {
  return (
    <section
      id="Scene2"
      className="w-full h-screen absolute top-full left-0 z-50 overflow-hidden"
    >
      <div id="Scene2Container" className=" w-full h-screen relative">
        <img
          id="Scene2ImageBg"
          className="absolute inset-0 w-full h-screen object-cover z-10"
          src="/Images/Scene2/WWBg.webp"
          alt="Background"
        />

        <div className=" w-full h-screen flex justify-center p-20 pl-40 ">
          <h1 id="BryanText" className="   w-90 leading-20 font-[BreakingBad] text-[8vw] text-white absolute z-20 ">
            Bryan cranston
          </h1>
        </div>
        <img
          id="Scene2ImagePng"
          className="absolute inset-0 w-full h-screen object-cover z-30"
          src="/Images/Scene2/WWPng.webp"
          alt="Foreground Element"
        />
      </div>
    </section>
  );
};

export default Scene2;
