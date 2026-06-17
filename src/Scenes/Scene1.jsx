import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const Scene1 = () => {
  const Container = useRef(null);
  const SceneRef = useRef(null);
  const GrassRef = useRef(null);
  const VanRef = useRef(null);
  const BgRef = useRef(null);
  const LogoRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: Container.current,
          start: "top top",
          end: "+=2500",
          scrub: 1,
          pin: true,
        },
      });

      tl.from(VanRef.current, {
        xPercent: -80,
        duration: 2,
        ease: "none",
      });

      tl.to(
        GrassRef.current,
        {
          duration: 1,
          rotationY: -10,
        },
        ">",
      );

      tl.to(
        SceneRef.current,
        {
          scale: 1.1,
          duration: 1,
        },
        "<",
      );

      tl.to(
        LogoRef.current,
        {
          y:-400,
          duration:1,
          opacity:1
        },
        "<",
      );

      tl.to(
        LogoRef.current,
        {
         
          duration:1,
          opacity:0
        },
        ">",
      );

      
    },
    { scope: Container },
  );

  return (
    <section className="w-full h-screen">
      <div ref={Container} className="Container w-full h-screen">
        <div
          ref={SceneRef}
          className="Images w-full h-screen relative [perspective:1200px]"
        >
          <img
            ref={GrassRef}
            className=" absolute inset-0 w-full h-screen object-cover z-40 origin-left"
            src="/Images/Scene1/Grass1.png"
            alt=""
          />
          <img
            ref={VanRef}
            className=" absolute inset-0 w-full h-screen object-cover z-30 origin-left"
            src="/Images/Scene1/Van.png"
            alt=""
          />

          <img
            ref={LogoRef}
            className=" absolute opacity-0 w-120 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/3 object-cover z-20 origin-left -rotate-y-5 -rotate-5"
            src="/Images/Scene1/Logo.png"
            alt=""
          />

          <img
            ref={BgRef}
            className=" absolute inset-0 w-full h-screen object-cover z-0"
            src="/Images/Scene1/Bg.png"
            alt=""
          />
        </div>
      </div>
    </section>
  );
};

export default Scene1;
