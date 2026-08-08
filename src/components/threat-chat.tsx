'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { threatChat } from '@/ai/flows/threat-chat-flow';
import { Loader2, Send, Bot, User, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  role: 'user' | 'model';
  content: string;
}

interface ThreatChatProps {
  threatTitle: string;
}

export function ThreatChat({ threatTitle }: ThreatChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  async function handleSend() {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const result = await threatChat({
        threatTitle,
        message: input,
        history: messages,
      });

      setMessages((prev) => [...prev, { role: 'model', content: result.response }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: 'model', content: "Communication failure. Link to Research Node lost." },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col h-[400px] border border-primary/10 rounded-xl bg-background/20 overflow-hidden font-sans">
      <div className="flex items-center justify-between px-4 py-3 border-b border-primary/10 bg-primary/5">
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-primary" />
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-primary/80">
            Threat Intelligence Assistant
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-primary/50 animate-pulse" />
          <span className="text-[8px] font-mono text-primary/40 uppercase">Encrypted Link Active</span>
        </div>
      </div>

      <ScrollArea className="flex-grow p-4 space-y-4" ref={scrollRef}>
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-40 py-12">
            <Sparkles className="h-8 w-8 mb-4 text-primary/40" />
            <p className="text-xs uppercase tracking-widest font-mono">
              Inquire for deep-dive research <br /> on {threatTitle}
            </p>
          </div>
        )}
        <div className="space-y-4">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: msg.role === 'user' ? 10 : -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={cn(
                "flex items-start gap-3 max-w-[85%]",
                msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "h-6 w-6 rounded-md flex items-center justify-center border shrink-0",
                msg.role === 'user' ? "bg-primary/10 border-primary/20" : "bg-secondary border-primary/10"
              )}>
                {msg.role === 'user' ? <User className="h-3 w-3" /> : <Bot className="h-3 w-3" />}
              </div>
              <div className={cn(
                "p-3 rounded-lg text-xs leading-relaxed",
                msg.role === 'user' 
                  ? "bg-primary/5 text-foreground border border-primary/10" 
                  : "bg-secondary/40 text-muted-foreground border border-primary/5"
              )}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-md bg-secondary border border-primary/10 flex items-center justify-center">
                <Bot className="h-3 w-3" />
              </div>
              <div className="p-3 rounded-lg bg-secondary/40 border border-primary/5 flex items-center">
                <Loader2 className="h-3 w-3 animate-spin text-primary/60" />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-3 bg-secondary/20 border-t border-primary/10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex gap-2"
        >
          <Input
            placeholder="ASK FOR DEEPER ANALYSIS..."
            value={input}
            onChange={(e) => setInput(e.target.value.toUpperCase())}
            disabled={isLoading}
            className="h-10 bg-background/40 border-primary/20 focus:border-primary/50 text-[10px] font-mono tracking-widest placeholder:text-primary/20"
          />
          <Button 
            size="icon" 
            disabled={isLoading} 
            className="h-10 w-10 shrink-0 bg-primary/10 border border-primary/20 hover:bg-primary/20"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
