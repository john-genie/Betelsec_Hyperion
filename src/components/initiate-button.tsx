'use client';

import { motion } from 'framer-motion';
import { Crosshair } from 'lucide-react';

interface InitiateButtonProps {
  onClick: () => void;
}

export function InitiateButton({ onClick }: InitiateButtonProps) {
  return (
    <div className="relative flex items-center justify-center">
      {/* 1. Tactical Sonar Splash - Radiates outwards on hover */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.5 }}
            whileHover={{
              opacity: [0, 0.4, 0],
              scale: [1, 3.5],
              transition: {
                duration: 1.8,
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeOut"
              }
            }}
            className="absolute h-12 w-12 rounded-full border border-primary/40 bg-primary/5 blur-[1px]"
          />
        ))}
      </div>

      <motion.button
        onClick={onClick}
        whileHover="hover"
        whileTap="tap"
        initial="initial"
        animate="floating"
        variants={{
          initial: { scale: 1, y: 0 },
          floating: {
            y: [0, -6, 0],
            transition: {
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }
          },
          hover: { 
            scale: 1.02, 
            y: -8,
            transition: { type: 'spring', stiffness: 400, damping: 15 }
          },
          tap: { scale: 0.98, y: -2 }
        }}
        className="group relative flex items-center justify-center gap-3 overflow-hidden rounded-lg border border-primary/20 bg-background/40 px-8 py-4 text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-primary backdrop-blur-3xl transition-all duration-500 hover:border-primary/60 hover:shadow-[0_0_60px_hsl(var(--primary)/0.2)]"
      >
        {/* 2. Inner Laser Grid - Reactive movement */}
        <div className="absolute inset-0 z-0 opacity-15 group-hover:opacity-30 transition-opacity">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.2)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.2)_1px,transparent_1px)] bg-[size:8px_8px]" />
          <motion.div 
            animate={{ x: [0, 8, 0], y: [0, -8, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent"
          />
        </div>

        {/* 3. Constant Vertical Laser Sweep */}
        <motion.div
          animate={{ top: ['-100%', '200%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 right-0 h-[1px] bg-primary/50 blur-[1px] z-20 shadow-[0_0_12px_hsl(var(--primary))]"
        />

        <span className="relative z-10 text-glow">Initiate</span>
        
        {/* 4. High-Impact Crosshair - Snap & Scale pulse */}
        <motion.div
          variants={{
            initial: { rotate: 0, scale: 1 },
            hover: { 
              rotate: 90, 
              scale: 1.2,
              transition: { type: 'spring', stiffness: 300, damping: 10 }
            }
          }}
          className="relative z-10 flex items-center justify-center"
        >
          <Crosshair className="h-4 w-4 drop-shadow-[0_0_6px_hsl(var(--primary))]" strokeWidth={2.5} />
          
          {/* Internal Pulse for Crosshair */}
          <motion.div 
            animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-primary/30 rounded-full blur-sm"
          />
        </motion.div>

        {/* 5. HUD Corner Brackets - Animate inwards on hover */}
        <motion.div 
          variants={{ hover: { x: 1, y: 1 } }}
          className="absolute top-0 left-0 h-2 w-2 border-t-2 border-l-2 border-primary/30 group-hover:border-primary/80" 
        />
        <motion.div 
          variants={{ hover: { x: -1, y: 1 } }}
          className="absolute top-0 right-0 h-2 w-2 border-t-2 border-r-2 border-primary/30 group-hover:border-primary/80" 
        />
        <motion.div 
          variants={{ hover: { x: 1, y: -1 } }}
          className="absolute bottom-0 left-0 h-2 w-2 border-b-2 border-l-2 border-primary/30 group-hover:border-primary/80" 
        />
        <motion.div 
          variants={{ hover: { x: -1, y: -1 } }}
          className="absolute bottom-0 right-0 h-2 w-2 border-b-2 border-r-2 border-primary/30 group-hover:border-primary/80" 
        />
      </motion.button>
    </div>
  );
}
