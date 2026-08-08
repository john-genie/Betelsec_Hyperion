'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { sendContactEmail } from '@/ai/flows/send-contact-email-flow';
import { Loader2, CheckCircle, ShieldAlert, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  message: z.string().min(10, {
    message: 'Message must be at least 10 characters.',
  }),
});

export function ContactForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setIsSuccess(false);

    try {
      const result = await sendContactEmail(values);
      if (result.success) {
        setIsSuccess(true);
        form.reset();
      } else {
        throw new Error(result.message || 'An unknown error occurred.');
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      const errorMessage = error instanceof Error ? error.message : 'Could not send your message. Please try again later.';
      toast({
        variant: 'destructive',
        title: 'Transmission Failed',
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  }

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="flex flex-col items-center justify-center text-center h-full min-h-[440px] font-mono"
      >
        <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.2 }}
        >
            <CheckCircle className="w-20 h-20 text-primary mb-6 drop-shadow-[0_0_20px_hsl(var(--primary)/0.5)]" />
        </motion.div>
        <h3 className="text-xl font-bold tracking-widest uppercase">Transmission Complete</h3>
        <p className="text-[10px] text-muted-foreground mt-4 max-w-xs leading-relaxed uppercase tracking-wider">
          Data packets successfully routed to BetelSec Mission Control. Verification hash: {Math.random().toString(36).substring(7).toUpperCase()}
        </p>
        <Button onClick={() => setIsSuccess(false)} className="mt-12 uppercase tracking-widest font-mono text-[10px]" variant="outline">
          Re-establish Link
        </Button>
      </motion.div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="space-y-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="relative">
                <FormLabel className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-primary/60 mb-2">Identifier</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="ENTER NAME" 
                    className="bg-background/20 border-primary/20 focus:border-primary/60 font-mono text-sm uppercase tracking-wider h-12"
                    {...field} 
                  />
                </FormControl>
                <FormMessage className="text-[10px] font-mono mt-1" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-primary/60 mb-2">Comms Channel</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="NODE_ADDR@DOMAIN.TLD" 
                    className="bg-background/20 border-primary/20 focus:border-primary/60 font-mono text-sm uppercase tracking-wider h-12"
                    {...field} 
                  />
                </FormControl>
                <FormMessage className="text-[10px] font-mono mt-1" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-primary/60 mb-2">Briefing Data</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="DESCRIBE MISSION REQUIREMENTS..."
                    className="min-h-[140px] bg-background/20 border-primary/20 focus:border-primary/60 font-mono text-sm uppercase tracking-wider p-4"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-[10px] font-mono mt-1" />
              </FormItem>
            )}
          />
        </div>

        <Button 
          type="submit" 
          className="w-full h-14 bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary uppercase font-mono tracking-[0.5em] text-xs transition-all duration-300 relative group overflow-hidden shadow-[0_0_30px_hsl(var(--primary)/0.05)]" 
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Syncing...
            </>
          ) : (
            <>
              <Send className="mr-3 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              Initiate Transmission
            </>
          )}
          
          {/* Scanning Line on Button */}
          {isLoading && (
            <motion.div
              animate={{ left: ['-100%', '200%'] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 bottom-0 w-[2px] bg-primary/50 blur-[2px]"
            />
          )}
        </Button>
      </form>
    </Form>
  );
}
