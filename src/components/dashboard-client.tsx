'use client';

import { useEffect, useState } from 'react';
import { getNewsSummary, getRecommendations } from '@/app/actions';
import { Skeleton } from '@/components/ui/skeleton';
import { news, events, studyGroups, resources } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from './ui/badge';
import { ArrowRight, Bot, Calendar, Users, BookOpen } from 'lucide-react';

type Recommendations = {
  recommendedEvents: string[];
  recommendedStudyGroups: string[];
  recommendedResources: string[];
} | null;

export default function DashboardClient() {
  const [summary, setSummary] = useState('');
  const [recommendations, setRecommendations] = useState<Recommendations>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      const [summaryRes, recsRes] = await Promise.all([
        getNewsSummary(),
        getRecommendations(),
      ]);
      setSummary(summaryRes);
      setRecommendations(recsRes);
      setIsLoading(false);
    };
    fetchData();
  }, []);

  const renderRecommendations = (title: string, items: string[] | undefined, icon: React.ReactNode) => {
    if (!items || items.length === 0) return null;
    return (
      <div className="space-y-2">
        <h4 className="font-semibold flex items-center gap-2">{icon} {title}</h4>
        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
          {items.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Bot className="text-primary" /> AI-Powered Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ) : (
              <p className="text-muted-foreground">{summary}</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Campus News</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {news.map((item) => (
              <div key={item.id} className="flex gap-4 items-start">
                {item.imageUrl && (
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    width={120}
                    height={90}
                    className="rounded-lg object-cover"
                    data-ai-hint={item.imageHint}
                  />
                )}
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">{item.date}</p>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{item.content}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-1 space-y-6">
        <Card className="bg-accent/50 border-accent">
          <CardHeader>
            <CardTitle className="font-headline">For You</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-8 w-1/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-8 w-1/3 mt-4" />
                <Skeleton className="h-4 w-full" />
              </div>
            ) : (
              <>
                {renderRecommendations("Events", recommendations?.recommendedEvents, <Calendar className="w-4 h-4" />)}
                {renderRecommendations("Study Groups", recommendations?.recommendedStudyGroups, <Users className="w-4 h-4" />)}
                {renderRecommendations("Resources", recommendations?.recommendedResources, <BookOpen className="w-4 h-4" />)}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
