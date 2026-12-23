import { useEffect, useRef, useState } from "react";
import { createNetwork } from "../lib/network";

function NetworkGraphic() {
  const canvasRef = useRef(null);
  // Starts paused for people who prefer reduced motion.
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const network = createNetwork(canvas);
    let onScreen = true;

    // Only animate while the graphic can actually be seen.
    const updateRunning = () =>
      network.setRunning(!paused && onScreen && !document.hidden);

    const resizeObserver = new ResizeObserver(() => network.resize());
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      updateRunning();
    });
    visibilityObserver.observe(canvas);

    function handlePointerMove(event) {
      if (event.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      network.setPointer({
        x: event.clientX - box.left,
        y: event.clientY - box.top,
      });
    }
    const clearPointer = () => network.setPointer(null);

    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", clearPointer);
    document.addEventListener("visibilitychange", updateRunning);
    network.resize();
    updateRunning();

    return () => {
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", clearPointer);
      document.removeEventListener("visibilitychange", updateRunning);
      network.destroy();
    };
  }, [paused]);

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Network diagram: Salesforce, WhatsApp, AWS, Voice, ArcGIS and SMS connected through a central code hub."
        className="block h-[380px] w-full sm:h-[460px] lg:h-[540px]"
      />

      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        className="absolute right-0 bottom-0 cursor-pointer rounded-lg px-3 py-2 text-xs text-slate-400 transition-colors hover:text-white"
      >
        {paused ? "Play animation" : "Pause animation"}
      </button>
    </div>
  );
}

export default NetworkGraphic;
