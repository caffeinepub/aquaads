import { Link } from '@tanstack/react-router';
import { useGetAllBusinesses } from '@/hooks/useQueries';
import DashboardStats from '@/components/DashboardStats';
import BusinessTable from '@/components/BusinessTable';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { RefreshCw, Plus, LayoutDashboard } from 'lucide-react';

function TableSkeleton() {
  return (
    <div className="bg-card rounded-2xl border border-border p-6 space-y-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="flex gap-4">
          <Skeleton className="h-5 w-1/4" />
          <Skeleton className="h-5 w-1/5" />
          <Skeleton className="h-5 w-1/6" />
          <Skeleton className="h-5 w-1/6" />
          <Skeleton className="h-5 w-1/8" />
        </div>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const { data: businesses = [], isLoading, isError, refetch, isFetching } = useGetAllBusinesses();

  return (
    <div className="min-h-screen bg-muted/20 py-10 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">Campaign Dashboard</h1>
              <p className="text-sm text-muted-foreground">Overview of all registered businesses and campaigns</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              disabled={isFetching}
              className="rounded-full"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isFetching ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Link to="/signup">
              <Button size="sm" className="rounded-full">
                <Plus className="w-4 h-4 mr-2" />
                Add Business
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-8">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-card rounded-2xl border border-border p-6">
                  <Skeleton className="h-8 w-16 mb-2" />
                  <Skeleton className="h-4 w-32" />
                </div>
              ))}
            </div>
          ) : (
            <DashboardStats businesses={businesses} />
          )}
        </div>

        {/* Table Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Registered Businesses</h2>
            {!isLoading && (
              <span className="text-sm text-muted-foreground">
                {businesses.length} {businesses.length === 1 ? 'business' : 'businesses'}
              </span>
            )}
          </div>

          {isError ? (
            <div className="bg-card rounded-2xl border border-destructive/30 p-8 text-center">
              <p className="text-destructive font-medium mb-3">Failed to load businesses</p>
              <Button variant="outline" size="sm" onClick={() => refetch()} className="rounded-full">
                Try Again
              </Button>
            </div>
          ) : isLoading ? (
            <TableSkeleton />
          ) : (
            <BusinessTable businesses={businesses} />
          )}
        </div>
      </div>
    </div>
  );
}
