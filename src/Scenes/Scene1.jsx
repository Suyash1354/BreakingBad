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
  const OverlayRef = useRef(null);
  const Money1Ref = useRef(null);
  const Money2Ref = useRef(null);
  const Money3Ref = useRef(null);

  useGSAP(
    () => {
      gsap.set(OverlayRef.current, { scale: 20, xPercent: 120, yPercent: 10 });
      gsap.set(Money1Ref.current, { xPercent: -90 });
      gsap.set(Money2Ref.current, { xPercent: -90, yPercent: 80, rotate: -40 });
      gsap.set(Money3Ref.current, { scale: 3, rotate: -60, xPercent: -215 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: Container.current,
          start: "top top",
          end: "+=4000",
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
          y: -400,
          duration: 1,
          opacity: 1,
        },
        "<",
      );

      tl.to(
        LogoRef.current,
        {
          duration: 1,
          opacity: 0,
        },
        ">",
      );

      tl.to(OverlayRef.current, {
        scale: 2,
        duration: 1.5,
        xPercent: 0,
      });

      tl.to(
        SceneRef.current,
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
          Money3Ref.current,
          {
            rotate: 0,
            duration: 4,
            xPercent: 300,
          },
          "<3",
        );

      tl.to(
        OverlayRef.current,
        {
          opacity: 0,
          duration: 0,
        },
        "<1",
      );
    },
    { scope: Container },
  );

  return (
    <section ref={Container} className="w-full h-screen overflow-hidden">
      <div className="Container w-full h-screen">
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

        <div className="w-full h-screen">
          <img
            ref={OverlayRef}
            className="  absolute inset-0 w-full h-screen object-cover z-60"
            src="/Images/Scene2/WWEye.png"
            alt=""
          />

          <img
            ref={Money1Ref}
            className=" MoneyItem absolute inset-0 w-150   object-cover z-60"
            src="/Images/Scene2/Money.png"
            alt=""
          />

          <img
            ref={Money2Ref}
            className=" MoneyItem absolute inset-0 w-200 object-cover z-60"
            src="/Images/Scene2/Money2.png"
            alt=""
          />

          <img
            ref={Money3Ref}
            className="absolute top-0 w-full h-screen object-cover  z-60"
            src="/Images/Scene2/Money3.png"
            alt=""
          />
        </div>
      </div>
    </section>
  );
};

export default Scene1;
