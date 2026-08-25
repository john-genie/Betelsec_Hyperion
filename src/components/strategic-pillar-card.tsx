'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { LucideIcon } from 'lucide-react';
import React from 'react';

type StrategicPillarCardProps = {
  pillar: {
    icon: LucideIcon;
    title: string;
    description: string;
  };
  index: number;
};

export function StrategicPillarCard({ pillar, index }: StrategicPillarCardProps) {
  const { icon: Icon, title, description } = pillar;

  return (
    <div className="group relative h-full flex flex-col items-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-primary/20 bg-[#121212] z-10 transition-transform duration-500 group-hover:scale-110 group-hover:border-primary/50 shadow-[0_0_20px_hsl(var(--primary)/0.1)] group-hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)]">
        <Icon className="h-8 w-8 text-primary transition-colors" />
      </div>
      
      {/* Connecting line to top */}
      <div className="h-8 w-[1px] bg-primary/20 transition-colors group-hover:bg-primary/50" />
      
      <Card
        className="flex-1 w-full border-primary/10 bg-[#0a0a0a] text-center transition-all duration-300 group-hover:border-primary/30 group-hover:bg-[#121212] flex flex-col pt-4 overflow-hidden relative"
      >
        {/* Subtle grid background inside card */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03] bg-center z-0 pointer-events-none" />
        
        <CardHeader className="relative z-10 pb-2">
          <div className="text-[10px] font-mono font-bold text-primary/40 uppercase tracking-[0.3em] mb-2">
            Phase 0{index + 1}
          </div>
          <CardTitle className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="relative z-10 flex-1 px-6 pb-8">
          <p className="text-muted-foreground text-sm leading-relaxed font-light mt-2">
            {description}
          </p>
        </CardContent>
        
        {/* Bottom glowing accent */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </Card>
    </div>
  );
}
