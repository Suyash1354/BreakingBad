import React from "react";

const Scene4 = () => {
  return (
    <section
      id="Scene4"
      className="w-full h-screen bg-black z-[70] absolute top-full left-0 overflow-hidden "
    >
      <div className="absolute inset-0 flex justify-center items-center z-20">
        <img
          id="CrystalImage"
          className="lg:w-40 w-30"
          src="/Images/Scene4/Crystal.webp"
          alt=""
        />
      </div>
      <img
        style={{ clipPath: "circle(100% at 50% 50%)" }}
        id="Scene4ImageBg"
        className="absolute inset-0 w-full h-screen object-cover z-10"
        src="/Images/Scene4/Scene4Image.webp"
        alt="Background"
      />

      
    </section>
  );
};

export default Scene4;
