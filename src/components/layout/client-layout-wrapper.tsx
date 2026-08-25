'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Preloader from '@/components/preloader';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { motion, AnimatePresence } from 'framer-motion';

export function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // --- Static Title Logic ---
    document.title = 'Project Ouroboros | Post-Quantum Security';
  }, []);

  const mainContentVariants = {
    hidden: {
      opacity: 0,
      y: 20,
      scale: 0.95,
      filter: 'blur(10px)',
    },
    visible: {
      opacity: 1,
      y: 0,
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
      <AnimatePresence mode="wait">
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <motion.div
        initial="hidden"
        animate={!isLoading ? 'visible' : 'hidden'}
        variants={mainContentVariants}
      >
        <Header />
        <main>
          {children}
        </main>
        {!isHomePage && <Footer />}
      </motion.div>
    </>
  );
}
