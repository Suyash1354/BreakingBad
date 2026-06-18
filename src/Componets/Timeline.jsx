import React, { useRef } from "react";
import Scene1 from "../Scenes/Scene1";
import Scene2 from "../Scenes/Scene2";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Timeline = () => {
  const localContainerRef = useRef(null);

  useGSAP(
    () => {
      // 1. Initial setups using IDs and Classes
      gsap.set("#Overlay", { scale: 20, xPercent: 120, yPercent: 10 });
      gsap.set("#Money1", { xPercent: -90 });
      gsap.set("#Money2", { xPercent: -90, yPercent: 80, rotate: -40 });
      gsap.set("#Money3", { scale: 3, rotate: -60, xPercent: -215 });

      // Ensure Scene2 hides or prepares properly if needed
      gsap.set("#Scene2", { yPercent: 0 });
      gsap.set("#Scene2Container",{scale:1.5})
      gsap.set("#Scene2ImagePng",{y:-50})
      gsap.set("#BryanText",{opacity:0})
      // 2. Create ScrollTrigger Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: localContainerRef.current,
          start: "top top",
          end: "+=5000",
          scrub: 1,
          pin: true,
        },
      });

      // Scene 1 Animation Starts From here

      tl.from("#Van", {
        xPercent: -80,
        duration: 2,
        ease: "none",
      });

      tl.to(
        "#Grass",
        {
          duration: 1,
          rotationY: -10,
        },
        ">",
      );

      tl.to(
        "#Scene",
        {
          scale: 1.1,
          duration: 1,
        },
        "<",
      )

      // Scene 2 Page Bring above the Scene 1 so we can later display it

        .to("#Scene2", {
          yPercent: -100,
          duration: 0,
          opacity: 0,
        });

      tl.to(
        "#Logo",
        {
          y: -400,
          duration: 1,
          opacity: 1,
        },
        "<",
      );

      tl.to(
        "#Logo",
        {
          duration: 1,
          opacity: 0,
        },
        ">",
      );

      tl.to("#Overlay", {
        scale: 2,
        duration: 1.5,
        xPercent: 0,
      });

      tl.to(
        "#Scene",
        {
          filter: "blur(5px)",
        },
        "<",
      )
        .to(
          ".MoneyItem",
          {
            xPercent: 300,
            duration: 4,
            stagger: 1,
          },
          "1<",
        )
        .to(
          "#Money3",
          {
            rotate: 0,
            duration: 4,
            xPercent: 300,
          },
          "<3",
        );

      tl.to(
        "#Overlay",
        {
          opacity: 0,
          duration: 0,
        },
        "<1",
      )

      // Scene 2 Animation Starts From here

      

        .to(
          "#Scene2",
          {
            opacity: 1,
            duration: 0,
          },
          "<",
        )

        .to("#Scene2Container",{
            scale:1,
            duration:4
        },"<1")

        .to("#Scene2ImagePng",{
            y:0,
            duration:4
        },"<1")

        .to("#BryanText",{
            opacity:1,
            duration:4
        })


    },
    { scope: localContainerRef },
  ); // Scope is now bound perfectly around both scenes

  return (
    // relative w-full h-screen acts as our viewport pin-box
    <div
      ref={localContainerRef}
      className="relative w-full h-screen overflow-hidden"
    >
      <Scene1 />
      <Scene2 />
    </div>
  );
};

export default Timeline;
