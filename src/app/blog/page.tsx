
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal } from 'lucide-react';
import { InteractiveCard } from '@/components/interactive-card';

const blogPosts = [
  {
    slug: 'aiims-delhi-ransomware-attack',
    title: 'AIIMS Delhi Ransomware Attack',
    category: 'CRITICAL INFRASTRUCTURE',
    excerpt: 'An in-depth analysis of the 2022 ransomware attack on India\'s premier medical institution, which crippled operations for weeks.',
  },
  {
    slug: 'air-india-data-breach',
    title: 'Air India Data Breach',
    category: 'SUPPLY CHAIN RISK',
    excerpt: 'A review of the 2021 data breach that affected millions of global passengers, highlighting the severe supply chain risks in aviation.',
  },
  {
    slug: 'kudankulam-nuclear-malware-attack',
    title: 'Kudankulam Nuclear Plant',
    category: 'STATE-SPONSORED THREAT',
    excerpt: 'Examining the malware incident at the Kudankulam Nuclear Power Plant, a stark reminder of critical facility vulnerabilities.',
  },
  {
    slug: 'google-quantum-rsa-breakthrough',
    title: 'Google Quantum RSA Breakthrough',
    category: 'QUANTUM THREAT',
    excerpt: "Analysis of Google's research reducing the estimated quantum computing power needed to break today's encryption standards.",
  },
  {
    slug: 'psiquantum-ecc-reduction',
    title: 'PsiQuantum: 700x ECC Reduction',
    category: 'CRYPTOGRAPHIC COLLAPSE',
    excerpt: 'PsiQuantum has announced a 700-fold reduction in resources needed to break ECC. We unpack the implications for digital signatures.',
  },
  {
    slug: 'nist-pqc-standards-finalized',
    title: 'NIST Finalizes PQC Standards',
    category: 'REGULATORY MANDATE',
    excerpt: 'The future is now. NIST has finalized its first set of PQC standards. Learn why the clock is ticking on RSA and ECC.',
  },
  {
    slug: 'change-healthcare-ransomware-attack',
    title: 'Change Healthcare Crisis',
    category: 'FINANCIAL STABILITY',
    excerpt: 'Analysis of the February 2024 attack that impacted over 100 million patients and highlighted healthcare infrastructure fragility.',
  },
  {
    slug: 'cdk-global-ransomware-attack',
    title: 'CDK Global Hack',
    category: 'ECONOMIC DISRUPTION',
    excerpt: 'The June 2024 attack disabled operations for 15,000 car dealerships, exposing deep vulnerabilities in automotive retail supply chains.',
  },
  {
    slug: 'synnovis-nhs-ransomware-attack',
    title: 'Synnovis/NHS Attack',
    category: 'SOVEREIGN SERVICES',
    excerpt: 'Analysis of the 2024 attack by the Russian group Qilin, disrupting thousands of NHS appointments and operations.',
  },
  {
    slug: 'solarwinds-supply-chain-compromise',
    title: 'SolarWinds: The Ripple Effect',
    category: 'SUPPLY CHAIN COLLAPSE',
    excerpt: 'The landmark 2020 compromise that penetrated the U.S. federal government and thousands of private sector entities.',
  },
  {
    slug: 'colonial-pipeline-infrastructure-fragility',
    title: 'Colonial Pipeline Crisis',
    category: 'CRITICAL INFRASTRUCTURE',
    excerpt: 'How a single compromised password led to a fuel shortage across the U.S. East Coast and changed cybersecurity policy.',
  },
  {
    slug: 'ibm-osprey-433-qubits',
    title: 'IBM Osprey: 433 Qubits',
    category: 'QUANTUM ACCELERATION',
    excerpt: "IBM's 433-qubit processor represents a significant step toward the quantum threshold and the collapse of classical RSA.",
  },
  {
    slug: 'quera-256-qubit-simulator',
    title: 'QuEra: High-Fidelity Simulation',
    category: 'QUANTUM RESEARCH',
    excerpt: "Exploring the capabilities of QuEra's neutral-atom quantum simulator and its role in accelerating algorithm development.",
  },
  {
    slug: 'euroqci-quantum-communication',
    title: 'EuroQCI: Secure EU Comms',
    category: 'SOVEREIGN NETWORK',
    excerpt: "Europe's ambitious project to build a quantum-secure communication infrastructure across the entire continent.",
  },
  {
    slug: 'nnsa-nuclear-pqc-migration',
    title: 'NNSA: Nuclear PQC Mandate',
    category: 'NATIONAL DEFENSE',
    excerpt: "The U.S. National Nuclear Security Administration's roadmap for migrating the nuclear stockpile data to quantum-resistant standards.",
  },
  {
    slug: 'lattice-based-cryptography-explained',
    title: 'Lattice-Based Cryptography',
    category: 'TECHNICAL BRIEFING',
    excerpt: 'Why lattice-based algorithms like Kyber were chosen by NIST as the primary defense against quantum attacks.',
  },
  {
    slug: 'digital-sovereignty-2024',
    title: 'Digital Sovereignty Mandate',
    category: 'GEOPOLITICAL RISK',
    excerpt: "Why nations must control their own cryptographic stack to ensure long-term independence and security.",
  },
  {
    slug: 'mosaic-data-collection-strategy',
    title: 'The Mosaic Strategy',
    category: 'INTELLIGENCE TRENDS',
    excerpt: "Adversaries are collecting fragments of data today to assemble a complete picture tomorrow using AI and Quantum decryption.",
  },
  {
    slug: 'starlink-satellite-backbone-security',
    title: 'Starlink: Satellite Security',
    category: 'CRITICAL INFRASTRUCTURE',
    excerpt: 'Analyzing the unique cybersecurity challenges of securing low-earth orbit satellite constellations against jamming and intercept.',
  },
  {
    slug: 'microsoft-q-stable-qubits',
    title: "Microsoft's Topological Quest",
    category: 'QUANTUM RESEARCH',
    excerpt: "Microsoft's pursuit of topological qubits—a potentially more stable but harder-to-achieve form of quantum computing.",
  },
  {
    slug: 'raas-ransomware-as-a-service',
    title: 'The Rise of RaaS',
    category: 'THREAT EVOLUTION',
    excerpt: 'How the professionalization of cybercrime has made sophisticated attacks available to lower-level actors.',
  },
  {
    slug: 'interpol-cybercrime-report-2024',
    title: 'Interpol: Global Trends',
    category: 'GLOBAL SECURITY',
    excerpt: 'Summarizing Interpol\'s latest findings on the surge of financial cybercrime and state-sponsored ransomware.',
  },
  {
    slug: 'tsmc-semiconductor-security',
    title: 'TSMC: Silicon Sovereignty',
    category: 'SUPPLY CHAIN RISK',
    excerpt: 'The critical need to protect the global semiconductor supply chain from both physical and digital espionage.',
  },
  {
    slug: 'swift-quantum-safe-finance',
    title: 'SWIFT: Quantum-Safe Banking',
    category: 'FINANCIAL STABILITY',
    excerpt: 'The global banking network\'s roadmap for implementing post-quantum signatures for international wire transfers.',
  },
  {
    slug: 'biometric-data-breach-risk',
    title: 'Biometric Breaches',
    category: 'IDENTITY SECURITY',
    excerpt: 'Unlike passwords, biometric data cannot be changed. We analyze the catastrophic risk of biometric database leaks.',
  },
  {
    slug: 'smart-cities-iot-vulnerability',
    title: 'Smart City Vulnerabilities',
    category: 'CRITICAL INFRASTRUCTURE',
    excerpt: 'How connected urban infrastructure creates a massive attack surface for disruptive state-sponsored activities.',
  },
  {
    slug: 'deepfakes-social-engineering',
    title: 'AI & Social Engineering',
    category: 'HUMAN FACTOR',
    excerpt: 'The convergence of deepfakes and advanced phishing, making traditional identity verification obsolete.',
  },
  {
    slug: 'project-q-guardian-origins',
    title: 'Project Q-Guardian Origins',
    category: 'BETELSEC INTEL',
    excerpt: "A look at the early research that led to the development of the Formally verified Hybrid post-quantum sidecar proxy and the BetelSec defense philosophy.",
  },
  {
    slug: 'zero-trust-quantum-era',
    title: 'Zero Trust in PQC Era',
    category: 'ARCHITECTURAL STRATEGY',
    excerpt: 'Adapting the Zero Trust model to include quantum-resistant identity and formal verification of all protocol flows.',
  },
  {
    slug: 'air-gap-breach-mitigation',
    title: 'Air-Gap Breach Mitigation',
    category: 'TACTICAL DEFENSE',
    excerpt: 'Why physical isolation is no longer enough and how Active CDR provides the final line of defense for air-gapped nodes.',
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export default function BlogPage() {
  return (
    <div className="bg-background min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 hero-grid-background opacity-20 pointer-events-none" />
      
      <section className="pt-32 pb-12 relative z-10">
        <header className="container text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-[10px] font-mono font-bold text-primary/70 uppercase tracking-[0.4em] mb-6"
          >
            Field Intelligence Database
          </motion.div>
          <h1 className="text-4xl font-bold tracking-tighter md:text-6xl lg:text-7xl">
            Intelligence Reports
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground font-light px-4">
            30 verified intelligence briefings on global breaches and emerging quantum vulnerabilities.
          </p>
        </header>
      </section>

      <section className="py-12 relative z-10 px-4">
        <div className="container">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {blogPosts.map((post) => (
              <motion.div key={post.slug} variants={itemVariants}>
                <InteractiveCard>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex h-full flex-col rounded-xl border border-primary/10 bg-secondary/30 p-6 transition-all duration-300 hover:bg-secondary/60 hover:border-primary/40 hover:shadow-[0_0_30px_hsl(var(--primary)/0.1)] relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-primary/10 group-hover:border-primary/40 transition-colors" />
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-[8px] font-mono font-bold text-primary/40 uppercase tracking-widest">
                        <Terminal className="h-3 w-3" />
                        BS-INT-{post.slug.substring(0, 4).toUpperCase()}
                      </div>
                      <div className="px-2 py-0.5 rounded bg-primary/5 border border-primary/10 text-[7px] font-mono font-bold text-primary/60 uppercase">
                        {post.category}
                      </div>
                    </div>

                    <h3 className="text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="mt-3 flex-grow text-xs leading-relaxed text-muted-foreground font-sans line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="mt-6 pt-4 border-t border-primary/5 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[9px] font-mono font-bold text-primary/60 uppercase tracking-widest">
                        Analyze
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </div>
                      <div className="text-[7px] font-mono text-muted-foreground/30 uppercase tracking-widest">
                        RESTRICTED
                      </div>
                    </div>
                  </Link>
                </InteractiveCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="mt-24 mb-12 text-center text-[10px] font-mono text-muted-foreground/30 uppercase tracking-[0.8em]">
        Signal Integrity Verified // Database End
      </div>
    </div>
  );
}
