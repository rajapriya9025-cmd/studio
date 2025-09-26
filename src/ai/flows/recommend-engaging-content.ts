'use server';

/**
 * @fileOverview Recommends engaging content (events, groups, resources) to users based on their interests and needs.
 *
 * - recommendEngagingContent - A function that takes user profile information and returns personalized recommendations.
 * - RecommendEngagingContentInput - The input type for the recommendEngagingContent function.
 * - RecommendEngagingContentOutput - The return type for the recommendEngagingContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendEngagingContentInputSchema = z.object({
  userProfile: z.object({
    academicInterests: z
      .array(z.string())
      .describe('List of academic subjects the user is interested in.'),
    extracurricularInterests: z
      .array(z.string())
      .describe('List of extracurricular activities the user is interested in.'),
    pastEvents: z
      .array(z.string())
      .describe('List of past events the user has attended.'),
    studyGroups: z
      .array(z.string())
      .describe('List of study groups the user is a member of.'),
    resourcesAccessed: z
      .array(z.string())
      .describe('List of resources the user has accessed.'),
  }).describe('The user profile information.'),
});
export type RecommendEngagingContentInput = z.infer<
  typeof RecommendEngagingContentInputSchema
>;

const RecommendEngagingContentOutputSchema = z.object({
  recommendedEvents: z
    .array(z.string())
    .describe('List of recommended campus events.'),
  recommendedStudyGroups: z
    .array(z.string())
    .describe('List of recommended study groups.'),
  recommendedResources: z
    .array(z.string())
    .describe('List of recommended resources.'),
});
export type RecommendEngagingContentOutput = z.infer<
  typeof RecommendEngagingContentOutputSchema
>;

export async function recommendEngagingContent(
  input: RecommendEngagingContentInput
): Promise<RecommendEngagingContentOutput> {
  return recommendEngagingContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendEngagingContentPrompt',
  input: {schema: RecommendEngagingContentInputSchema},
  output: {schema: RecommendEngagingContentOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized recommendations for campus events, study groups, and resources to college students.

  Based on the user's profile and activity, suggest relevant opportunities that match their interests and academic needs.

  User Profile:
  Academic Interests: {{userProfile.academicInterests}}
  Extracurricular Interests: {{userProfile.extracurricularInterests}}
  Past Events: {{userProfile.pastEvents}}
  Study Groups: {{userProfile.studyGroups}}
  Resources Accessed: {{userProfile.resourcesAccessed}}

  Recommendations:
  Recommended Events:  Based on the user profile, recommend events.  Give a short reason why each event is being recommended.
  Recommended Study Groups: Based on the user profile, recommend study groups. Give a short reason why each group is being recommended.
  Recommended Resources: Based on the user profile, recommend resources. Give a short reason why each resource is being recommended.

  Please provide the recommendations in a structured format.
  `,
});

const recommendEngagingContentFlow = ai.defineFlow(
  {
    name: 'recommendEngagingContentFlow',
    inputSchema: RecommendEngagingContentInputSchema,
    outputSchema: RecommendEngagingContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
