
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Shield,
  Eye,
  Crosshair,
  Landmark,
  DollarSign,
  Network,
  BrainCircuit,
  FlaskConical,
  Hospital,
  ShieldCheck,
  AlertTriangle,
  Lock,
  Skull,
  Zap,
  ArrowRight,
  X,
  Layers,
  Search,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { StrategicPillarCard } from '@/components/strategic-pillar-card';
import { InteractiveCard } from '@/components/interactive-card';
import { PrismAnimation } from '@/components/prism-animation';
import QDayCountdown from '@/components/qday-countdown';
import { InitiateButton } from '@/components/initiate-button';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ThreatChat } from '@/components/threat-chat';

const industries = [
  {
    icon: Landmark,
    title: 'Government & Defense',
    description:
      'Securing national interests and mission-critical operations against high-stakes threats.',
  },
  {
    icon: DollarSign,
    title: 'Financial Institutions',
    description:
      'Protecting financial markets and sensitive economic data from sophisticated adversaries.',
  },
  {
    icon: Network,
    title: 'Critical Infrastructure',
    description:
      'Safeguarding essential services like energy, communications, and transportation systems.',
  },
  {
    icon: BrainCircuit,
    title: 'Technology & IP',
    description:
      'Defending proprietary innovations, trade secrets, and intellectual property from espionage.',
  },
  {
    icon: FlaskConical,
    title: 'Pharmaceuticals',
    description:
      'Protecting proprietary research, clinical trial data, and manufacturing processes.',
  },
  {
    icon: Hospital,
    title: 'Healthcare',
    description:
      'Securing patient records, hospital networks, and connected medical devices.',
  },
];

const pillars = [
  {
    icon: Eye,
    title: 'Anticipate',
    description:
      'Proactive intelligence to identify and map emerging threats before they materialize. We provide clarity.',
  },
  {
    icon: Crosshair,
    title: 'Neutralize',
    description:
      'Active defense strategies and countermeasures to disrupt adversarial campaigns in real-time.',
  },
  {
    icon: Shield,
    title: 'Fortify',
    description:
      'Building long-term resilience through quantum-resistant architecture and continuous security posture enhancement.',
  },
];

