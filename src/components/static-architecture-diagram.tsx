
'use client';

import {
  Binary,
  History,
  Code2,
  ShieldAlert,
  Server,
  Zap,
  Lock,
  Radio,
  Network,
  Vault
} from 'lucide-react';
import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const Layer = ({
  title,
  explanation,
  children,
  className,
  delay = 0,
}: {
  title: string;
  explanation: string;
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.8 }}
    viewport={{ once: true }}
    className={cn('w-full rounded-2xl border border-primary/10 bg-secondary/30 p-4 sm:p-10 relative overflow-hidden backdrop-blur-xl mb-12', className)}
  >
    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
    <div className="mb-8 text-center relative z-10">
      <h2 className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.5em] text-primary/90">
        {title}
      </h2>
      <p className="mx-auto mt-3 max-w-4xl text-center text-[10px] sm:text-[12px] text-muted-foreground italic font-light tracking-wide">
        {explanation}
      </p>
    </div>
    <div className="flex flex-wrap items-stretch justify-center gap-6 sm:gap-12 relative z-10">
      {children}
    </div>
  </motion.div>
);

const Box = ({
  title,
  icon: Icon,
  children,
  className,
  isProduct = false,
  status = "OPERATIONAL"
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  className?: string;
  isProduct?: boolean;
  status?: string;
}) => (
  <motion.div
    whileHover={{ y: -5, scale: 1.02 }}
    className={cn(
      `flex h-full flex-col rounded-xl border p-6 text-left transition-all duration-300 relative group`,
      isProduct
        ? 'border-primary/40 bg-primary/5 text-foreground shadow-[0_0_40px_hsl(var(--primary)/0.1)]'
        : 'border-border/20 bg-background/60',
      className
    )}
  >
    <div className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-primary/20 group-hover:border-primary/60 transition-colors" />
    <div className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-primary/20 group-hover:border-primary/60 transition-colors" />

    <div className="mb-5 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className={cn("p-2 rounded-lg bg-background/50 border", isProduct ? "border-primary/30" : "border-border/30")}>
          <Icon className={cn("h-4 w-4", isProduct ? "text-primary" : "text-muted-foreground")} />
        </div>
        <span className="font-bold text-[10px] sm:text-[12px] tracking-[0.1em] uppercase">{title}</span>
      </div>
      <div className="text-[7px] sm:text-[9px] font-mono font-bold text-primary/40 uppercase">
        {status}
      </div>
    </div>
    <div className="text-[10px] sm:text-[12px] leading-relaxed text-muted-foreground space-y-2 font-sans font-light">
      {children}
    </div>
  </motion.div>
);

