  import React, { useRef } from "react";
  import Scene1 from "../Scenes/Scene1";
  import Scene2 from "../Scenes/Scene2";
  import gsap from "gsap";
  import { useGSAP } from "@gsap/react";
  import { ScrollTrigger } from "gsap/ScrollTrigger";
  import Scene3 from "../Scenes/Scene3";
  import Scene4 from "../Scenes/Scene4";
  import MusicBar from "../Componets/MusicBar"

  gsap.registerPlugin(ScrollTrigger);

  const Timeline = () => {
    const localContainerRef = useRef(null);

    useGSAP(
      () => {
        // SCene 1
        gsap.set("#Overlay", { scale: 20, xPercent: 120, yPercent: 10 });
        gsap.set("#Money1", { xPercent: -90 });
        gsap.set("#Money2", { xPercent: -90, yPercent: 80, rotate: -40 });
        gsap.set("#Money3", { scale: 3, rotate: -60, xPercent: -215 });

        // Scene 2
        gsap.set("#Scene2", { yPercent: 0 });
        gsap.set("#Scene2Container", { scale: 1.5 });
        gsap.set("#Scene2ImagePng", { y: -50 });
        gsap.set("#BryanText", { opacity: 0 });

        // SCene 3

        gsap.set("#Scene3", { yPercent: 0, opacity: 0, scale: 1.2 });
        gsap.set("#Jessie", { xPercent: -50, yPercent: -50 });
        gsap.set("#Skyler", { filter: "blur(2px)" });
        gsap.set("#Saul", { filter: "blur(3px)" });
        gsap.set("#Scene2ImageBg", { opacity: 1 });

        //Scene4

        gsap.set("#Scene4", { yPercent: 0, opacity: 0 });
        gsap.set("#Scene4ImageBg", { opacity: 0, filter: "blur(4px)" });
        gsap.set("#CrystalImage", { scale: 0 });

        // 2. Create ScrollTrigger Timeline
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: localContainerRef.current,
            start: "top top",
            end: "+=9000",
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

          .to(
            "#Scene2Container",
            {
              scale: 1,
              duration: 4,
            },
            "<1",
          )

          .to(
            "#Scene2ImagePng",
            {
              y: 0,
              duration: 4,
            },
            "<1",
          )

          //Bring SCene 3 up

          .to(
            "#Scene3",
            {
              yPercent: -100,
              duration: 0.1,
            },
            "<",
          )

          .to("#BryanText", {
            opacity: 1,
            duration: 2,
          })

          // SCene 3 Animation

          .to("#Scene3", {
            opacity: 1,
            duration: 2,
            scale: 1,
          })

          .to(
            "#Scene2ImageBg",
            {
              opacity: 0,
              duration: 2,
            },
            "<",
          )

          .to("#Scene3Container", {
            duration: 2,
            scale: 1.2,
            xPercent: 55,
          })

          .to(
            "#Skyler",
            {
              filter: "blur(0px)",
            },
            "<",
          )

          .to(
            "#SkylerName",
            {
              opacity: 1,
              x: 0,
              duration: 2,
            },
            "<",
          )

          .to("#Jessie", { xPercent: 20, duration: 4 }, "<")

          .to(
            "#JessieName",
            {
              xPercent: 290,
              duration: 4,
            },
            "<",
          )

          .to("#Scene3Container", {
            duration: 2,
            xPercent: 10,
            scale: 1.5,
          })

          // ... (Previous Scene 3 animations up to Skyler blur)
          .to(
            "#Skyler",
            {
              filter: "blur(2px)",
            },
            "<",
          )

          // 1. Unblur Saul and show Saul's name within Scene 3
          .to(
            "#Saul",
            {
              filter: "blur(0px)",
            },
            "<",
          )

          .to(
            "#SaulName",
            {
              opacity: 1,
              x: 0,
              duration: 2,
            },
            "<",
          )

          // 2. NEW: Fade out the entire Scene 3 Container completely
          .to("#Scene3Container", {
            opacity: 0,
            duration: 2,
          })

          // 3. Bring Scene 4 up into position secretly (while container is invisible)

          .to(
            "#Scene4",
            {
              yPercent: -100,
              duration: 0.1,
            },
            "<1",
          )

          // 4. Fade Scene 4 in smoothly
          .to(
            "#Scene4",
            {
              opacity: 1,
              duration: 3,
            },
            "<",
          )

          .to("#CrystalImage", {
            scale: 4,
            duration: 2,
            opacity: 1,
            rotate: 360,
          })

          .to(
            "#CrystalImage",
            {
              duration: 2,
              opacity: 0,
            },
            "<1",
          )

          .to("#Scene4ImageBg", {
            opacity: 1,
            duration: 4,
          })

          .to("#Scene4ImageBg", {
          
            filter: "blur(0px)",
            duration: 4,
          })

          // 5. Shrink or animate the circle clipPath on Scene 4 background
          .to("#Scene4ImageBg", {
            clipPath: "circle(0% at 50% 50%)",
            duration: 4,
          });
      },
      { scope: localContainerRef },
    ); // Scope is now bound perfectly around both scenes

      // relative w-full h-screen acts as our viewport pin-box
      return (
  <div ref={localContainerRef} className="relative w-full h-screen overflow-hidden">
    <MusicBar />   {/* ← add this */}
    <Scene1 />
    <Scene2 />
    <Scene3 />
    <Scene4 />
  </div>
);
    
  };

  export default Timeline;
