'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Preloader from '@/components/preloader';
import { gsap } from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const [isLoading, setIsLoading] = useState(true);

  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorOutlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // --- Cursor Logic ---
    const dot = cursorDotRef.current;
    const outline = cursorOutlineRef.current;

    if (!dot || !outline) return;

    gsap.set([dot, outline], { xPercent: -50, yPercent: -50 });

    const initialX = window.innerWidth * (Math.random() * 0.3 + 0.1);
    const initialY = window.innerHeight * (Math.random() * 0.3 + 0.1);

    const pos = { x: initialX, y: initialY };
    const mouse = { x: initialX, y: initialY };
    const speed = 0.1;

    const xSetDot = gsap.quickSetter(dot, 'x', 'px');
    const ySetDot = gsap.quickSetter(dot, 'y', 'px');
    const xSetOutline = gsap.quickSetter(outline, 'x', 'px');
    const ySetOutline = gsap.quickSetter(outline, 'y', 'px');

    const interactiveSelector =
      'a, button, [role="button"], input, textarea, select, [role="menuitem"], [role="menuitemradio"], [role="menuitemcheckbox"]';

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      
      const target = e.target as HTMLElement;
      const isInteractive = target.closest(interactiveSelector);

      if (isInteractive) {
        outline.classList.add('is-interactive');
      } else {
        outline.classList.remove('is-interactive');
      }
    };
    
    const handleMouseDown = () => {
        gsap.to(outline, { scale: 0.8, duration: 0.15 });
    };

    const handleMouseUp = () => {
        gsap.to(outline, { scale: 1, duration: 0.3, ease: 'back.out(1.7)' });
    };

    const ticker = gsap.ticker;
    const render = () => {
      const dt = 1.0 - Math.pow(1.0 - speed, ticker.deltaRatio());
      pos.x += (mouse.x - pos.x) * dt;
      pos.y += (mouse.y - pos.y) * dt;
      xSetOutline(pos.x);
      ySetOutline(pos.y);
      xSetDot(mouse.x);
      ySetDot(mouse.y);
    };

    ticker.add(render);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      ticker.remove(render);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const mainContentVariants = {
    hidden: {
      opacity: 0,
      scale: 1.05,
      filter: 'blur(8px)',
    },
    visible: {
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <>
      <AnimatePresence>
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <div className="cursor-container">
        <div className="cursor-dot" ref={cursorDotRef} />
        <div className="cursor-outline" ref={cursorOutlineRef} />
      </div>

      <motion.div
        initial="hidden"
        animate={!isLoading ? 'visible' : 'hidden'}
        variants={mainContentVariants}
      >
        <Header />
        <main>{children}</main>
        {!isHomePage && <Footer />}
      </motion.div>
    </>
  );
}