const threats = [
  {
    icon: AlertTriangle,
    title: 'Harvest Now, Decrypt Later',
    description: "Adversaries are currently collecting encrypted data. Today's secrets are already tomorrow's vulnerabilities.",
    label: 'THREAT VECTOR',
    detailedInfo: `
      The 'Harvest Now, Decrypt Later' (HNDL) strategy is the most insidious threat of the quantum era. 
      Adversaries are actively recording TLS and SSH sessions across global internet backbone providers. 
      
      This encrypted data—which includes sensitive secrets, proprietary source code, and communications—is indexed and stored in massive hoards. 
      While secure today against classical computers, this data is a ticking time bomb. 
      
      Once a Cryptographically Relevant Quantum Computer (CRQC) is realized, these hoards will be decrypted in seconds, exposing decades of private information. 
      
      Strategic Impact:
      - Retroactive Exposure: Historical communications will be laid bare.
      - Intellectual Property Theft: Decades of R&D can be leapfrogged in a single decryption cycle.
      - Systemic Vulnerability: Strategic data from the 2020s will become transparent to competitors.
      
      This isn't a future risk; it's a current data breach where the exposure is merely deferred. Organizations that fail to implement Hybrid Handshakes (X25519 + ML-KEM) today are effectively gifting their future secrets to their adversaries.
    `
  },
  {
    icon: Lock,
    title: 'Cryptographic Collapse',
    description: 'RSA and ECC—the bedrock of global security—will become mathematically obsolete within the decade.',
    label: 'SYSTEMIC FAILURE',
    detailedInfo: `
      The mathematical problems that underpin modern digital security—Integer Factorization for RSA and the Discrete Logarithm Problem for ECC—are fundamentally vulnerable to Shor's algorithm. 
      
      A sufficiently powerful quantum computer can solve these problems in polynomial time, effectively reducing the security bits of RSA-2048 and ECC-256 to zero. 
      
      This represents a total systemic failure of the Public Key Infrastructure (PKI) that secures global web traffic, financial transactions, and secure identity systems. 
      
      Technical Reality:
      - Identity Erasure: Digital signatures used for code signing and document authentication will become forged effortlessly.
      - Financial Meltdown: The integrity of blockchain and traditional banking ledgers depends on these algorithms.
      - Critical Shutdown: Industrial control systems (ICS) using legacy hardcoded certificates will be permanently exposed.
      
      The transition to Post-Quantum Cryptography (PQC) is a race against time. Standards like NIST FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA) are no longer optional extras; they are the new minimum requirements for digital survival.
    `
  },
  {
    icon: Skull,
    title: 'Strategic Subversion',
    description: 'Compromised secrets and intellectual property lead to the total erosion of organizational integrity.',
    label: 'EXISTENTIAL RISK',
    detailedInfo: `
      The loss of cryptographic integrity is, fundamentally, a loss of control. 
      When an adversary can decrypt critical communications, they gain total visibility into operations. 
      
      This allows for 'Strategic Subversion'—the ability to leapfrog decades of research and development by stealing intellectual property and operational strategies. 
      
      Existential Risks:
      - Erosion of Integrity: An organization that cannot keep secrets is a nation that cannot protect its assets.
      - Economic Destabilization: Market-moving financial data and corporate secrets harvested years ago can be used to manipulate economies.
      - Operational Neutralization: Command protocols rely on encryption that will be nullified, making defense systems transparent.
      
      For any major entity, the erosion of these secrets means losing the ability to protect its assets, its economy, and its territory. Sovereignty depends on the ability to keep secrets. If those secrets are harvested today and decrypted tomorrow, the strategic advantage is permanently nullified via CRONOS Hybrid Handshakes.
    `
  }
];

