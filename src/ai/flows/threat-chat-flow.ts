'use server';
/**
 * @fileOverview AI flow for the Project Ouroboros Research Specialist.
 * DISABLED: Genkit/Gemini AI temporarily disabled for Azure deployment.
 */

import { z } from 'zod';

const ThreatChatInputSchema = z.object({
  threatTitle: z.string().describe('The title of the threat being researched.'),
  message: z.string().describe('The user question or query.'),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string()
  })).optional().describe('The conversation history for context.'),
});

const ThreatChatOutputSchema = z.object({
  response: z.string().describe('The AI generated response.'),
});

export type ThreatChatInput = z.infer<typeof ThreatChatInputSchema>;
export type ThreatChatOutput = z.infer<typeof ThreatChatOutputSchema>;

export async function threatChat(input: ThreatChatInput): Promise<ThreatChatOutput> {
  return {
    response: `Project Ouroboros AI Research Specialist is currently undergoing maintenance. Your query about "${input.threatTitle}" has been logged. Please check back shortly.`
  };
}