const Connector = ({
  speed = 'medium',
  label,
  className,
  vertical = true,
}: {
  speed?: 'fast' | 'medium' | 'slow';
  label?: string;
  className?: string;
  vertical?: boolean;
}) => {
  const duration = speed === 'fast' ? 0.6 : speed === 'slow' ? 1.5 : 1;
  return (
    <div
      className={cn(
        'relative flex items-center justify-center',
        vertical ? 'h-24 w-[2px]' : 'h-[2px] w-24',
        className
      )}
    >
      <div className={cn(
        "absolute inset-0 bg-primary/10",
        vertical ? "w-[1px]" : "h-[1px]"
      )} />
      
      {label && (
        <div className="absolute z-10 whitespace-nowrap rounded-md bg-background/95 px-3 py-1.5 text-[8px] sm:text-[10px] font-mono font-bold text-primary/80 border border-primary/30 uppercase tracking-[0.2em] shadow-2xl backdrop-blur-md">
          {label}
        </div>
      )}

      <motion.div
        animate={vertical ? { y: [-40, 140], opacity: [0, 1, 0] } : { x: [-40, 140], opacity: [0, 1, 0] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
        className={cn(
          "absolute bg-primary shadow-[0_0_15px_hsl(var(--primary))]",
          vertical ? "w-px h-12 top-0" : "h-px w-12 left-0"
        )}
      />
    </div>
  );
};

export function StaticArchitectureDiagram() {
  return (
    <div className="mx-auto w-full max-w-7xl p-4 sm:p-12 font-sans text-foreground">
      <div className="flex flex-col items-center">
        
        <Layer
          title="Lower Core: Formally Verified Foundations"
          explanation="Assembly-level primitives (Jasmin) and Protocol State Machines (F*) proven mathematically correct."
          className="border-primary/20"
        >
          <Box title="L1: Verified Primitives" icon={Binary} className="w-full sm:w-80" status="JASMIN + EASYCRYPT">
            <p>• Hybrid Handshakes (X25519 + ML-KEM)</p>
            <p>• Constant-time machine proofs</p>
            <p>• Side-channel resistance proofs</p>
          </Box>
          <Box title="L2: Protocol Logic" icon={Code2} isProduct className="w-full sm:w-80" status="F* CERTIFIED">
            <p>• Protocol state machine verification</p>
            <p>• Forward secrecy guarantees</p>
            <p>• Replay attack protection proofs</p>
          </Box>
        </Layer>

        <Connector label="STEEL-VERIFIED IPC" speed="fast" />
        
        <Layer 
          title="Mid Stack: Dual-Process Isolation" 
          explanation="Privilege separation using Steel separation logic to isolate keys from application-tier memory."
          className="border-primary/30 bg-primary/5"
          delay={0.2}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full max-w-5xl items-center">
             <div className="lg:col-span-5">
                <Box title="Project Ouroboros VAULT" icon={Vault} isProduct className="border-primary/60" status="ISOLATED CORE">
                  <p className="font-bold text-primary/90 uppercase text-[10px] tracking-widest mb-2">Master Key Isolation</p>
                  <p>• Zero direct network access</p>
                  <p>• Steel Memory Separation Logic</p>
                  <p>• Kernel-enforced memory boundaries</p>
                </Box>
             </div>
             
             <div className="lg:col-span-2 flex justify-center">
                <Connector label="SECURE CHANNEL" vertical={false} className="hidden lg:flex" />
                <Connector label="SECURE CHANNEL" vertical={true} className="lg:hidden" />
             </div>

             <div className="lg:col-span-5">
                <Box title="Project Ouroboros WORKER" icon={Server} className="border-border/40" status="APP PROXY">
                  <p className="font-bold text-muted-foreground uppercase text-[10px] tracking-widest mb-2">Network Agent</p>
                  <p>• Transparent legacy application proxy</p>
                  <p>• Automatic Hybrid PQC upgrade</p>
                  <p>• Sandboxed execution environment</p>
                </Box>
             </div>
          </div>
        </Layer>

        <Connector label="PERSISTENT INTEGRITY" speed="slow" />

        <Layer
          title="Top Layer: Sovereign Audit & Liveness"
          explanation="Tamper-proof logging of all cryptographic lifecycle operations using Dilithium signatures."
          className="border-primary/10"
          delay={0.4}
        >
          <Box title="L5: Sovereign Audit" icon={History} className="w-full sm:w-80" status="ML-DSA-87 SIGNED">
            <p>• Monotonic Append-Only Ledger</p>
            <p>• Post-Quantum Digital Signatures</p>
            <p>• TLA+ Proven Deadlock Freedom</p>
            <p className="text-primary/70 font-mono mt-3 text-[9px] flex items-center gap-2">
              <Zap className="h-3 w-3" /> IMMUTABLE RECOVERY
            </p>
          </Box>
        </Layer>

        <div className="mt-12 flex flex-col items-center gap-6 text-center max-w-3xl">
           <div className="flex items-center gap-6 justify-center">
              <div className="flex items-center gap-2 text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                <Radio className="h-4 w-4" /> LEGACY APP
              </div>
              <Connector vertical={false} className="w-12" />
              <div className="flex items-center gap-2 text-[10px] font-mono text-primary uppercase tracking-widest">
                <Lock className="h-4 w-4" /> Project Ouroboros
              </div>
              <Connector vertical={false} className="w-12" />
              <div className="flex items-center gap-2 text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                <Network className="h-4 w-4" /> SECURE NET
              </div>
           </div>
           <p className="text-[11px] text-muted-foreground italic font-light">
             The Formally verified Hybrid post-quantum sidecar proxy provides transparent Hybrid PQC upgrades for legacy defense infrastructure with zero source code changes.
           </p>
        </div>
      </div>
    </div>
  );
}