export default function Home() {
  const [isInitiated, setIsInitiated] = useState(false);
  const [activeThreat, setActiveThreat] = useState<number | null>(null);

  const handleInitiate = () => {
    setIsInitiated(true);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <div className={cn("relative bg-background min-h-screen font-sans", !isInitiated && "h-screen overflow-hidden")}>
      <AnimatePresence mode="wait">
        {!isInitiated && (
          <motion.section
            key="hero"
            id="hero"
            exit={{ 
              opacity: 0, 
              scale: 1.2, 
              filter: 'brightness(0) blur(20px)',
              transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] } 
            }}
            className="hero-container relative flex h-screen flex-col items-center justify-center overflow-hidden bg-background text-center z-50"
          >
            <div className="absolute inset-0 z-0 hero-grid-background" />

            <div className="container relative z-10 flex flex-col items-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="mb-8"
              >
                <Image
                  src="/logo.png"
                  alt="BetelSec Logo"
                  width={100}
                  height={100}
                  className="object-contain"
                  priority
                />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="mb-8 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-primary/80 backdrop-blur-sm"
              >
                Defense Infrastructure
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="max-w-5xl text-5xl font-black tracking-tighter md:text-7xl lg:text-[7rem] leading-[0.85] uppercase"
              >
                <span className="block font-thin tracking-widest text-xl md:text-3xl lg:text-4xl mb-4 lowercase italic opacity-80">Rethinking</span>
                Tomorrow's <br /> 
                <span className="text-transparent [-webkit-text-stroke:2px_hsl(var(--primary)/0.8)]">Security</span> <br/>
                <span className="block text-4xl font-black tracking-widest mt-4">Today.</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="mt-6 sm:mt-8 max-w-3xl text-[10px] sm:text-xs text-primary/70 md:text-sm tracking-[0.2em] sm:tracking-[0.4em] font-mono uppercase text-glow"
              >
                Post-Quantum Resilience
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="mt-12 sm:mt-16"
              >
                <InitiateButton onClick={handleInitiate} />
              </motion.div>
            </div>
          </motion.section>
        )}

        {isInitiated && (
          <motion.div
            key="briefing"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="relative z-10"
          >
            <motion.section 
              variants={itemVariants} 
              className="bg-background py-16 sm:py-32 relative z-20 overflow-hidden min-h-[500px] sm:min-h-[700px]"
            >
              <div className="container relative min-h-[400px] sm:min-h-[600px] flex flex-col justify-center">
                  <AnimatePresence mode="wait">
                    {activeThreat === null ? (
                      <motion.div
                        key="grid"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="mx-auto max-w-3xl text-center mb-12 sm:mb-20">
                          <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-2 mb-4 sm:mb-6 px-3 py-1 rounded-full bg-destructive/10 border border-destructive/20 text-[9px] sm:text-[10px] font-mono font-bold text-destructive uppercase tracking-widest"
                          >
                            <AlertTriangle className="h-3 w-3" /> Systemic Risk Advisory
                          </motion.div>
                          <h2 className="text-3xl font-bold tracking-tighter mb-4 sm:mb-6 sm:text-5xl">Threat Analysis</h2>
                          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed px-4 font-light">
                            The transition to quantum-safe architecture is a mandatory response to these emerging vectors.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 px-4 sm:px-0">
                          {threats.map((threat, i) => (
                            <div 
                              key={i} 
                              onClick={() => setActiveThreat(i)}
                              className="cursor-pointer h-full"
                            >
                              <InteractiveCard>
                                <div className="h-full p-6 sm:p-8 rounded-xl border border-destructive/10 bg-destructive/5 hover:bg-destructive/15 transition-all group active:scale-95">
                                  <threat.icon className="h-8 w-8 sm:h-10 sm:w-10 mb-4 sm:mb-6 transition-transform group-hover:scale-110 text-destructive" />
                                  <div className="text-[9px] sm:text-[10px] font-mono font-bold text-destructive/60 uppercase tracking-widest mb-2">{threat.label}</div>
                                  <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">{threat.title}</h3>
                                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light">{threat.description}</p>
                                  <div className="mt-4 sm:mt-6 flex items-center text-[9px] sm:text-[10px] font-mono font-bold text-primary/50 uppercase tracking-widest group-hover:text-primary transition-colors">
                                    Analyze Risk <ArrowRight className="ml-2 h-3 w-3" />
                                  </div>
                                </div>
                              </InteractiveCard>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="detail"
                        initial={{ opacity: 0, y: 100, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -100, scale: 1.05 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="relative z-30 p-6 sm:p-12 rounded-2xl border border-primary/10 bg-secondary/80 backdrop-blur-3xl shadow-2xl overflow-hidden"
                      >
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => setActiveThreat(null)}
                          className="absolute top-4 right-4 sm:top-6 sm:right-6 text-primary/60 hover:text-primary hover:bg-primary/10 z-50"
                        >
                          <X className="mr-1 sm:mr-2 h-4 w-4" /> <span className="text-[10px] sm:text-sm uppercase font-mono tracking-widest">Close</span>
                        </Button>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-16 items-start">
                          <div className="lg:col-span-12 space-y-12">
                            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-primary/10 pb-8">
                              <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                  {(() => {
                                    const Icon = threats[activeThreat].icon;
                                    return <Icon className="h-8 w-8 text-destructive" />;
                                  })()}
                                </div>
                                <h2 className="text-3xl sm:text-6xl font-bold tracking-tighter">{threats[activeThreat].title}</h2>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 sm:gap-20">
                              <div className="space-y-8">
                                <h3 className="text-xs font-mono font-bold text-primary/40 uppercase tracking-[0.5em] flex items-center gap-2">
                                  <Search className="h-3 w-3" /> Briefing
                                </h3>
                                <div className="text-sm sm:text-base text-muted-foreground leading-relaxed font-light space-y-6">
                                  {threats[activeThreat].detailedInfo.split('\n').map((line, idx) => (
                                    <p key={idx} className={cn(line.includes(':') && !line.startsWith('-') ? "text-foreground font-bold text-lg sm:text-xl mt-8" : "")}>
                                      {line}
                                    </p>
                                  ))}
                                </div>
                              </div>

                              <div className="space-y-8">
                                <h3 className="text-xs font-mono font-bold text-primary/40 uppercase tracking-[0.5em] flex items-center gap-2">
                                  <Zap className="h-3 w-3" /> Research Assistant
                                </h3>
                                <ThreatChat threatTitle={threats[activeThreat].title} />
                                <div className="p-4 rounded-lg bg-primary/5 border border-primary/10">
                                   <div className="flex items-center gap-3 mb-2">
                                     <ShieldCheck className="h-4 w-4 text-primary" />
                                     <span className="text-[10px] font-mono font-bold uppercase tracking-widest">Strategy</span>
                                   </div>
                                   <p className="text-[11px] text-muted-foreground leading-relaxed">
                                     Deploy **CRONOS** to neutralize this vector via Hybrid Handshakes (X25519 + ML-KEM).
                                   </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
              </div>
            </motion.section>

            <motion.section 
              variants={itemVariants} 
              className="bg-background py-16 sm:py-32"
            >
              <div className="container grid items-center gap-12 sm:gap-16 md:grid-cols-2 px-6 sm:px-8">
                  <div className="relative flex items-center justify-center md:order-last">
                      <div className="absolute inset-0 bg-primary/10 rounded-full blur-[60px] sm:blur-[80px] animate-pulse pointer-events-none" />
                      <div className="w-full max-w-[280px] sm:max-w-md">
                        <PrismAnimation />
                      </div>
                  </div>
                  <div className="text-center md:text-left">
                      <h3 className="text-primary font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-4">Defense</h3>
                      <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter mb-4 sm:mb-6">Proven Data Integrity</h2>
                      <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed font-light">
                          <strong>CRONOS</strong> is the first formally-verified post-quantum cryptographic middleware. Secure legacy infrastructure through an architecturally isolated Vault/Worker model.
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-8 sm:mb-10 text-left">
                          <li className="flex items-center gap-3 text-xs font-mono">
                              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                              <span>HYBRID HANDSHAKES</span>
                          </li>
                          <li className="flex items-center gap-3 text-xs font-mono">
                              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                              <span>JASMIN ASSEMBLY</span>
                          </li>
                          <li className="flex items-center gap-3 text-xs font-mono">
                              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                              <span>F* PROTOCOL LOGIC</span>
                          </li>
                          <li className="flex items-center gap-3 text-xs font-mono">
                              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                              <span>STEEL ISOLATION</span>
                          </li>
                      </ul>
                      <div className="flex justify-center md:justify-start">
                        <motion.div
                          whileHover={{ x: 8 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                        >
                          <Button asChild size="lg" variant="outline" className="group border-primary/20 bg-primary/5 hover:border-primary/50 hover:bg-primary/10 transition-all duration-500 shadow-[0_0_15px_hsl(var(--primary)/0.05)] text-[10px] sm:text-xs px-6 py-6 h-auto">
                            <Link href="/products/psa-engine" className="flex items-center gap-3 font-mono uppercase tracking-widest">
                              <Layers className="h-4 w-4" />
                              Learn More
                              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
                            </Link>
                          </Button>
                        </motion.div>
                      </div>
                  </div>
              </div>
            </motion.section>

            <motion.section
              id="q-day"
              variants={itemVariants}
              className="items-center bg-background overflow-hidden py-16 sm:py-32 text-center"
            >
              <div className="container mx-auto px-4">
                <div className="mx-auto max-w-4xl section-header">
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tighter text-glow md:text-5xl px-4">
                    The Quantum Horizon is Closing
                  </h2>
                  <p className="mt-4 text-sm sm:text-lg text-muted-foreground px-6 font-light">
                    Time is the most critical variable. The countdown to "Q-Day"—the moment today's encryption shatters—has begun.
                  </p>
                </div>

                <div className="my-12 sm:my-20">
                  <QDayCountdown />
                </div>
              </div>
            </motion.section>

            <motion.section
              id="framework"
              variants={itemVariants}
              className="items-center bg-secondary py-16 sm:py-32"
            >
              <div className="container mx-auto px-6 sm:px-4">
                <div className="mx-auto mb-12 sm:mb-20 max-w-3xl text-center section-header">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="inline-block px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-[9px] sm:text-[10px] font-mono font-bold text-primary/70 uppercase tracking-widest mb-4 sm:mb-6"
                  >
                    Methodology
                  </motion.div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tighter md:text-4xl">
                    Security Framework
                  </h2>
                  <p className="mt-4 text-sm sm:text-lg text-muted-foreground font-light">
                    Our comprehensive approach to securing interests in the post-quantum landscape.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
                  {pillars.map((pillar, idx) => (
                    <motion.div 
                      key={pillar.title} 
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.15 }}
                      viewport={{ once: true }}
                      className="h-full"
                    >
                      <StrategicPillarCard pillar={pillar} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.section>
            
            <motion.section
              id="sectors"
              variants={itemVariants}
              className="items-center bg-background py-16 sm:py-32"
            >
              <div className="container mx-auto px-6 sm:px-4">
                <div className="mx-auto mb-12 sm:mb-20 max-w-3xl text-center section-header">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="inline-block px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-[9px] sm:text-[10px] font-mono font-bold text-primary/70 uppercase tracking-widest mb-4 sm:mb-6"
                  >
                    Focus
                  </motion.div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tighter md:text-4xl">
                    Defending Critical Sectors
                  </h2>
                  <p className="mt-4 text-sm sm:text-lg text-muted-foreground font-light">
                    Precision defense for high-stakes environments where security is not optional.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                  {industries.map((industry, idx) => (
                    <motion.div 
                      key={industry.title} 
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <InteractiveCard>
                        <Card className="h-full min-h-[200px] sm:min-h-[240px] border-border/50 bg-secondary/20 text-left transition-all duration-300 flex flex-col justify-center group hover:border-primary/50">
                          <CardHeader className="p-4 sm:p-6">
                            <industry.icon className="mb-3 sm:mb-4 h-6 w-6 sm:h-8 sm:w-8 text-primary transition-transform group-hover:scale-110" />
                            <CardTitle className="text-base sm:text-lg">{industry.title}</CardTitle>
                          </CardHeader>
                          <CardContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                            <p className="text-muted-foreground text-[10px] sm:text-xs leading-relaxed font-light">
                              {industry.description}
                            </p>
                          </CardContent>
                        </Card>
                      </InteractiveCard>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.section>

            <motion.section
              id="cta"
              variants={itemVariants}
              className="flex flex-col items-center justify-center bg-secondary text-foreground py-16 sm:py-32 overflow-hidden relative px-6"
            >
              <div className="absolute inset-0 bg-primary/2 opacity-20 pointer-events-none" />
              
              <div className="container relative z-10 flex flex-1 flex-col items-center justify-center text-center">
                <h2 className="text-3xl sm:text-5xl font-bold tracking-tighter mb-4 sm:mb-6 px-4">
                  Contact
                </h2>
                <p className="mx-auto mb-8 sm:mb-10 max-w-2xl text-base sm:text-lg text-muted-foreground px-4 font-light">
                  Establish a secure channel for security consultations.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
                  <Button asChild size="lg" className="px-10 h-14 text-base sm:text-lg w-full sm:w-auto">
                    <Link href="/contact">
                      Contact
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="px-10 h-14 text-base sm:text-lg border-primary/20 bg-transparent hover:bg-primary/5 w-full sm:w-auto font-mono tracking-widest text-[10px]">
                      <Link href="/blog">Briefings</Link>
                  </Button>
                </div>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
