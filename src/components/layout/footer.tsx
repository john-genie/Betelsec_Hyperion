
import Link from 'next/link';
import { Logo } from '../icons/logo';

export function Footer() {
  return (
    <footer className="border-t bg-secondary">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-12">
            <div className='col-span-12 md:col-span-3'>
                 <div className="flex items-center gap-2">
                    <Logo className="h-8 w-8 text-primary" />
                    <span className="text-xl font-bold">BetelSec</span>
                </div>
                 <p className="text-sm text-muted-foreground mt-4">
                    Pioneering formally-verified, quantum-safe middleware for India's defense sector.
                </p>
                 <p className="text-sm text-muted-foreground mt-4">
                    &copy; {new Date().getFullYear()} BetelSec. All rights reserved.
                </p>
            </div>
          <div className="col-span-12 md:col-span-9 grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
            <div>
                <h4 className="font-medium">Solutions</h4>
                <ul className="mt-4 space-y-2 text-muted-foreground">
                    <li><Link href="/products/project-ouroboros" className="hover:text-foreground">Project Ouroboros</Link></li>
                </ul>
            </div>
             <div>
                <h4 className="font-medium">Company</h4>
                <ul className="mt-4 space-y-2 text-muted-foreground">
                    <li><Link href="/about" className="hover:text-foreground">About Us</Link></li>
                    <li><Link href="/contact" className="hover:text-foreground">Contact Us</Link></li>
                </ul>
            </div>
             <div>
                <h4 className="font-medium">Resources</h4>
                <ul className="mt-4 space-y-2 text-muted-foreground">
                    <li><Link href="/architecture" className="hover:text-foreground">Architecture</Link></li>
                    <li><Link href="/blog" className="hover:text-foreground">Field Briefings</Link></li>
                </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
