import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useMediaQuery } from '../hooks/useMediaQuery';

export interface ImageFanOutProps {
  images: string[];
}

export const ImageFanOut: React.FC<ImageFanOutProps> = ({ images }) => {
  const isMobile = useMediaQuery('(max-width: 640px)');
  const [activeId, setActiveId] = useState<'center' | 'right' | 'left'>('center');

  const cards = [
    { id: 'center', img: images[0] },
    { id: 'right', img: images[1] },
    { id: 'left', img: images[2] },
  ] as const;

  const positionsMap = {
    center: { center: 'focal', right: 'right', left: 'left' },
    right: { center: 'left', right: 'focal', left: 'right' },
    left: { center: 'right', right: 'left', left: 'focal' }
  } as const;

  const getVariants = (pos: 'focal' | 'right' | 'left', originalId: string) => {
    const hidden = {
      x: 0,
      y: 0,
      rotate: originalId === 'center' ? -1 : originalId === 'right' ? 1 : -2.5,
      zIndex: originalId === 'center' ? 30 : originalId === 'right' ? 20 : 10,
      scale: 1,
      opacity: 0,
    };

    let visible = {};
    const transition = { ease: [0.25, 1, 0.5, 1], duration: 1.0 };

    if (pos === 'focal') {
      visible = {
        x: 0,
        y: isMobile ? -100 : -140,
        rotate: 0,
        zIndex: 55,
        scale: 1.03,
        opacity: 1,
        transition
      };
    } else if (pos === 'right') {
      visible = {
        x: isMobile ? 75 : 210,
        y: isMobile ? 45 : 75,
        rotate: isMobile ? 5 : 7,
        zIndex: 25,
        scale: 0.98,
        opacity: 1,
        transition
      };
    } else if (pos === 'left') {
      visible = {
        x: isMobile ? -75 : -210,
        y: isMobile ? 55 : 95,
        rotate: isMobile ? -5 : -7,
        zIndex: 20,
        scale: 0.98,
        opacity: 1,
        transition
      };
    }

    return { hidden, visible };
  };

  return (
    <div className="w-full flex items-center justify-center min-h-[450px] md:min-h-[550px] perspective-[1500px] overflow-visible py-16 relative z-30">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-100px" }}
        className="relative w-64 h-80 md:w-80 md:h-[26rem] flex items-center justify-center"
      >
        {cards.map((card, i) => {
          const pos = positionsMap[activeId][card.id];
          const variants = getVariants(pos, card.id);
          
          return (
            <motion.div
              key={card.id}
              variants={variants}
              onClick={() => setActiveId(card.id)}
              className="absolute w-full h-full cursor-pointer transform-gpu will-change-transform rounded-2xl md:rounded-[2rem] drop-shadow-[0_15px_30px_rgba(0,0,0,0.18)] hover:drop-shadow-[0_25px_40px_rgba(0,0,0,0.25)] transition-shadow duration-300"
              whileHover={{ scale: pos === 'focal' ? 1.05 : 1.01 }}
            >
               {/* Ambient Continuous Floating Physics inside the card */}
               <motion.div
                 animate={{
                   y: [0, -18, 0],
                   rotate: [0, 0.8, 0],
                 }}
                 transition={{
                   duration: 5 + i * 0.4,
                   repeat: Infinity,
                   ease: "easeInOut",
                 }}
                 className="w-full h-full rounded-2xl md:rounded-[2rem] overflow-visible"
               >
                 <img
                   src={card.img}
                   alt={`Presentation ${card.id}`}
                   className="w-full h-full object-contain scale-[1.6] sm:scale-[1.8] pointer-events-none"
                 />
               </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};
