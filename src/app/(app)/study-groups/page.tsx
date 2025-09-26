import { studyGroups } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, PlusCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export default function StudyGroupsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Study Groups</h1>
          <p className="text-muted-foreground">Find a group and collaborate with your peers.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Group
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {studyGroups.map((group) => (
          <Card key={group.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline">{group.name}</CardTitle>
              <CardDescription>{group.course}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <p className="text-sm text-muted-foreground">{group.description}</p>
              <div>
                <div className="flex justify-between items-center text-sm text-muted-foreground mb-1">
                  <span className="flex items-center gap-1"><Users className="h-4 w-4" /> Members</span>
                  <span>{group.members} / {group.maxMembers}</span>
                </div>
                <Progress value={(group.members / group.maxMembers) * 100} />
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full"
                disabled={group.members >= group.maxMembers}
              >
                {group.members >= group.maxMembers ? 'Full' : 'Join Group'}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
