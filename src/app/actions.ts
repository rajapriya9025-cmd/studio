'use server';

import { recommendEngagingContent } from '@/ai/flows/recommend-engaging-content';
import { summarizeCampusNews } from '@/ai/flows/summarize-campus-news';
import { news, userProfile } from '@/lib/data';

export async function getNewsSummary() {
  try {
    const newsFeed = news.map(item => `${item.title}: ${item.content}`).join('\n\n');
    const result = await summarizeCampusNews({ newsFeed });
    return result.summary;
  } catch (error) {
    console.error('Error in getNewsSummary:', error);
    return 'Could not generate summary at this time.';
  }
}

export async function getRecommendations() {
  try {
    const result = await recommendEngagingContent({ userProfile });
    return result;
  } catch (error) {
    console.error('Error in getRecommendations:', error);
    return null;
  }
}
