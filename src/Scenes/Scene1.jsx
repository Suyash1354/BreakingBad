import React, { useRef } from "react";

const Scene1 = () => {
  return (
    <section className="w-full h-screen overflow-hidden">
      <div className="Container w-full h-screen">
        <div
          id="Scene"
          className="Images w-full h-screen relative [perspective:1200px]"
        >
          <img
            id="Grass"
            className="absolute inset-0 w-full h-screen object-cover z-40 origin-left"
            src="/Images/Scene1/Grass1.webp"
            alt=""
          />
          <img
            id="Van"
            className="absolute inset-0 w-full h-screen object-cover z-30 origin-left"
            src="/Images/Scene1/Van.webp"
            alt=""
          />

          <img
            id="Logo"
            className="absolute opacity-0 w-120 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/3 object-cover z-20 origin-left -rotate-y-5 -rotate-5"
            src="/Images/Scene1/Logo.webp"
            alt=""
          />

          <img
            id="Bg"
            className="absolute inset-0 w-full h-screen object-cover z-0"
            src="/Images/Scene1/Bg.webp"
            alt=""
          />
        </div>

        <div className="w-full h-screen">
          <img
            id="Overlay"
            className="absolute inset-0 w-full h-screen object-cover z-60"
            src="/Images/Scene1.2/WWEye.webp"
            alt=""
          />

          <img
            id="Money1"
            className="MoneyItem absolute inset-0 w-150 object-cover z-60"
            src="/Images/Scene1.2/Money.webp"
            alt=""
          />

          <img
            id="Money2"
            className="MoneyItem absolute inset-0 w-200 object-cover z-60"
            src="/Images/Scene1.2/Money2.webp"
            alt=""
          />

          <img
            id="Money3"
            className="absolute top-0 w-full h-screen object-cover z-60"
            src="/Images/Scene1.2/Money3.webp"
            alt=""
          />
        </div>
      </div>
    </section>
  );
};

export default Scene1;
