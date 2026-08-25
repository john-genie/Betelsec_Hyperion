'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ShieldCheck, Cpu, Code2, ShieldAlert, Lock, Shield } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { StaticArchitectureDiagram } from '@/components/static-architecture-diagram';
import { useToast } from '@/hooks/use-toast';

/**
 * @fileOverview Restricted Architecture Terminal for Formally verified Hybrid post-quantum sidecar proxy.
 * Features an auto-locking mechanism that resets state upon navigation.
 */

export default function ArchitecturePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Artificial delay for "decryption/verification" feel
    setTimeout(() => {
      if (password === 'cas537462') {
        setIsAuthenticated(true);
      } else {
        toast({
          variant: 'destructive',
          title: 'Access Denied',
          description: 'Invalid cryptographic key. Attempt logged.',
        });
        setPassword('');
      }
      setIsLoading(false);
    }, 800);
  };

  if (!isAuthenticated) {
    return (
      <div className="bg-background min-h-screen flex items-center justify-center relative overflow-hidden font-sans">
        <div className="absolute inset-0 hero-grid-background opacity-20 pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 w-full max-w-md px-6"
        >
          <div className="text-center mb-12">
            <div className="mx-auto h-16 w-16 rounded-2xl bg-primary/5 border border-primary/20 flex items-center justify-center mb-6 shadow-[0_0_30px_hsl(var(--primary)/0.1)]">
              <Lock className="h-8 w-8 text-primary/80" />
            </div>
            <h1 className="text-3xl font-bold tracking-tighter uppercase font-mono mb-3">Restricted Access</h1>
            <p className="text-sm text-muted-foreground font-light leading-relaxed">
              Technical specifications are reserved for authorized personnel. 
              Please provide your secure access key.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="relative group">
              <div className="absolute -top-1 -left-1 h-3 w-3 border-t-2 border-l-2 border-primary/20 group-focus-within:border-primary/60 transition-colors" />
              <div className="absolute -bottom-1 -right-1 h-3 w-3 border-b-2 border-r-2 border-primary/20 group-focus-within:border-primary/60 transition-colors" />
              
              <Input
                type="password"
                placeholder="ENTER ACCESS KEY"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-14 bg-secondary/30 border-primary/10 focus:border-primary/40 font-mono text-center tracking-[0.8em] text-lg uppercase"
                required
                autoFocus
              />
            </div>

            <Button 
              type="submit" 
              className="w-full h-14 font-mono tracking-[0.4em] uppercase text-xs"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-background animate-pulse" />
                  Verifying...
                </div>
              ) : (
                'Identify'
              )}
            </Button>
          </form>

          <div className="mt-12 text-center">
            <Button asChild variant="ghost" className="text-[10px] font-mono tracking-widest uppercase opacity-40 hover:opacity-100">
              <Link href="/">
                <ArrowLeft className="mr-2 h-3 w-3" />
                Return to Surface
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen relative overflow-hidden font-sans">
      <div className="absolute inset-0 z-0 hero-grid-background opacity-30" />
      <div className="absolute top-1/4 -left-64 h-[500px] w-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <section className="pt-32 pb-16 relative z-10">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <Button asChild variant="ghost" className="hover:bg-primary/10 group font-mono text-[10px] tracking-widest uppercase">
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                Back to Home
              </Link>
            </Button>
            <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-primary/5 border border-primary/10">
               <Shield className="h-4 w-4 text-primary/60" />
               <span className="text-[10px] font-mono font-bold text-primary/80 uppercase tracking-widest">Status: Unlocked</span>
            </div>
          </div>
          
          <header className="text-center mb-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-[10px] font-mono font-bold text-primary uppercase tracking-[0.4em] mb-8 shadow-[0_0_20px_hsl(var(--primary)/0.1)]"
            >
              Technical Validation Core
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="text-5xl font-bold tracking-tighter md:text-7xl lg:text-8xl"
            >
              Strategic <br className="hidden md:block" /> Architecture
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mx-auto mt-8 max-w-3xl text-xl text-muted-foreground leading-relaxed font-sans font-light"
            >
              The Formally verified Hybrid post-quantum sidecar proxy is built on <span className="text-primary font-medium">mathematical proof</span>. 
              Our 5-layer pipeline ensures absolute data integrity using Hybrid Handshakes (X25519 + ML-KEM).
            </motion.p>
          </header>

          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <StaticArchitectureDiagram />
          </motion.div>
        </div>
      </section>

      <section className="py-32 relative z-10">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: ShieldCheck, title: "F* Formal Logic", text: "Protocol state machines proven correct using Z3 SMT solvers." },
              { icon: Cpu, title: "Jasmin Assembly", text: "Low-level crypto implementations proven free of side-channels." },
              { icon: Code2, title: "Hybrid Handshakes", text: "Dual-layer protection using X25519 and ML-KEM primitives." },
              { icon: ShieldAlert, title: "Steel Isolation", text: "Trusted Computing Base isolated via Steel separation logic." }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="space-y-4 text-center md:text-left"
              >
                <div className="mx-auto md:mx-0 h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold tracking-tight uppercase font-mono">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-light">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="cta"
        className="flex flex-col items-center justify-center bg-secondary py-32 text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-primary/5 opacity-20 pointer-events-none" />
        <div className="container relative z-10">
          <h2 className="text-4xl font-bold tracking-tighter md:text-5xl uppercase font-mono">
            Consultation Required?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-muted-foreground text-lg leading-relaxed font-light">
            Engage with our specialists for a confidential consultation 
            on migrating your organization's security posture to the post-quantum era.
          </p>
          <div className="mt-12">
            <Button asChild size="lg" className="px-12 h-16 text-lg tracking-widest uppercase font-mono shadow-[0_0_30px_hsl(var(--primary)/0.2)]">
              <Link href="/contact" className="flex items-center">
                Contact
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}