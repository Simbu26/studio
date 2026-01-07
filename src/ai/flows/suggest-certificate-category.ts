'use server';

/**
 * @fileOverview Suggests a certificate category based on the certificate's content.
 *
 * - suggestCertificateCategory - A function that suggests a certificate category.
 * - SuggestCertificateCategoryInput - The input type for the suggestCertificateCategory function.
 * - SuggestCertificateCategoryOutput - The return type for the suggestCertificateCategory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCertificateCategoryInputSchema = z.object({
  certificateDataUri: z
    .string()
    .describe(
      "A certificate document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type SuggestCertificateCategoryInput = z.infer<typeof SuggestCertificateCategoryInputSchema>;

const SuggestCertificateCategoryOutputSchema = z.object({
  suggestedCategory: z
    .string()
    .describe('The suggested category for the certificate (e.g., Technical, Sports, Workshop, Internship, Others).'),
});
export type SuggestCertificateCategoryOutput = z.infer<typeof SuggestCertificateCategoryOutputSchema>;

export async function suggestCertificateCategory(
  input: SuggestCertificateCategoryInput
): Promise<SuggestCertificateCategoryOutput> {
  return suggestCertificateCategoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCertificateCategoryPrompt',
  input: {schema: SuggestCertificateCategoryInputSchema},
  output: {schema: SuggestCertificateCategoryOutputSchema},
  prompt: `You are an AI assistant helping students categorize their certificates.
  Based on the content of the uploaded certificate, suggest an appropriate category from the following options: Technical, Sports, Workshop, Internship, Others.

  Certificate Content: {{media url=certificateDataUri}}

  Suggested Category:`,
});

const suggestCertificateCategoryFlow = ai.defineFlow(
  {
    name: 'suggestCertificateCategoryFlow',
    inputSchema: SuggestCertificateCategoryInputSchema,
    outputSchema: SuggestCertificateCategoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
