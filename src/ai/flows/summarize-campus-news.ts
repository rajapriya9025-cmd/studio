'use server';

/**
 * @fileOverview Summarizes the campus news feed for quick information consumption.
 *
 * - summarizeCampusNews - A function that summarizes the campus news feed.
 * - SummarizeCampusNewsInput - The input type for the summarizeCampusNews function.
 * - SummarizeCampusNewsOutput - The return type for the summarizeCampusNews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCampusNewsInputSchema = z.object({
  newsFeed: z
    .string()
    .describe('The complete text of the campus news feed to summarize.'),
});
export type SummarizeCampusNewsInput = z.infer<typeof SummarizeCampusNewsInputSchema>;

const SummarizeCampusNewsOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the campus news feed, highlighting key announcements and events.'),
});
export type SummarizeCampusNewsOutput = z.infer<typeof SummarizeCampusNewsOutputSchema>;

export async function summarizeCampusNews(input: SummarizeCampusNewsInput): Promise<SummarizeCampusNewsOutput> {
  return summarizeCampusNewsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeCampusNewsPrompt',
  input: {schema: SummarizeCampusNewsInputSchema},
  output: {schema: SummarizeCampusNewsOutputSchema},
  prompt: `Summarize the following campus news feed, highlighting key announcements and events:

{{{newsFeed}}}

Provide a concise summary that allows students to quickly stay informed.`,
});

const summarizeCampusNewsFlow = ai.defineFlow(
  {
    name: 'summarizeCampusNewsFlow',
    inputSchema: SummarizeCampusNewsInputSchema,
    outputSchema: SummarizeCampusNewsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
