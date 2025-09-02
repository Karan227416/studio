// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview Generates personalized health education and preventive care tips using AI.
 *
 * - getPersonalizedHealthTips - A function that generates personalized health education and preventive care tips.
 * - PersonalizedHealthTipsInput - The input type for the getPersonalizedHealthTips function.
 * - PersonalizedHealthTipsOutput - The return type for the getPersonalizedHealthTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedHealthTipsInputSchema = z.object({
  age: z.number().describe('The age of the user.'),
  gender: z.string().describe('The gender of the user (male, female, or other).'),
  lifestyle: z.string().describe('Description of the user\'s lifestyle and habits.'),
  healthConcerns: z.string().describe('Any specific health concerns the user has.'),
  indianLanguage: z.string().describe('The user\'s preferred Indian language for the tips.'),
});
export type PersonalizedHealthTipsInput = z.infer<typeof PersonalizedHealthTipsInputSchema>;

const PersonalizedHealthTipsOutputSchema = z.object({
  healthTips: z.string().describe('Personalized health education and preventive care tips.'),
});
export type PersonalizedHealthTipsOutput = z.infer<typeof PersonalizedHealthTipsOutputSchema>;

export async function getPersonalizedHealthTips(input: PersonalizedHealthTipsInput): Promise<PersonalizedHealthTipsOutput> {
  return personalizedHealthTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedHealthTipsPrompt',
  input: {schema: PersonalizedHealthTipsInputSchema},
  output: {schema: PersonalizedHealthTipsOutputSchema},
  prompt: `You are a personalized health assistant. Generate personalized health education and preventive care tips for the user based on their age, gender, lifestyle, health concerns, and preferred Indian language.

Age: {{{age}}}
Gender: {{{gender}}}
Lifestyle: {{{lifestyle}}}
Health Concerns: {{{healthConcerns}}}
Preferred Language: {{{indianLanguage}}}

Tips:`, // Ensure "Tips:" is present to guide the model to provide the health tips.
});

const personalizedHealthTipsFlow = ai.defineFlow(
  {
    name: 'personalizedHealthTipsFlow',
    inputSchema: PersonalizedHealthTipsInputSchema,
    outputSchema: PersonalizedHealthTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
