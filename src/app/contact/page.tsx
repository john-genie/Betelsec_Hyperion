
'use client';

import { useState, useEffect } from 'react';
import { ContactForm } from '@/components/contact-form';
import { Mail, Linkedin, MapPin, Terminal as TerminalIcon, Activity, Key } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const [bootSequence, setBootSequence] = useState<string[]>([]);
  
  useEffect(() => {
    const sequence = [
      "> INITIATING SECURE UPLINK...",
      "> ESTABLISHING QUANTUM-SAFE TUNNEL...",
      "> BYPASSING STANDARD PROTOCOLS...",
      "> LOCATING BETELSEC COMMAND NODE...",
      "> NODE FOUND: BANGALORE SECTOR",
      "> HANDSHAKE COMPLETE.",
      "> WAITING FOR OPERATOR INPUT..."
    ];
    
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < sequence.length) {
        setBootSequence(prev => [...prev, sequence[currentIndex]]);
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 400);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-background min-h-screen pt-24 pb-12 relative overflow-hidden font-mono selection:bg-primary/30">
      
      {/* Background Matrix/Grid Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary opacity-20 blur-[100px]" />
      </div>

      <div className="container relative z-10 px-4">
        
        {/* Header Terminal */}
        <div className="mb-12 border border-primary/20 bg-background/50 p-6 backdrop-blur-sm relative">
          <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary" />
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-primary" />
          
          <div className="flex items-center gap-3 mb-6 border-b border-primary/20 pb-4">
            <TerminalIcon className="text-primary w-5 h-5 animate-pulse" />
            <h1 className="text-lg md:text-xl font-bold uppercase tracking-[0.3em] text-primary">
              Global Command Interface
            </h1>
            <div className="ml-auto flex items-center gap-2">
              <span className="h-2 w-2 bg-destructive rounded-full animate-pulse" />
              <span className="text-[10px] uppercase text-destructive tracking-widest hidden sm:inline-block">Encrypted Link Active</span>
            </div>
          </div>
          
          <div className="space-y-1 text-xs md:text-sm text-primary/80">
            {bootSequence.map((line, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={idx === bootSequence.length - 1 ? "animate-pulse" : ""}
              >
                {line}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Command Details & Radar */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Radar Simulation Component */}
            <div className="border border-primary/20 bg-background/50 p-6 relative overflow-hidden aspect-square max-h-[400px] flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0,var(--background)_100%)] z-10" />
              
              {/* Radar Rings */}
              <div className="absolute w-[80%] h-[80%] rounded-full border border-primary/20" />
              <div className="absolute w-[50%] h-[50%] rounded-full border border-primary/20" />
              <div className="absolute w-[20%] h-[20%] rounded-full border border-primary/40 bg-primary/5" />
              
              {/* Crosshairs */}
              <div className="absolute w-full h-[1px] bg-primary/20" />
              <div className="absolute h-full w-[1px] bg-primary/20" />
              
              {/* Sweeper */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute w-[50%] h-[50%] origin-bottom-right bottom-[50%] right-[50%] bg-gradient-to-t from-primary/30 to-transparent border-r border-primary/50 z-0"
              />
              
              {/* Target Node (Bangalore) */}
              <motion.div 
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 1, 0.5, 1], scale: [0.5, 1.2, 1, 1] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                className="absolute top-[40%] right-[35%] w-2 h-2 bg-destructive rounded-full z-20 shadow-[0_0_10px_hsl(var(--destructive))]"
              />
              
              <div className="absolute top-4 left-4 z-20 text-[10px] text-primary/60 tracking-widest uppercase">
                Satellite Uplink <br/>
                <span className="text-primary font-bold">SYS_ACTIVE</span>
              </div>
            </div>

            {/* Comms Block */}
            <div className="border border-primary/20 bg-background/50 p-6 relative group">
              <div className="absolute -left-[1px] top-4 bottom-4 w-[2px] bg-primary/50 transition-all group-hover:bg-primary" />
              <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-6 flex items-center gap-2">
                <Activity className="w-4 h-4" /> Comms Directory
              </h3>
              
              <div className="space-y-6">
                <div>
                  <div className="text-[10px] text-primary/50 uppercase tracking-widest mb-1">Primary Node</div>
                  <div className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                    BETELSEC COMMAND<br/>
                    10TH MAIN RD, 4TH BLOCK,<br/>
                    KORAMANGALA, BENGALURU,<br/>
                    KARNATAKA 560034
                  </div>
                  <div className="text-xs text-destructive mt-2 flex items-center gap-2">
                    <MapPin className="w-3 h-3" /> COORDS: 12.9352° N, 77.6245° E
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-primary/10">
                  <a href="mailto:karthik@betelsec.com" className="group/link block">
                    <div className="text-[9px] text-primary/50 uppercase tracking-widest mb-1 flex items-center gap-1">
                      <Mail className="w-3 h-3" /> Email
                    </div>
                    <div className="text-xs truncate text-muted-foreground group-hover/link:text-primary transition-colors">
                      karthik@betelsec.com
                    </div>
                  </a>
                  <a href="https://www.linkedin.com/company/betelsec/" target="_blank" rel="noopener noreferrer" className="group/link block">
                    <div className="text-[9px] text-primary/50 uppercase tracking-widest mb-1 flex items-center gap-1">
                      <Linkedin className="w-3 h-3" /> Network
                    </div>
                    <div className="text-xs truncate text-muted-foreground group-hover/link:text-primary transition-colors">
                      /company/betelsec/
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Encrypted Form */}
          <div className="lg:col-span-7">
            <div className="border border-primary/30 bg-background/80 p-6 md:p-8 relative shadow-[0_0_30px_hsl(var(--primary)/0.05)]">
              {/* Scanner Line */}
              <motion.div
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-[1px] bg-primary/20 blur-[1px] z-20 pointer-events-none"
              />
              
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-primary/20">
                <h2 className="text-xl font-bold tracking-[0.2em] uppercase text-foreground flex items-center gap-2">
                  <Key className="w-5 h-5 text-primary" />
                  Secure Payload
                </h2>
                <div className="text-[10px] text-primary/60 uppercase tracking-widest">
                  AES-256-GCM
                </div>
              </div>

              <div className="relative z-10">
                <ContactForm />
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
