import { useEffect, type MutableRefObject } from "react";

interface ControllerProps {
  stageRef: MutableRefObject<HTMLDivElement | null>;
  canvasRef: MutableRefObject<HTMLCanvasElement | null>;
  scenesRef: MutableRefObject<(HTMLElement | null)[]>;
  timeline: { id: string; duration: number; vh: number }[];
}

export function useController({ scenesRef, timeline }: ControllerProps) {
  useEffect(() => {
    let animationFrameId: number;
    let targetScrollY = 0;
    let currentScrollY = 0;

    const onScroll = () => {
      targetScrollY = window.scrollY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    const totalVh = timeline.reduce((acc, curr) => acc + curr.vh, 0);
    
    const loop = () => {
      currentScrollY += (targetScrollY - currentScrollY) * 0.1;
      
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      const scrollProgress = Math.max(0, Math.min(1, currentScrollY / (maxScroll || 1)));
      const currentVh = scrollProgress * totalVh;

      let accumulatedVh = 0;
      let activeSceneIndex = -1;
      let localProgress = 0;

      for (let i = 0; i < timeline.length; i++) {
        const scene = timeline[i];
        if (currentVh >= accumulatedVh && currentVh < accumulatedVh + scene.vh) {
          activeSceneIndex = i;
          localProgress = (currentVh - accumulatedVh) / scene.vh;
          break;
        }
        accumulatedVh += scene.vh;
      }

      if (activeSceneIndex === -1 && currentVh >= totalVh) {
        activeSceneIndex = timeline.length - 1;
        localProgress = 1;
      }

      scenesRef.current.forEach((sceneEl, index) => {
        if (!sceneEl) return;

        if (index === activeSceneIndex) {
          sceneEl.style.visibility = "visible";
          
          if (localProgress < 0.2) {
            const easeIn = index === 0 ? 1 : localProgress / 0.2;
            sceneEl.style.opacity = easeIn.toString();
            sceneEl.style.transform = `translateY(${(1 - easeIn) * 20}px)`;
          } 
          
          else if (localProgress > 0.8 && index !== timeline.length - 1) {
            const easeOut = (1 - localProgress) / 0.2;
            sceneEl.style.opacity = easeOut.toString();
            sceneEl.style.transform = `scale(${0.95 + (easeOut * 0.05)})`;
          } else {
            sceneEl.style.opacity = "1";
            sceneEl.style.transform = "translateY(0) scale(1)";
            
            const mask = sceneEl.querySelector(".block-reveal-mask") as HTMLElement;
            if (mask) {
               mask.style.transform = "scaleX(0)";
               mask.style.transition = "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
            }
          }
        } else {
          sceneEl.style.opacity = "0";
          sceneEl.style.visibility = "hidden";
          
          const mask = sceneEl.querySelector(".block-reveal-mask") as HTMLElement;
          if (mask) {
             mask.style.transform = "scaleX(1)";
             mask.style.transition = "none";
          }
        }
      });

      animationFrameId = requestAnimationFrame(loop);
    };

    // Запускаем цикл анимации!
    loop();

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [timeline, scenesRef]);
}