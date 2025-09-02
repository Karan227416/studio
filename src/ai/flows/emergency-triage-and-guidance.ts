'use server';
/**
 * @fileOverview An emergency triage and first-aid guidance AI agent.
 *
 * - emergencyTriageAndGuidance - A function that handles the emergency triage and first-aid guidance process.
 * - EmergencyTriageAndGuidanceInput - The input type for the emergencyTriageAndGuidance function.
 * - EmergencyTriageAndGuidanceOutput - The return type for the emergencyTriageAndGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmergencyTriageAndGuidanceInputSchema = z.object({
  situationDescription: z
    .string()
    .describe('The description of the emergency situation.'),
  userLocation: z
    .string()
    .optional()
    .describe('The GPS coordinates of the user in latitude and longitude.'),
  medicalHistory: z
    .string()
    .optional()
    .describe('The medical history of the user, if available.'),
});
export type EmergencyTriageAndGuidanceInput = z.infer<typeof EmergencyTriageAndGuidanceInputSchema>;

const EmergencyTriageAndGuidanceOutputSchema = z.object({
  triageAssessment: z.string().describe('An assessment of the severity of the situation.'),
  firstAidInstructions: z.string().describe('Immediate first-aid instructions based on the situation.'),
  nearestHealthcareFacilities: z
    .string()
    .optional()
    .describe('Recommended nearest healthcare facilities and contact information.'),
});
export type EmergencyTriageAndGuidanceOutput = z.infer<typeof EmergencyTriageAndGuidanceOutputSchema>;

export async function emergencyTriageAndGuidance(
  input: EmergencyTriageAndGuidanceInput
): Promise<EmergencyTriageAndGuidanceOutput> {
  return emergencyTriageAndGuidanceFlow(input);
}

const emergencyTriageAndGuidancePrompt = ai.definePrompt({
  name: 'emergencyTriageAndGuidancePrompt',
  input: {schema: EmergencyTriageAndGuidanceInputSchema},
  output: {schema: EmergencyTriageAndGuidanceOutputSchema},
  prompt: `You are an AI assistant providing emergency triage and first-aid guidance. A user will describe an emergency situation, and you will provide a triage assessment and first-aid instructions.

Situation Description: {{{situationDescription}}}
User Location: {{{userLocation}}}
Medical History: {{{medicalHistory}}}

Triage Assessment:
First-Aid Instructions:
Nearest Healthcare Facilities:
`,
});

const emergencyTriageAndGuidanceFlow = ai.defineFlow(
  {
    name: 'emergencyTriageAndGuidanceFlow',
    inputSchema: EmergencyTriageAndGuidanceInputSchema,
    outputSchema: EmergencyTriageAndGuidanceOutputSchema,
  },
  async input => {
    const {output} = await emergencyTriageAndGuidancePrompt(input);
    return output!;
  }
);
