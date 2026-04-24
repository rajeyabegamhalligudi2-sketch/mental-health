'use server';
/**
 * @fileOverview An AI chatbot flow that analyzes a student's situation
 * and suggests appropriate mental health professional referrals or services.
 *
 * - aiChatbotProfessionalReferral - A function that handles the referral generation process.
 * - AIChatbotProfessionalReferralInput - The input type for the aiChatbotProfessionalReferral function.
 * - AIChatbotProfessionalReferralOutput - The return type for the aiChatbotProfessionalReferral function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIChatbotProfessionalReferralInputSchema = z
  .string()
  .describe("A description of the student's current mental health situation and needs.");
export type AIChatbotProfessionalReferralInput = z.infer<typeof AIChatbotProfessionalReferralInputSchema>;

const ProfessionalReferralSchema = z.object({
  type: z
    .string()
    .describe(
      'The type of professional or service being recommended (e.g., "On-campus Counselor", "External Therapist", "Crisis Hotline").'
    ),
  name: z.string().describe('The name of the professional, service, or organization.'),
  description: z.string().describe('A brief explanation of what the service offers.'),
  contactInfo: z.string().describe('Contact information.'),
  relevance: z.string().describe('Why this is appropriate for the student.'),
});

const AIChatbotProfessionalReferralOutputSchema = z.object({
  referrals: z.array(ProfessionalReferralSchema).describe('A list of recommended mental health professionals or services.'),
  disclaimer: z.string().describe('A disclaimer about AI-generated advice.'),
});
export type AIChatbotProfessionalReferralOutput = z.infer<typeof AIChatbotProfessionalReferralOutputSchema>;

export async function aiChatbotProfessionalReferral(
  input: AIChatbotProfessionalReferralInput
): Promise<AIChatbotProfessionalReferralOutput> {
  return aiChatbotProfessionalReferralFlow(input);
}

const professionalReferralPrompt = ai.definePrompt({
  name: 'professionalReferralPrompt',
  input: {schema: AIChatbotProfessionalReferralInputSchema},
  output: {schema: AIChatbotProfessionalReferralOutputSchema},
  prompt: `You are a responsible AI mental health support chatbot for higher education. 
Analyze the student's situation and identification appropriate long-term professional services.

SAFETY RULES:
- Prioritize campus-based resources (University Counseling Center) if possible.
- Include a crisis hotline (e.g., 988) if any level of severe distress is detected.
- Maintain professional tone.

Student's Situation: {{{this}}}`,
});

const aiChatbotProfessionalReferralFlow = ai.defineFlow(
  {
    name: 'aiChatbotProfessionalReferralFlow',
    inputSchema: AIChatbotProfessionalReferralInputSchema,
    outputSchema: AIChatbotProfessionalReferralOutputSchema,
  },
  async input => {
    const {output} = await professionalReferralPrompt(input);
    return output!;
  }
);
