
'use client';

import { ArrowLeft, FileText, Globe } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

// Blog data expanded to 30 posts
const blogPosts = [
  {
    slug: 'aiims-delhi-ransomware-attack',
    title: 'AIIMS Delhi Ransomware Attack: A Nation\'s Healthcare Under Siege',
    classification: 'CRITICAL INFRASTRUCTURE BREACH',
    content: `
        <p>In November 2022, the All India Institute of Medical Sciences (AIIMS) in New Delhi was hit by a devastating ransomware attack. The incident brought its digital infrastructure to a complete standstill for nearly two weeks.</p>
        <h3 class="text-2xl font-bold mt-8 mb-4">Paralyzing Critical Infrastructure</h3>
        <p>The attack encrypted servers controlling the hospital's patient registration, appointment, and records systems, impacting millions of patient records. Staff had to revert to pen and paper, leading to massive queues and delayed treatments.</p>
        <h3 class="text-2xl font-bold mt-8 mb-4">A Wake-Up Call</h3>
        <p>The event underscored the urgent need for robust cybersecurity defenses and a comprehensive resilience strategy for national institutions holding sensitive personal and medical data.</p>
      `,
    sources: [{ name: 'The Hindu', url: 'https://www.thehindu.com' }],
  },
  {
    slug: 'air-india-data-breach',
    title: 'Air India Data Breach: 4.5 Million Passengers Compromised',
    classification: 'SUPPLY CHAIN VULNERABILITY',
    content: `
        <p>In May 2021, Air India disclosed a massive data breach compromising 4.5 million passengers globally due to an attack on SITA, their passenger service system provider.</p>
        <h3 class="text-2xl font-bold mt-8 mb-4">Supply Chain Risk</h3>
        <p>The breach highlighted how third-party vendors can be the weakest link in a major organization's security posture.</p>
      `,
    sources: [{ name: 'The Indian Express', url: 'https://indianexpress.com' }],
  },
  {
    slug: 'kudankulam-nuclear-malware-attack',
    title: 'Kudankulam Nuclear Plant: A Wake-Up Call for India\'s Infrastructure',
    classification: 'STATE-SPONSORED CAMPAIGN',
    content: `
        <p>In 2019, the Kudankulam Nuclear Power Plant administrative network was compromised by the "DTrack" malware, attributed to state-sponsored actors.</p>
        <h3 class="text-2xl font-bold mt-8 mb-4">Strategic Implications</h3>
        <p>While critical controls remained safe, the breach proved that even high-security facilities are vulnerable to sophisticated infiltration.</p>
      `,
    sources: [{ name: 'The Diplomat', url: 'https://thediplomat.com' }],
  },
  {
    slug: 'google-quantum-rsa-breakthrough',
    title: 'Google Quantum AI: A New Era for Breaking RSA-2048',
    classification: 'ALGORITHMIC VULNERABILITY',
    content: `
        <p>Google's 2023 research suggests that breaking RSA-2048 may require significantly fewer qubits than previously estimated, shortening the "Q-Day" timeline.</p>
        <h3 class="text-2xl font-bold mt-8 mb-4">The Urgency of PQC</h3>
        <p>This acceleration makes the transition to Post-Quantum Cryptography (PQC) a practical necessity for the present.</p>
      `,
    sources: [{ name: 'Google AI Blog', url: 'https://ai.googleblog.com' }],
  },
  {
    slug: 'psiquantum-ecc-reduction',
    title: 'PsiQuantum: 700× Reduction in Resources to Break ECC',
    classification: 'QUANTUM ACCELERATION RISK',
    content: `
        <p>PsiQuantum revealed a 700x reduction in the quantum resources required to break ECC-256, putting immense pressure on TLS and cryptocurrency security.</p>
      `,
    sources: [{ name: 'PsiQuantum Blog', url: 'https://psiquantum.com' }],
  },
  {
    slug: 'nist-pqc-standards-finalized',
    title: 'NIST Finalizes PQC Standards: The Deprecation of RSA/ECC',
    classification: 'REGULATORY GUIDANCE',
    content: `
        <p>NIST has announced its first suite of standardized PQC algorithms, including ML-KEM and ML-DSA, marking the end of the classical encryption era.</p>
      `,
    sources: [{ name: 'NIST', url: 'https://csrc.nist.gov' }],
  },
  {
    slug: 'change-healthcare-ransomware-attack',
    title: 'Change Healthcare Ransomware Attack: A Multi-Billion Dollar Crisis',
    classification: 'SYSTEMIC ECONOMIC IMPACT',
    content: `<p>A February 2024 attack by ALPHV/BlackCat crippled U.S. healthcare payment systems, costing billions and impacting 100 million patients.</p>`,
    sources: [{ name: 'Prolion', url: 'https://prolion.com' }],
  },
  {
    slug: 'cdk-global-ransomware-attack',
    title: 'CDK Global Hack: How BlackSuit Paralyzed car dealerships',
    classification: 'SUPPLY CHAIN COLLAPSE',
    content: `<p>In June 2024, an attack on CDK Global disabled operations for 15,000 dealerships across North America, causing massive economic fallout.</p>`,
    sources: [{ name: 'TechTarget', url: 'https://www.techtarget.com' }],
  },
  {
    slug: 'synnovis-nhs-ransomware-attack',
    title: 'Synnovis/NHS Attack: How Qilin Crippled London Lab Services',
    classification: 'NATIONAL SECURITY ADVISORY',
    content: `<p>A 2024 attack on Synnovis disrupted thousands of NHS medical appointments and operations across London hospitals.</p>`,
    sources: [{ name: 'Financial Times', url: 'https://ft.com' }],
  },
  {
    slug: 'solarwinds-supply-chain-compromise',
    title: 'SolarWinds: The Landmark Supply Chain Breach',
    classification: 'SUPPLY CHAIN COLLAPSE',
    content: `<p>The 2020 SolarWinds Orion compromise allowed state actors to penetrate high-value targets including the U.S. Treasury and Commerce departments.</p>`,
    sources: [{ name: 'CISA', url: 'https://cisa.gov' }],
  },
  {
    slug: 'colonial-pipeline-infrastructure-fragility',
    title: 'Colonial Pipeline: A Case Study in Critical Infrastructure Fragility',
    classification: 'CRITICAL INFRASTRUCTURE',
    content: `<p>A single leaked password led to the shutdown of 5,500 miles of fuel pipeline, demonstrating the catastrophic potential of legacy IT/OT convergence.</p>`,
    sources: [{ name: 'Bloomberg', url: 'https://bloomberg.com' }],
  },
  {
    slug: 'ibm-osprey-433-qubits',
    title: 'IBM Osprey: Scaling Toward Quantum Advantage',
    classification: 'QUANTUM ACCELERATION',
    content: `<p>IBM's Osprey processor reaches 433 qubits, signaling the rapid approach toward fault-tolerant quantum computing capable of breaking 1024-bit RSA.</p>`,
    sources: [{ name: 'IBM Research', url: 'https://research.ibm.com' }],
  },
  {
    slug: 'quera-256-qubit-simulator',
    title: 'QuEra: Neutral-Atom Simulation and the PQC Transition',
    classification: 'QUANTUM RESEARCH',
    content: `<p>QuEra's high-fidelity 256-qubit simulator is accelerating our understanding of quantum logic, critical for refining PQC standards.</p>`,
    sources: [{ name: 'QuEra Computing', url: 'https://quera.com' }],
  },
  {
    slug: 'euroqci-quantum-communication',
    title: 'EuroQCI: Building the European Quantum-Secure Backbone',
    classification: 'SOVEREIGN NETWORK',
    content: `<p>EuroQCI aims to deploy a quantum-secure communication infrastructure across all 27 EU member states, integrating space and terrestrial segments.</p>`,
    sources: [{ name: 'European Commission', url: 'https://ec.europa.eu' }],
  },
  {
    slug: 'nnsa-nuclear-pqc-migration',
    title: 'NNSA Roadmap: Securing the Nuclear Stockpile Against Q-Day',
    classification: 'NATIONAL DEFENSE',
    content: `<p>The NNSA has initiated an aggressive migration strategy to secure the long-term integrity of nuclear weapons data using lattice-based PQC.</p>`,
    sources: [{ name: 'Energy.gov', url: 'https://energy.gov' }],
  },
  {
    slug: 'lattice-based-cryptography-explained',
    title: 'Technical Briefing: Why Lattice-Based Cryptography is the Winner',
    classification: 'TECHNICAL BRIEFING',
    content: `<p>An analysis of Shortest Vector Problems (SVP) and why they provide the most robust mathematical foundation for the post-quantum era.</p>`,
    sources: [{ name: 'NIST PQC', url: 'https://nist.gov' }],
  },
  {
    slug: 'digital-sovereignty-2024',
    title: 'Strategic Mandate: The Push for Digital Sovereignty in 2024',
    classification: 'GEOPOLITICAL RISK',
    content: `<p>In an era of state-sponsored cyberwarfare, the ability of a nation to control its own cryptographic destiny is paramount for independence.</p>`,
    sources: [{ name: 'BetelSec Strategic Research', url: 'https://betelsec.com' }],
  },
  {
    slug: 'mosaic-data-collection-strategy',
    title: 'The Mosaic Strategy: How Adversaries Use AI for Strategic Harvest',
    classification: 'INTELLIGENCE TRENDS',
    content: `<p>Adversaries are no longer looking for single breaches; they are harvesting fragments of data to be reassembled by future AI and Quantum tools.</p>`,
    sources: [{ name: 'OSINT Report', url: 'https://osint.io' }],
  },
  {
    slug: 'starlink-satellite-backbone-security',
    title: 'Starlink: Securing the New Orbital Internet Backbone',
    classification: 'CRITICAL INFRASTRUCTURE',
    content: `<p>With the rise of LEO constellations, the physical and digital security of satellite links has become a front line for sovereign defense.</p>`,
    sources: [{ name: 'SpaceX News', url: 'https://spacex.com' }],
  },
  {
    slug: 'microsoft-q-stable-qubits',
    title: 'Microsoft\'s Topological Quest: Is Stability the Ultimate Key?',
    classification: 'QUANTUM RESEARCH',
    content: `<p>Microsoft continues to push for topological qubits which, if realized, would offer far greater error resistance than standard superconducting qubits.</p>`,
    sources: [{ name: 'Microsoft Azure Quantum', url: 'https://azure.microsoft.com' }],
  },
  {
    slug: 'raas-ransomware-as-a-service',
    title: 'The Evolution of RaaS: From Hobbyists to State Proxies',
    classification: 'THREAT EVOLUTION',
    content: `<p>The professionalization of ransomware has lowered the barrier to entry, allowing criminal organizations to operate with corporate-level efficiency.</p>`,
    sources: [{ name: 'Interpol', url: 'https://interpol.int' }],
  },
  {
    slug: 'interpol-cybercrime-report-2024',
    title: 'Interpol 2024: Global Trends in Financial Cybercrime',
    classification: 'GLOBAL SECURITY',
    content: `<p>Interpol reports a 400% increase in sophisticated financial phishing and the use of AI to bypass traditional KYC/AML protocols.</p>`,
    sources: [{ name: 'Interpol', url: 'https://interpol.int' }],
  },
  {
    slug: 'tsmc-semiconductor-security',
    title: 'TSMC: Protecting the Silicon Heart of Global Technology',
    classification: 'SUPPLY CHAIN RISK',
    content: `<p>The security of TSMC's manufacturing blueprints is a matter of global economic stability, facing constant pressure from industrial espionage.</p>`,
    sources: [{ name: 'Financial Times', url: 'https://ft.com' }],
  },
  {
    slug: 'swift-quantum-safe-finance',
    title: 'SWIFT: The Transition to Quantum-Safe Financial Messaging',
    classification: 'FINANCIAL STABILITY',
    content: `<p>SWIFT is testing hybrid PQC protocols to ensure the multi-trillion dollar daily flows of global finance remain secure against the Q-Day threat.</p>`,
    sources: [{ name: 'SWIFT.com', url: 'https://swift.com' }],
  },
  {
    slug: 'biometric-data-breach-risk',
    title: 'The Permanent Breach: The Catastrophic Risk of Biometric Leaks',
    classification: 'IDENTITY SECURITY',
    content: `<p>Once biometric data is leaked, it is compromised forever. We analyze the move toward revocable biometric identities using PSA-style encryption.</p>`,
    sources: [{ name: 'Identity Journal', url: 'https://identity.org' }],
  },
  {
    slug: 'smart-cities-iot-vulnerability',
    title: 'Smart Cities: Mapping the Attack Surface of Modern Urban Nodes',
    classification: 'CRITICAL INFRASTRUCTURE',
    content: `<p>From smart grids to traffic management, the massive increase in connected IoT devices represents a systemic risk to urban living.</p>`,
    sources: [{ name: 'IEEE', url: 'https://ieee.org' }],
  },
  {
    slug: 'deepfakes-social-engineering',
    title: 'The New Phishing: How Deepfakes are Weaponizing Trust',
    classification: 'HUMAN FACTOR',
    content: `<p>Traditional security training is failing against AI-generated voice and video clones. We explore the need for cryptographic identity attestation.</p>`,
    sources: [{ name: 'MIT Tech Review', url: 'https://technologyreview.com' }],
  },
  {
    slug: 'project-q-guardian-origins',
    title: 'Project Q-Guardian: The Research Origins of the Formally verified Hybrid post-quantum sidecar proxy',
    classification: 'BETELSEC INTEL',
    content: `<p>A declassified look at the early mathematical research at BetelSec that prioritized formal verification over traditional heuristic security.</p>`,
    sources: [{ name: 'BetelSec Archives', url: 'https://betelsec.com' }],
  },
  {
    slug: 'zero-trust-quantum-era',
    title: 'Adapting Zero Trust Architecture for the Post-Quantum Era',
    classification: 'ARCHITECTURAL STRATEGY',
    content: `<p>Zero Trust is not enough if the underlying identity certificates are vulnerable to quantum attack. PQC is the new foundation for ZTA.</p>`,
    sources: [{ name: 'NIST', url: 'https://nist.gov' }],
  },
  {
    slug: 'air-gap-breach-mitigation',
    title: 'Beyond the Gap: Mitigating Physical Breaches in Air-Gapped Nodes',
    classification: 'TACTICAL DEFENSE',
    content: `<p>Air-gaps are being breached via electromagnetic leakage and infected USB nodes. Active CDR reconstruction is the only definitive countermeasure.</p>`,
    sources: [{ name: 'Security Week', url: 'https://securityweek.com' }],
  }
];

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return (
      <div className="bg-background min-h-screen flex flex-col items-center justify-center p-8">
        <h1 className="text-4xl font-bold font-mono text-primary">404: BRIEFING NOT FOUND</h1>
        <Button asChild variant="outline" className="mt-8 font-mono tracking-widest uppercase">
          <Link href="/blog">Return to Database</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 hero-grid-background opacity-10 pointer-events-none" />
      
      <section className="pt-32 pb-16 relative z-10 border-b border-primary/10">
        <div className="container mx-auto max-w-4xl px-4">
          <Button asChild variant="ghost" className="mb-12 hover:bg-primary/10 group font-mono text-[10px] tracking-widest uppercase">
            <Link href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Database
            </Link>
          </Button>
          
          <header className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="px-3 py-1 rounded bg-destructive/10 border border-destructive/30 text-[9px] font-mono font-bold text-destructive uppercase tracking-widest">
                RESTRICTED
              </div>
              <div className="px-3 py-1 rounded bg-primary/5 border border-primary/20 text-[9px] font-mono font-bold text-primary/60 uppercase tracking-widest">
                VERIFIED
              </div>
            </div>
            
            <h1 className="text-4xl font-bold tracking-tighter md:text-6xl leading-tight">
              {post.title}
            </h1>
            
            <div className="flex items-center gap-8 pt-4">
              <div className="flex flex-col">
                <span className="text-[8px] font-mono text-muted-foreground uppercase tracking-widest">Topic Classification</span>
                <span className="text-[11px] font-mono font-bold text-primary uppercase">{post.classification}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[8px] font-mono text-muted-foreground uppercase tracking-widest">Report Identifier</span>
                <span className="text-[11px] font-mono font-bold text-primary uppercase">BS-INT-{post.slug.substring(0, 8).toUpperCase()}</span>
              </div>
            </div>
          </header>
        </div>
      </section>

      <div className="container mx-auto max-w-4xl px-4 py-16 relative z-10">
        <article className="prose prose-invert prose-lg max-w-none font-sans text-muted-foreground leading-relaxed">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>

        <section className="mt-16 pt-8 border-t border-primary/10">
          <h3 className="text-xl font-bold tracking-tight uppercase font-mono mb-6">Verified Intelligence Sources</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {post.sources.map((source, index) => (
              <li key={index}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-lg border border-primary/10 bg-secondary/20 hover:bg-secondary/40 hover:border-primary/30 transition-all group"
                >
                  <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">{source.name}</span>
                  <Globe className="h-3 w-3 text-primary/40 group-hover:text-primary transition-colors" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
