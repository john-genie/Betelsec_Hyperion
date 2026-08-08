'use client';

import { BrainCircuit } from 'lucide-react';
import { InteractiveCard } from './interactive-card';
import { motion } from 'framer-motion';

export function PrismAnimation() {
  return (
    <InteractiveCard className="h-full w-full">
      <div
        className="relative flex h-[400px] w-full max-w-md items-center justify-center rounded-xl border border-primary/10 bg-secondary/20 p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] backdrop-blur-xl overflow-hidden"
        style={{
          transformStyle: 'preserve-3d',
          background:
            'radial-gradient(circle at center, hsl(var(--secondary) / 0.8) 0%, hsl(var(--background)) 100%)',
        }}
      >
        {/* Deep Background Nebula Glow */}
        <div
          className="absolute h-64 w-64 rounded-full bg-primary/5 blur-[100px] animate-pulse-slow"
          style={{ transform: 'translateZ(-150px)' }}
        />

        <div
          className="relative flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* --- CENTRAL CORE --- */}
          <div className="relative animate-float" style={{ transformStyle: 'preserve-3d' }}>
            
            {/* Multi-layered Hexagon Shield */}
            <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
              <svg
                viewBox="0 0 200 200"
                className="h-48 w-48 fill-primary/5 stroke-primary/20 drop-shadow-[0_0_30px_hsl(var(--primary)/0.2)]"
                style={{ transform: 'translateZ(20px)' }}
              >
                <motion.path
                  d="M100 10 L186.6 50 L186.6 150 L100 190 L13.4 150 L13.4 50 Z"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                />
              </svg>
              
              <svg
                viewBox="0 0 200 200"
                className="absolute inset-0 h-48 w-48 fill-none stroke-primary/10"
                style={{ transform: 'translateZ(-10px) scale(1.1)' }}
              >
                <path
                  d="M100 10 L186.6 50 L186.6 150 L100 190 L13.4 150 L13.4 50 Z"
                  strokeWidth="1"
                  strokeDasharray="10 10"
                />
              </svg>
            </div>
            
            {/* The Floating AI Processor */}
            <div className="absolute inset-0 flex items-center justify-center">
               <div 
                 className="relative p-4 rounded-xl bg-background/40 border border-primary/30 backdrop-blur-md shadow-[0_0_40px_hsl(var(--primary)/0.3)] animate-pulse"
                 style={{ transform: 'translateZ(100px)' }}
               >
                 <BrainCircuit
                    className="h-10 w-10 text-primary"
                    strokeWidth={1.2}
                  />
                  {/* Internal Core Glow */}
                  <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full -z-10 animate-pulse" />
               </div>
            </div>
          </div>

          {/* --- DYNAMIC ORBITAL SYSTEMS --- */}
          
          {/* Orbital Plane 1: Transverse */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{ transform: 'translateZ(0px) rotateX(70deg) rotateY(15deg)' }}
          >
            <div className="h-[280px] w-[280px] rounded-full border border-primary/20 border-dashed animate-spin-slow" />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute h-full w-full"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))] blur-[0.5px]" />
            </motion.div>
          </div>

          {/* Orbital Plane 2: Sagittal */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{ transform: 'translateZ(30px) rotateX(-20deg) rotateY(75deg)' }}
          >
            <div className="h-[320px] w-[320px] rounded-full border-t-2 border-b-2 border-primary/30 animate-spin-medium" />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="absolute h-full w-full"
            >
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary))] blur-[0.5px]" />
            </motion.div>
          </div>

          {/* Orbital Plane 3: Coronal */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{ transform: 'translateZ(-40px) rotateZ(45deg)' }}
          >
            <div className="h-[360px] w-[360px] rounded-full border border-primary/5 animate-spin-reverse-slow" />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute h-full w-full"
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 h-3 w-3 border border-primary/40 bg-background/50 rounded-sm rotate-45 shadow-[0_0_8px_hsl(var(--primary)/0.4)]" />
            </motion.div>
          </div>

          {/* Scanning Line Effect */}
          <motion.div
            animate={{ 
              top: ['-100%', '200%'],
              opacity: [0, 1, 0]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              ease: "linear",
              times: [0, 0.5, 1]
            }}
            className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent blur-[1px] -z-10"
            style={{ transform: 'translateZ(-20px)' }}
          />
        </div>
      </div>
    </InteractiveCard>
  );
}