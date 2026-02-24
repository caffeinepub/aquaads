import { RegisteredBusiness } from '@/backend';
import { Building2, Droplets, MapPin } from 'lucide-react';

interface DashboardStatsProps {
  businesses: RegisteredBusiness[];
}

export default function DashboardStats({ businesses }: DashboardStatsProps) {
  const totalBusinesses = businesses.length;

  const totalBottles = businesses.reduce((sum, b) => {
    return sum + Number(b.campaignDetails.quantity);
  }, 0);

  const distinctAreas = new Set(
    businesses.map((b) => b.campaignDetails.city.trim().toLowerCase())
  ).size;

  const stats = [
    {
      icon: Building2,
      label: 'Registered Businesses',
      value: totalBusinesses.toLocaleString(),
      color: 'bg-primary/10 text-primary',
      description: 'Brands advertising with us',
    },
    {
      icon: Droplets,
      label: 'Bottles Committed',
      value: totalBottles.toLocaleString(),
      color: 'bg-accent/20 text-accent-foreground',
      description: 'Total bottles to be distributed',
    },
    {
      icon: MapPin,
      label: 'Areas Covered',
      value: distinctAreas.toLocaleString(),
      color: 'bg-secondary text-secondary-foreground',
      description: 'Unique cities and regions',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="bg-card rounded-2xl border border-border p-6 flex items-start gap-4 hover:shadow-md transition-shadow"
          >
            <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center flex-shrink-0`}>
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-3xl font-extrabold text-foreground">{stat.value}</p>
              <p className="text-sm font-semibold text-foreground mt-0.5">{stat.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{stat.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
