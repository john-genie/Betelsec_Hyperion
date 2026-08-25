'use client';

import { motion } from 'framer-motion';
import { Shield, BrainCircuit, Network, Microscope, GraduationCap, Cpu } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import placeholderData from '@/app/lib/placeholder-images.json';

export default function AboutPage() {
  const images = placeholderData.about;

  // JSON-LD for SEO: This helps Google understand who the founder/CEO is.
  const founderJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Sidde Karthik Yadav",
    "alternateName": ["Karthik Sidde", "Sidde karthik Yadav"],
    "jobTitle": "CEO, Founder & Chief Architect",
    "worksFor": {
      "@type": "Organization",
      "name": "BetelSec",
      "url": "https://betelsec.com",
      "logo": "https://betelsec.com/logo.png",
      "description": "High-fidelity cybersecurity platform pioneering formally-verified, quantum-safe security for critical infrastructure.",
      "foundingDate": "2024",
      "founder": { "@type": "Person", "name": "Sidde Karthik Yadav" }
    },
    "description": "CEO and visionary architect of the Formally verified Hybrid post-quantum sidecar proxy at BetelSec. Dedicated three years to mastering F* (F-Star) proof-oriented programming to pioneer formally-verified, quantum-safe defense systems for sovereign critical infrastructure.",
    "image": "https://betelsec.com/founder.jpg",
    "url": "https://betelsec.com/about",
    "knowsAbout": [
      "Post-Quantum Cryptography",
      "Formal Verification",
      "F* Programming Language",
      "Cybersecurity",
      "ML-KEM",
      "X25519",
      "Hybrid Cryptographic Handshakes",
      "Critical Infrastructure Security"
    ],
    "sameAs": []
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "BetelSec",
    "url": "https://betelsec.com",
    "logo": "https://betelsec.com/logo.png",
    "description": "High-fidelity cybersecurity platform pioneering formally-verified, quantum-safe security for critical infrastructure through the Formally verified Hybrid post-quantum sidecar proxy.",
    "founder": {
      "@type": "Person",
      "name": "Sidde Karthik Yadav",
      "url": "https://betelsec.com/about"
    },
    "foundingDate": "2024",
    "areaServed": "Worldwide",
    "knowsAbout": ["Post-Quantum Cryptography", "Formal Verification", "Cybersecurity"]
  };

  return (
    <div className="bg-background min-h-screen relative overflow-hidden font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(founderJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      
      {/* Decorative Grid */}
      <div className="absolute inset-0 hero-grid-background opacity-20 pointer-events-none" />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative z-10">
        <div className="container px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-[10px] font-mono font-bold text-primary/70 uppercase tracking-[0.4em] mb-8"
          >
            Sovereign Origin
          </motion.div>
          
          <h1 className="text-4xl font-bold tracking-tighter md:text-7xl mb-6">
            Architecting <br className="hidden md:block" /> Digital Sovereignty
          </h1>
          
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground font-light leading-relaxed mb-12">
            BetelSec is a high-fidelity cybersecurity platform pioneering formally-verified, 
            quantum-safe security for critical infrastructure through the Formally verified Hybrid post-quantum sidecar proxy.
          </p>
        </div>
      </section>

      {/* Founder spotlight - Sidde karthik Yadav */}
      <section className="py-24 relative z-10 border-t border-primary/5 bg-secondary/10">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-primary/10 shadow-2xl bg-secondary"
            >
              <Image
                src="/founder.jpg"
                alt="Sidde karthik Yadav - CEO & Founder of BetelSec"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 p-6 rounded-xl bg-background/40 backdrop-blur-md border border-primary/10">
                <h3 className="text-xl font-bold tracking-tighter uppercase font-mono text-glow">Sidde karthik Yadav</h3>
                <p className="text-[10px] font-mono text-primary/60 uppercase tracking-widest mt-1">CEO, Founder & Chief Architect</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-3 text-primary/40 uppercase font-mono text-xs tracking-[0.3em]">
                <Microscope className="h-4 w-4" /> Strategic Research
              </div>
              
              <h2 className="text-3xl font-bold tracking-tighter md:text-5xl">The Visionary <br /> Behind Project Ouroboros</h2>
              
              <div className="space-y-6 text-muted-foreground leading-relaxed font-light text-lg">
                <p>
                  The mission to safeguard sovereign interests from the inevitable quantum horizon 
                  began with a singular, relentless pursuit. <strong>Sidde karthik Yadav</strong>, the CEO and founder of BetelSec, 
                  dedicated three intensive years to the mastery of <strong>proof-oriented programming languages</strong>.
                </p>
                <p>
                  Focusing specifically on <strong>F* (F-Star)</strong>, he architected the foundations of what would 
                  become the <strong>Formally verified Hybrid post-quantum sidecar proxy</strong>. His vision shifted the security paradigm 
                  from reactive patching to <strong>mathematical certainty</strong>, proving protocols correct before a single line of production code is deployed.
                </p>
                <p>
                  Ultimately, the strategic mandate to protect the future from quantum acceleration risks—and the necessity 
                  of <strong>Hybrid handshakes (X25519 + ML-KEM)</strong>—originated from his dedication. 
                  He laid the groundwork for a secure world, one proof at a time.
                </p>
              </div>

              <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="flex items-center gap-4 p-4 rounded-xl border border-primary/10 bg-primary/5">
                    <GraduationCap className="h-8 w-8 text-primary/20 shrink-0" />
                    <div>
                      <p className="text-[10px] font-mono text-primary/60 uppercase">Specialization</p>
                      <p className="text-sm font-bold">F* (F-Star) Logic</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4 p-4 rounded-xl border border-primary/10 bg-primary/5">
                    <Shield className="h-8 w-8 text-primary/20 shrink-0" />
                    <div>
                      <p className="text-[10px] font-mono text-primary/60 uppercase">Legacy</p>
                      <p className="text-sm font-bold">Project Ouroboros Middleware</p>
                    </div>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-24 relative z-10 border-t border-primary/5">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tighter uppercase font-mono mb-4">Foundation of Truth</h2>
            <p className="text-muted-foreground font-light max-w-2xl mx-auto">
              Built on the rigorous research of our CEO, Project Ouroboros utilizes a 5-layer pipeline proven to ensure absolute data integrity.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl border border-primary/10 bg-secondary/30 hover:border-primary/30 transition-all group">
              <Cpu className="h-8 w-8 text-primary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-4 uppercase font-mono">Formal Logic</h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-light">
                Utilizing F* to prove protocol state machines correct, eliminating entire classes of vulnerabilities at the design level.
              </p>
            </div>
            <div className="p-8 rounded-2xl border border-primary/10 bg-secondary/30 hover:border-primary/30 transition-all group">
              <Shield className="h-8 w-8 text-primary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-4 uppercase font-mono text-glow">Hybrid Handshakes</h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-light">
                Implementation of X25519 + ML-KEM hybrid handshakes for defense-in-depth against both classical and quantum adversaries.
              </p>
            </div>
            <div className="p-8 rounded-2xl border border-primary/10 bg-secondary/30 hover:border-primary/30 transition-all group">
              <Network className="h-8 w-8 text-primary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-4 uppercase font-mono">Steel Isolation</h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-light">
                Isolation of cryptographic logic using Steel separation logic, ensuring kernel-level security and total key isolation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 relative z-10 bg-secondary/20 border-t border-primary/5">
        <div className="container px-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter uppercase font-mono mb-8">Secure the Future</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-12 font-light text-lg">
            Under the vision of Sidde karthik Yadav, BetelSec is defining the standards of the quantum-safe era. 
            Consult with our specialists to migrate your high-stakes infrastructure today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="h-14 px-12 font-mono tracking-[0.2em] uppercase text-xs">
              <Link href="/contact">Contact</Link>
            </Button>
            <Button asChild variant="outline" className="h-14 px-12 font-mono tracking-[0.2em] uppercase text-xs border-primary/20 bg-transparent">
              <Link href="/architecture">View Architecture</Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="py-16 text-center text-[10px] font-mono text-muted-foreground/30 uppercase tracking-[0.8em]">
        Verified // BetelSec Corporate
      </div>
    </div>
  );
}
