import { resources } from '@/lib/data';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { PlusCircle, Book, FileText, Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

export default function ResourcesPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Resource Exchange</h1>
          <p className="text-muted-foreground">Share and find notes, books, and more.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Upload Resource
        </Button>
      </div>
      
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Course</TableHead>
              <TableHead>Shared By</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {resources.map((resource) => (
              <TableRow key={resource.id}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-3">
                    {resource.imageUrl ? (
                       <Image
                        src={resource.imageUrl}
                        alt={resource.name}
                        width={40}
                        height={40}
                        className="rounded-md object-cover"
                        data-ai-hint={resource.imageHint}
                      />
                    ) : (
                      <div className="w-10 h-10 bg-muted rounded-md flex items-center justify-center">
                        {resource.type === 'Book' ? <Book className="w-5 h-5 text-muted-foreground" /> : <FileText className="w-5 h-5 text-muted-foreground" />}
                      </div>
                    )}
                    <span>{resource.name}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={resource.type === 'Book' ? 'secondary' : 'outline'}>
                    {resource.type}
                  </Badge>
                </TableCell>
                <TableCell>{resource.course}</TableCell>
                <TableCell>{resource.sharedBy}</TableCell>
                <TableCell>{new Date(resource.date).toLocaleDateString()}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon">
                    <Download className="h-4 w-4" />
                    <span className="sr-only">Download</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
