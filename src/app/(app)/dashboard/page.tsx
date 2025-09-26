import DashboardClient from '@/components/dashboard-client';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening on campus.</p>
      </div>
      <DashboardClient />
    </div>
  );
}
