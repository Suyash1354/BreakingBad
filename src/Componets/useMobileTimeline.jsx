import gsap from "gsap";

export const useMobileTimeline = (containerRef) => {
  // Global initial positions (Mobile specific sizing)
  gsap.set("#Overlay", { scale: 12, xPercent: 240, yPercent: 20 });
  gsap.set("#Van", { scale: 2 });
  gsap.set("#Money3", { scale: 6, rotate: -60, xPercent: -260 });
  gsap.set("#Scene2ImagePng", { scale: 2 });
  gsap.set("#Jessie", { xPercent: -50, yPercent: -50, scale: 1.5 });
  gsap.set("#Skyler", { filter: "blur(2px)", scale: 1.5 });
  gsap.set("#Saul", { filter: "blur(3px)" });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: containerRef.current,
      start: "top top",
      end: "+=9000", 
      scrub: 1,
      pin: true,
    },
  });

  tl.from("#Van", {
    xPercent: -110,
    duration: 2,
    ease: "none",
  });

  tl.to(
    "#Grass",
    {
      duration: 1,
      rotationY: -10,
    },
    ">"
  );

  tl.to(
    "#Scene",
    {
      scale: 1.1,
      duration: 1,
    },
    "<"
  ); // Cleaned out the .to("#Scene2") block that forced yPercent: -100 early

  tl.to(
    "#Logo",
    {
      y: -200,
      duration: 1,
      opacity: 1,
    },
    "<"
  );

  tl.to(
    "#Logo",
    {
      duration: 1,
      opacity: 0,
    },
    ">"
  );

  tl.to("#Overlay", {
    scale: 1.5,
    duration: 1.5,
    xPercent: 0,
  });

  tl.to(
    "#Scene",
    {
      filter: "blur(5px)",
    },
    "<"
  )
    .to(
      ".MoneyItem",
      {
        xPercent: 300,
        duration: 4,
        stagger: 1,
      },
      "1<"
    )
    .to(
      "#Money3",
      {
        rotate: 0,
        duration: 4,
        xPercent: 350,
      },
      "<3"
    )

  // --- THE REVEAL MOMENT (Matches the start of Money3 exit) ---
  
    .to(
      "#Overlay",
      {
        opacity: 0,
        duration: 0,
      },
      "<1"
    )

    tl.to(
    "#Scene2",
    {
      opacity: 1,
      pointerEvents: "auto",
      duration: 0,
    },
    "<" 
  )
    .to(
      "#Scene2Container",
      {
        scale: 1,
        duration: 4,
      },
      "<1"
    )
    .to(
      "#Scene2ImagePng",
      {
        y: 0,
        duration: 4,
      },
      "<1"
    )
    .to(
      "#Scene3",
      {
        yPercent: -100,
        duration: 0.1,
      },
      "<"
    )
    .to("#BryanText", {
      opacity: 1,
      duration: 2,
    })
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
      "<"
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
        xPercent:40,
        scale:2
      },
      "<"
    )
    .to(
      "#SkylerName",
      {
        opacity: 1,
        x: 0,
        duration: 2,
      },
      "<"
    )
    .to("#Jessie", { xPercent: 20, duration: 4 }, "<")
    .to(
      "#JessieName",
      {
        xPercent: 290,
        duration: 4,
      },
      "<"
    )
    .to("#Scene3Container", {
      duration: 2,
      xPercent: -0,
      scale: 1.5,
    })
    .to(
      "#Skyler",
      {
        filter: "blur(2px)",
        xPercent: -90,
      },
      "<"
    )

     .to(
      "#SkylerName",
      {
        xPercent: -40,
      },
      "<"
    )

 
    .to(
      "#Saul",
      {
        filter: "blur(0px)",
        scale: 1.5,
      },
      "<"
    )
    .to(
      "#SaulName",
      {
        opacity: 1,
        x: 0,
        duration: 2,
      },
      "<"
    )
    .to("#Scene3Container", {
      opacity: 0,
      duration: 2,
    })
    .to(
      "#Scene4",
      {
        yPercent: -100,
        duration: 0.1,
      },
      "<1"
    )
    .to(
      "#Scene4",
      {
        opacity: 1,
        duration: 3,
      },
      "<"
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
      "<1"
    )
    .to("#Scene4ImageBg", {
      opacity: 1,
      duration: 4,
    })
    .to("#Scene4ImageBg", {
      filter: "blur(0px)",
      duration: 4,
    })
    .to("#Scene4ImageBg", {
      clipPath: "circle(0% at 50% 50%)",
      duration: 4,
    });
};