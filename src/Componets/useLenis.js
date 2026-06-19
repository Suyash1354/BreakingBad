import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const useLenis = () => {
  useEffect(() => {
    // 1. Initialize Lenis (All configuration goes into this SINGLE instance)
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      orientation: 'vertical',
      // Allow native mobile touch scrolling to seamlessly work alongside pinned animations
      autoRaf: false, 
    });

    // 2. Hook Lenis's scroll event into GSAP's ScrollTrigger update loop
    lenis.on("scroll", ScrollTrigger.update);

    // 3. Use GSAP's internal ticker instead of requestAnimationFrame
    function updateLenis(time) {
      lenis.raf(time * 1000); // Convert seconds to milliseconds
    }

    gsap.ticker.add(updateLenis);

    // 4. Configure GSAP ticker settings
    gsap.ticker.lagSmoothing(0);

    // Clean up on component unmount
    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);
};

export default useLenis;