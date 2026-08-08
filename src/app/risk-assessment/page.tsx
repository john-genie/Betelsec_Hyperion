'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function RiskAssessmentPage() {
  return (
    <div className="bg-background min-h-screen flex items-center justify-center">
      <section className="pt-32 pb-16">
        <div className="container text-center">
          <h1 className="text-4xl font-bold tracking-tighter">
            Page Not Found
          </h1>
          <p className="mt-4 text-muted-foreground">
            The requested page could not be found.
          </p>
          <Button asChild className="mt-8">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
