
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Logo } from '../icons/logo';
import { motion } from 'framer-motion';

const FlipLink = ({ children, href }: { children: string; href: string }) => {
  return (
    <Link href={href} className="relative inline-block text-sm font-medium transition-colors hover:text-primary text-foreground/80">
      <motion.span
        initial="initial"
        whileHover="hover"
        className="flex overflow-visible"
      >
        {children.split("").map((char, index) => (
          <motion.span
            key={index}
            variants={{
              initial: { 
                rotateY: 0, 
                skewX: 0, 
                filter: 'blur(0px)',
                scale: 1,
              },
              hover: { 
                rotateY: [0, 180, 360], 
                skewX: [0, -20, 20, 0],
                scale: [1, 1.2, 1],
                filter: ['blur(0px)', 'blur(3px)', 'blur(0px)'],
                transition: { 
                  duration: 0.6, 
                  delay: index * 0.05,
                  ease: "easeInOut"
                } 
              }
            }}
            className="inline-block origin-center"
            style={{ transformStyle: 'preserve-3d', display: 'inline-block' }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.span>
    </Link>
  );
};

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-background/80 backdrop-blur-md border-b' : 'bg-transparent'
      )}
    >
      <div className="container flex h-16 items-center px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg hover:opacity-80 transition-opacity">
          <Logo className="h-6 w-6" />
          <span className="tracking-tight">BetelSec</span>
        </Link>
        
        <nav className="ml-auto flex items-center gap-6">
          <FlipLink href="/about">Team</FlipLink>
          <FlipLink href="/products/project-ouroboros">Products</FlipLink>
          <FlipLink href="/contact">Contact</FlipLink>
        </nav>
      </div>
    </header>
  );
}
