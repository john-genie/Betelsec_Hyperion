'use client';

import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface TerminalViewProps {
  threatTitle: string;
  threatInfo: string;
}

export function TerminalView({ threatTitle, threatInfo }: TerminalViewProps) {
  const [output, setOutput] = useState('');
  const [phase, setPhase] = useState<'typing-command' | 'analyzing' | 'outputting' | 'done'>('typing-command');
  const [commandText, setCommandText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isCancelled = false;
    
    const runTerminal = async () => {
      const cmd = `./analyze_threat --target "${threatTitle}"`;
      
      // Type command
      for(let i=0; i<=cmd.length; i++) {
         if(isCancelled) return;
         setCommandText(cmd.slice(0, i));
         await new Promise(r => setTimeout(r, 25));
      }
      
      if(isCancelled) return;
      setPhase('analyzing');
      await new Promise(r => setTimeout(r, 800));
      
      if(isCancelled) return;
      setPhase('outputting');
      
      // Type output
      const fullText = threatInfo.trim();
      let currentOutput = "";
      const chunkSize = 4;
      for(let i=0; i<fullText.length; i+=chunkSize) {
         if(isCancelled) return;
         currentOutput += fullText.slice(i, i+chunkSize);
         setOutput(currentOutput);
         if (scrollRef.current) {
           scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
         }
         await new Promise(r => setTimeout(r, 5)); 
      }
      if(isCancelled) return;
      setPhase('done');
    };
    
    runTerminal();
    return () => { isCancelled = true; };
  }, [threatTitle, threatInfo]);

  const renderOutput = () => {
    const lines = output.split('\n');
    return lines.map((line, idx) => {
      const isHeading = line.includes(':') && !line.startsWith('-');
      const trimmed = line.trim();
      if (trimmed.length === 0) return <div key={idx} className="h-4" />;
      return (
        <div key={idx} className={cn(
          "flex gap-4",
          isHeading ? "text-primary font-bold mt-4 mb-2" : "text-primary/70"
        )}>
          {!isHeading && <span className="text-primary/30 select-none">{'>'}</span>}
          <span className="flex-1">{trimmed}</span>
        </div>
      );
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(10px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.4 }}
      className="absolute inset-0 p-6 sm:p-8 rounded-xl border border-primary/20 bg-[#050505] shadow-[0_0_30px_rgba(0,0,0,0.8)] flex flex-col font-mono text-sm"
    >
      {/* Terminal Header */}
      <div className="flex items-center gap-2 border-b border-primary/20 pb-4 mb-4 shrink-0">
        <div className="h-3 w-3 rounded-full bg-destructive/50" />
        <div className="h-3 w-3 rounded-full bg-yellow-500/50" />
        <div className="h-3 w-3 rounded-full bg-green-500/50" />
        <span className="ml-4 text-[10px] sm:text-xs text-primary/40 uppercase tracking-widest">
          terminal_session — {threatTitle.toLowerCase().replace(/\s+/g, '_')}
        </span>
      </div>

      {/* Scrollable content area */}
      <div 
        ref={scrollRef}
        className="overflow-y-auto flex-1 pr-4"
        style={{ scrollbarWidth: 'thin', scrollbarColor: 'hsl(var(--primary)/0.2) transparent' }}
      >
        <div className="space-y-4">
          <div className="text-primary/80 flex items-center gap-2 flex-wrap">
            <span className="text-green-500/70 font-bold">root@ouroboros:~$</span> 
            <span>{commandText}</span>
            {phase === 'typing-command' && <span className="animate-pulse bg-primary/70 w-2 h-4 inline-block translate-y-[2px]" />}
          </div>
          
          {phase !== 'typing-command' && (
            <div className="text-yellow-500/70 opacity-80">
              <div className="animate-pulse">[+] Establishing secure connection...</div>
              {phase !== 'analyzing' && <div>[+] Connection established.</div>}
              {phase === 'analyzing' ? (
                <div className="animate-pulse">[+] Retrieving threat intel database...</div>
              ) : (
                <div>[+] Threat intelligence retrieved.</div>
              )}
              {phase !== 'analyzing' && <div className="mt-4 border-t border-primary/10 pt-4" />}
            </div>
          )}

          {(phase === 'outputting' || phase === 'done') && (
            <div className="text-sm leading-relaxed opacity-90">
              {renderOutput()}
            </div>
          )}
          
          {phase === 'done' && (
            <div className="mt-8 flex items-center gap-2 text-primary/80">
              <span className="text-green-500/70 font-bold">root@ouroboros:~$</span> 
              <span className="animate-pulse bg-primary/70 w-2 h-4 inline-block translate-y-[2px]" />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
