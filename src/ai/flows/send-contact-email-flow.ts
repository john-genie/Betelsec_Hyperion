'use server';
/**
 * @fileOverview Contact form submission handler.
 * DISABLED: Genkit/Gemini AI temporarily disabled for Azure deployment.
 */

import { z } from 'zod';

const SendContactEmailInputSchema = z.object({
  name: z.string().describe('The name of the person submitting the form.'),
  email: z.string().email().describe('The email address of the person submitting the form.'),
  message: z.string().describe('The message content from the form.'),
});
export type SendContactEmailInput = z.infer<typeof SendContactEmailInputSchema>;

const SendContactEmailOutputSchema = z.object({
  success: z.boolean(),
  message: z.string(),
});
export type SendContactEmailOutput = z.infer<typeof SendContactEmailOutputSchema>;

export async function sendContactEmail(input: SendContactEmailInput): Promise<SendContactEmailOutput> {
  console.log("New contact form submission received:");
  console.log(`Name: ${input.name}, Email: ${input.email}, Message: ${input.message}`);

  return {
    success: true,
    message: 'Your message has been received. Our team will review it shortly.',
  };
}
