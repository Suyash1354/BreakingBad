import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";


gsap.registerPlugin(ScrollTrigger);

const useLenis = () => {
  useEffect(() => {
    
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      orientation: 'vertical',
      
      autoRaf: false, 
    });

    
    lenis.on("scroll", ScrollTrigger.update);

    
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