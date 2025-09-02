'use server';
/**
 * @fileOverview This file defines a Genkit flow for AI-powered symptom analysis.
 *
 * - analyzeSymptoms - A function that takes user-provided symptoms and returns a health risk assessment and first aid guidance.
 * - AnalyzeSymptomsInput - The input type for the analyzeSymptoms function.
 * - AnalyzeSymptomsOutput - The return type for the analyzeSymptoms function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSymptomsInputSchema = z.object({
  symptoms: z
    .string()
    .describe("The patient's symptoms, described in their own language."),
  language: z
    .string()
    .optional()
    .describe('The language the symptoms are described in.'),
});
export type AnalyzeSymptomsInput = z.infer<typeof AnalyzeSymptomsInputSchema>;

const AnalyzeSymptomsOutputSchema = z.object({
  riskAssessment: z
    .string()
    .describe('An initial health risk assessment based on the symptoms.'),
  firstAidGuidance: z
    .string()
    .describe('First aid guidance based on the symptoms.'),
});
export type AnalyzeSymptomsOutput = z.infer<typeof AnalyzeSymptomsOutputSchema>;

export async function analyzeSymptoms(
  input: AnalyzeSymptomsInput
): Promise<AnalyzeSymptomsOutput> {
  return analyzeSymptomsFlow(input);
}

const analyzeSymptomsPrompt = ai.definePrompt({
  name: 'analyzeSymptomsPrompt',
  input: {schema: AnalyzeSymptomsInputSchema},
  output: {schema: AnalyzeSymptomsOutputSchema},
  prompt: `You are an AI-powered health assistant that analyzes a patient's symptoms and provides an initial health risk assessment and first aid guidance.

  Symptoms: {{{symptoms}}}
  Language: {{{language}}}

  Respond in the same language the symptoms were described in.

  Provide a concise risk assessment and practical first aid guidance. Focus on immediate steps the patient can take.`,
});

const analyzeSymptomsFlow = ai.defineFlow(
  {
    name: 'analyzeSymptomsFlow',
    inputSchema: AnalyzeSymptomsInputSchema,
    outputSchema: AnalyzeSymptomsOutputSchema,
  },
  async input => {
    const {output} = await analyzeSymptomsPrompt(input);
    return output!;
  }
);
