
import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function ScrollTriggerSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    // Keep GSAP animations synchronized
    lenis.on("scroll", ScrollTrigger.update);

    // Use one animation frame loop
    const update = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(update);
    };
  }, [lenis]);

  return null;
}

export default function SmoothScroll({ children }) {

  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        smoothWheel: true,
        lerp: 0.1,
        anchors: {
          offset: -80,
        },
      }}
    >
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
