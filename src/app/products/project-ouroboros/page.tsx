'use client';

import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Cpu, 
  Layers, 
  Zap, 
  Lock, 
  Network, 
  ArrowRight, 
  FileSearch,
  Fingerprint
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { InteractiveCard } from '@/components/interactive-card';

export default function ProjectOuroborosPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="bg-background min-h-screen relative overflow-hidden font-sans">
      {/* Background elements */}
      <div className="absolute inset-0 hero-grid-background opacity-20 pointer-events-none" />
      <div className="absolute top-1/4 -left-64 h-[500px] w-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Section */}
      <section className="pt-32 pb-24 relative z-10">
        <div className="container px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-[10px] font-mono font-bold text-primary/70 uppercase tracking-[0.4em] mb-8"
          >
            Sovereign Middleware
          </motion.div>
          
          <h1 className="text-5xl font-bold tracking-tighter md:text-8xl mb-8">
            Project Ouroboros <br /> <span className="text-primary/40">Formally verified Hybrid post-quantum sidecar proxy</span>
          </h1>
          
          <p className="mx-auto max-w-2xl text-xl text-muted-foreground font-light leading-relaxed mb-12">
            The world's first formally-verified, quantum-safe cryptographic engine 
            designed for high-stakes digital sovereignty.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="h-14 px-12 font-mono tracking-[0.2em] uppercase text-xs">
              <Link href="/contact">Request Integration</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-14 px-12 font-mono tracking-[0.2em] uppercase text-xs border-primary/20 bg-transparent">
              <Link href="/architecture">View Architecture</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Core Technology: Hybrid Handshakes */}
      <section className="py-24 relative z-10 border-t border-primary/5 bg-secondary/10">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 text-primary/40 uppercase font-mono text-xs tracking-[0.3em]">
                <Lock className="h-4 w-4" /> Technical Standard
              </div>
              <h2 className="text-3xl font-bold tracking-tighter md:text-5xl">Hybrid Handshakes <br /> (X25519 + ML-KEM)</h2>
              <p className="text-lg text-muted-foreground font-light leading-relaxed">
                Project Ouroboros implements a dual-layer cryptographic defense. By combining 
                the classical performance of X25519 with the post-quantum security 
                of ML-KEM (Kyber), we ensure data remains secure today and 
                indecipherable in the quantum future.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-sm font-light text-muted-foreground">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  NIST-Standard Post-Quantum Primitives
                </li>
                <li className="flex items-center gap-3 text-sm font-light text-muted-foreground">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  Protection against "Harvest Now, Decrypt Later"
                </li>
                <li className="flex items-center gap-3 text-sm font-light text-muted-foreground">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  Zero-Latency Overhead for Legacy Apps
                </li>
              </ul>
            </div>
            <div className="relative aspect-square">
               <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl animate-pulse" />
               <InteractiveCard>
                 <div className="h-full w-full rounded-2xl border border-primary/10 bg-background/50 flex flex-col items-center justify-center p-12 text-center backdrop-blur-xl">
                    <Cpu className="h-24 w-24 text-primary mb-8" />
                    <div className="font-mono text-[10px] uppercase tracking-[0.5em] text-primary/40 mb-4">Verification Logic</div>
                    <div className="text-3xl font-bold font-mono tracking-tighter text-glow">STEEL-F*</div>
                    <p className="mt-4 text-xs text-muted-foreground font-light">Memory-safe assembly proofs for kernel isolation.</p>
                 </div>
               </InteractiveCard>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Layer Stack */}
      <section className="py-24 relative z-10">
        <div className="container px-4">
          <div className="text-center mb-20">
            <h2 className="text-3xl font-bold tracking-tighter uppercase font-mono mb-4">The Ouroboros Pipeline</h2>
            <p className="text-muted-foreground font-light max-w-2xl mx-auto">
              Our 5-layer strategic architecture provides mathematically-proven protection 
              across the entire data lifecycle.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                icon: BinaryIcon,
                title: "Jasmin Assembly",
                desc: "Machine-level proofs ensuring low-level primitives are free of side-channel leaks."
              },
              {
                icon: CodeIcon,
                title: "F* Logic",
                desc: "Protocol state machines proven correct using high-fidelity formal logic."
              },
              {
                icon: Layers,
                title: "TCB Isolation",
                desc: "Privilege separation that isolates cryptographic logic from general application memory."
              },
              {
                icon: Zap,
                title: "Active Reconstruction",
                desc: "Real-time protocol sanitization to neutralize malformed packet attacks."
              },
              {
                icon: FileSearch,
                title: "Sovereign Audit",
                desc: "Tamper-proof lifecycle logging signed with post-quantum digital signatures."
              },
              {
                icon: Fingerprint,
                title: "ML-KEM-1024",
                desc: "Implementation of the most robust lattice-based key encapsulation mechanism."
              }
            ].map((item, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <InteractiveCard>
                  <div className="h-full p-8 rounded-xl border border-primary/10 bg-secondary/20 hover:border-primary/40 transition-all group">
                    <item.icon className="h-8 w-8 text-primary/60 mb-6 group-hover:scale-110 group-hover:text-primary transition-all" />
                    <h3 className="text-lg font-bold mb-4 uppercase font-mono tracking-wider">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed font-light">{item.desc}</p>
                  </div>
                </InteractiveCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Case Studies / Callout */}
      <section className="py-24 relative z-10 bg-primary/5 border-t border-primary/10">
        <div className="container px-4">
          <div className="mx-auto max-w-4xl rounded-3xl border border-primary/20 bg-background/50 p-12 text-center backdrop-blur-3xl overflow-hidden relative">
            <div className="absolute inset-0 hero-grid-background opacity-10" />
            <h2 className="text-3xl font-bold tracking-tighter mb-6 relative z-10">Integrate Digital Sovereignty</h2>
            <p className="text-lg text-muted-foreground font-light mb-10 relative z-10">
              The Project Ouroboros Formally verified Hybrid post-quantum sidecar proxy is designed for rapid deployment into existing defense and financial 
              infrastructure. No source code changes required for legacy applications.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <Button asChild size="lg" className="h-14 px-12 font-mono tracking-[0.2em] uppercase text-xs">
                <Link href="/contact" className="flex items-center">
                  Consult Specialists <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="py-12 text-center text-[10px] font-mono text-muted-foreground/30 uppercase tracking-[0.8em]">
        End Profile // Project Ouroboros v4.2
      </div>
    </div>
  );
}

// Minimal icons for the component
function BinaryIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="3" rx="2"/><path d="M10 7h2v10h-2"/><path d="M8 21h8"/><path d="M8 3h8"/>
    </svg>
  );
}

function CodeIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
    </svg>
  );
}
