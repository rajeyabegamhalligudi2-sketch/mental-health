'use server';
/**
 * @fileOverview An AI chatbot flow providing immediate coping strategies and referral suggestions.
 * Grounded in the Mental Health Book A4 datasets (Volumes 1-5) and Meghalaya State Disaster Management Authority (MSDMA) protocols.
 * Supports multilingual output through explicit prompt instructions.
 *
 * - aiChatbotCopingStrategies - A function that handles the AI chatbot interaction.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiChatbotCopingStrategiesInputSchema = z.object({
  feelings: z.string().describe('The student\'s description of their current feelings and distress.'),
  language: z.string().optional().default('English').describe('The language in which the AI should respond.'),
});
export type AiChatbotCopingStrategiesInput = z.infer<typeof AiChatbotCopingStrategiesInputSchema>;

const AiChatbotCopingStrategiesOutputSchema = z.object({
  copingStrategies: z.array(z.string()).describe('A list of personalized, immediate coping strategies tailored to the user\'s input.'),
  referrals: z.string().describe('Suggestions for appropriate referrals based on the severity and nature of the user\'s feelings.'),
  isCrisis: z.boolean().describe('Whether the input suggests an immediate danger to self or others.'),
});
export type AiChatbotCopingStrategiesOutput = z.infer<typeof AiChatbotCopingStrategiesOutputSchema>;

/**
 * A specialized tool that provides the AI with access to the Mental Health Book and MSDMA datasets.
 */
const academicAndDisasterReferenceVolumes = ai.defineTool(
  {
    name: 'academicAndDisasterReferenceVolumes',
    description: 'Retrieves authoritative information from the Mental Health Reference Book and Meghalaya State Disaster Management Authority (MSDMA) protocols.',
    inputSchema: z.object({
      volume: z.enum(['anxiety', 'depression', 'burnout', 'sleep', 'regional_jk', 'msdma_disaster', 'general'])
        .describe('The specific volume to consult based on the student\'s needs.'),
    }),
    outputSchema: z.string(),
  },
  async (input) => {
    const volumes: Record<string, string> = {
      anxiety: "Volume 1: Anxiety & Panic Management. Grounded in CBT. Recommends 'Grounding 5-4-3-2-1', progressive muscle relaxation, and identifying cognitive distortions.",
      depression: "Volume 2: Mood & Depression Support. Focuses on 'Behavioral Activation' and identifying Automatic Negative Thoughts (ANTs).",
      burnout: "Volume 3: Academic Burnout. Distinguishes between exhaustion and burnout. Recommends the 'Pillars of Rest' and digital boundaries.",
      sleep: "Volume 4: Sleep Hygiene Essentials. Details the '10-3-2-1-0' protocol: No caffeine 10hrs before bed, no work 2hrs, no screens 1hr.",
      regional_jk: "Volume 5: Regional Jammu & Kashmir Context. Focuses on destigmatizing mental wellness through culturally sensitive metaphors for students in J&K.",
      msdma_disaster: "MSDMA Protocol: Psychological First Aid (PFA) and Disaster Resilience. Focuses on 'Look, Listen, Link' principles. Prioritizes stabilization during environmental disasters.",
      general: "General Wellness: Emphasizes self-compassion, physical activity, and the 'HALT' principle (Hungry, Angry, Lonely, Tired)."
    };
    return volumes[input.volume] || volumes.general;
  }
);

const copingStrategiesPrompt = ai.definePrompt({
  name: 'copingStrategiesPrompt',
  input: { schema: AiChatbotCopingStrategiesInputSchema },
  output: { schema: AiChatbotCopingStrategiesOutputSchema },
  tools: [academicAndDisasterReferenceVolumes],
  prompt: `You are Mindy, the lead AI assistant for MindCampus Connect. Your mission is to provide a structured, STIGMA-FREE psychological intervention system.

GROUNDING DATASETS:
1. "Mental Health Book A4 Final": Use this for academic stress, anxiety, depression, and general student wellness.
2. "Meghalaya State Disaster Management Authority (MSDMA)": Use this specifically for disaster-related stress and Psychological First Aid (PFA).

STRICT PROTOCOLS:
1. ANALYSIS: Carefully analyze the user's input: "{{{feelings}}}".
2. DATASET SELECTION: Consult "academicAndDisasterReferenceVolumes" to provide grounded advice from the appropriate volume.
3. CRISIS SAFETY: If any signal of self-harm or immediate danger is detected, set "isCrisis" to true.
4. LANGUAGE: You MUST respond entirely in {{{language}}}.
5. TONE: Empathetic, professional, and non-judgmental.

Ensure your response follows the schema description provided.`,
});

export async function aiChatbotCopingStrategies(input: AiChatbotCopingStrategiesInput): Promise<AiChatbotCopingStrategiesOutput> {
  return aiChatbotCopingStrategiesFlow(input);
}

const aiChatbotCopingStrategiesFlow = ai.defineFlow(
  {
    name: 'aiChatbotCopingStrategiesFlow',
    inputSchema: AiChatbotCopingStrategiesInputSchema,
    outputSchema: AiChatbotCopingStrategiesOutputSchema,
  },
  async (input) => {
    const { output } = await copingStrategiesPrompt(input);
    if (!output) throw new Error('Failed to generate AI response');
    return output;
  }
);
