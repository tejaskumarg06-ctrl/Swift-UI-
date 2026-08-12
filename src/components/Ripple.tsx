import React, { useState, useLayoutEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const useDebouncedRippleCleanUp = (rippleCount: number, duration: number, cleanUpFunction: () => void) => {
  useLayoutEffect(() => {
    let bounce: any = null;
    if (rippleCount > 0) {
      clearTimeout(bounce);
      bounce = setTimeout(() => {
        cleanUpFunction();
        clearTimeout(bounce);
      }, duration * 4);
    }

    return () => clearTimeout(bounce);
  }, [rippleCount, duration, cleanUpFunction]);
};

export const Ripple = ({ duration = 600, color = "rgba(0, 0, 0, 0.15)" }: { duration?: number; color?: string }) => {
  const [rippleArray, setRippleArray] = useState<any[]>([]);

  useDebouncedRippleCleanUp(rippleArray.length, duration, () => {
    setRippleArray([]);
  });

  const addRipple = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    // The Ripple component relies on its parent being relative and overflow-hidden,
    // but the mousedown should be caught by the parent, so actually we need to listen on a wrapper
    // or tell the parent to trigger it. A better way: the wrapper div captures mousedown.
    const rippleContainer = event.currentTarget.getBoundingClientRect();
    const size = rippleContainer.width > rippleContainer.height ? rippleContainer.width : rippleContainer.height;
    const x = event.clientX - rippleContainer.x - size / 2;
    const y = event.clientY - rippleContainer.y - size / 2;
    const newRipple = {
      x,
      y,
      size,
    };

    setRippleArray((prev) => [...prev, newRipple]);
  };

  return (
    <div className="absolute inset-0 z-0 overflow-hidden rounded-inherit pointer-events-none" onPointerDown={addRipple} style={{ pointerEvents: 'auto' }}>
      <AnimatePresence>
        {rippleArray.length > 0 &&
          rippleArray.map((ripple, index) => {
            return (
              <motion.span
                key={"span" + index}
                initial={{ transform: "scale(0)", opacity: 0.5 }}
                animate={{ transform: "scale(2.5)", opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: duration / 1000, ease: "easeOut" }}
                style={{
                  top: ripple.y,
                  left: ripple.x,
                  width: ripple.size,
                  height: ripple.size,
                  backgroundColor: color,
                  position: "absolute",
                  borderRadius: "100%",
                }}
              />
            );
          })}
      </AnimatePresence>
    </div>
  );
};
