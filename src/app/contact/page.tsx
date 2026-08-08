
'use client';

import { useState, useEffect } from 'react';
import { ContactForm } from '@/components/contact-form';
import { Mail, Linkedin, MapPin, Terminal as TerminalIcon, ShieldCheck } from 'lucide-react';
import { InteractiveCard } from '@/components/interactive-card';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const officeAddress = `BETELSEC
10th Main Rd, 4th Block,
Koramangala, Bengaluru,
Karnataka 560034
COORDS: 12.9352° N, 77.6245° E`;

  const [displayedAddress, setDisplayedAddress] = useState('');

  useEffect(() => {
    const intervalId = setInterval(() => {
      setDisplayedAddress((current) => {
        if (current.length < officeAddress.length) {
          return officeAddress.slice(0, current.length + 1);
        }
        clearInterval(intervalId);
        return current;
      });
    }, 25);

    return () => clearInterval(intervalId);
  }, [officeAddress]);

  return (
    <div className="bg-background min-h-screen">
      <section className="pt-24 pb-12 sm:pt-32 sm:pb-16 relative overflow-hidden px-4">
        {/* Decorative Grid */}
        <div className="absolute inset-0 hero-grid-background opacity-20 pointer-events-none" />
        
        <header className="container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-[9px] sm:text-[10px] font-mono font-bold text-primary/70 uppercase tracking-[0.3em] sm:tracking-[0.4em] mb-4 sm:mb-6"
          >
            Contact
          </motion.div>
          <h1 className="text-4xl font-bold tracking-tighter sm:text-7xl lg:text-8xl">
            Secure Contact
          </h1>
          <p className="mx-auto mt-4 sm:mt-6 max-w-2xl text-base sm:text-xl text-muted-foreground font-light px-4">
            Establishing a secure channel for security consultations.
          </p>
        </header>
      </section>

      <section className="bg-secondary/30 py-16 sm:py-24 relative px-4 sm:px-6">
        <div className="container grid grid-cols-1 gap-12 sm:gap-16 lg:grid-cols-2 relative z-10">
          <div className="flex flex-col justify-center space-y-8 sm:space-y-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tighter flex items-center gap-3">
                <TerminalIcon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                Office Location
              </h2>
              <p className="mt-2 text-sm sm:text-base text-muted-foreground font-light">
                Direct access point in the Bangalore sector.
              </p>
              
              <div className="mt-6 sm:mt-8 relative group">
                <div className="absolute -top-2 -left-2 h-4 w-4 border-t-2 border-l-2 border-primary/30" />
                <div className="absolute -bottom-2 -right-2 h-4 w-4 border-b-2 border-r-2 border-primary/30" />
                
                <pre className="p-4 sm:p-6 rounded-lg bg-background/50 font-mono text-[10px] sm:text-sm text-primary/80 whitespace-pre-wrap border border-primary/10 min-h-[10rem] sm:min-h-[12rem] shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
                  {displayedAddress}
                  {displayedAddress.length < officeAddress.length && (
                    <span className="animate-pulse bg-primary/50"> </span>
                  )}
                </pre>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-widest">Email</span>
                </div>
                <a
                  href="mailto:karthik@betelsec.com"
                  className="text-base sm:text-lg text-muted-foreground hover:text-primary transition-colors hover:underline underline-offset-8"
                >
                  karthik@betelsec.com
                </a>
              </div>
              
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <Linkedin className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-widest">LinkedIn</span>
                </div>
                <a
                  href="https://www.linkedin.com/company/betelsec/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base sm:text-lg text-muted-foreground hover:text-primary transition-colors hover:underline underline-offset-8"
                >
                  betelsec / linkedin
                </a>
              </div>
            </div>
          </div>

          <div className="relative mt-8 sm:mt-0">
            <InteractiveCard>
              <div className="relative h-full rounded-2xl bg-background/40 p-6 sm:p-8 shadow-2xl border border-primary/10 backdrop-blur-3xl overflow-hidden">
                <div className="absolute top-4 right-6 sm:right-8 flex items-center gap-2 text-[7px] sm:text-[8px] font-mono font-bold text-primary/30 uppercase tracking-widest">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary/50 animate-pulse" />
                  System Active
                </div>
                
                <ContactForm />

                <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-primary/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <ShieldCheck className="h-3.5 w-3.5 sm:h-4 w-4 text-primary/60" />
                    <span className="text-[7px] sm:text-[8px] font-mono text-muted-foreground uppercase tracking-[0.1em] sm:tracking-[0.2em]">
                      Protocol: ML-KEM-1024
                    </span>
                  </div>
                </div>
              </div>
            </InteractiveCard>
          </div>
        </div>
      </section>
    </div>
  );
}
