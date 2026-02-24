import { RegisteredBusiness, BusinessType } from '@/backend';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Droplets, Tag } from 'lucide-react';

interface BusinessTableProps {
  businesses: RegisteredBusiness[];
}

function formatDate(time: bigint): string {
  const ms = Number(time / BigInt(1_000_000));
  return new Date(ms).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function formatBusinessType(type: BusinessType): string {
  const map: Record<BusinessType, string> = {
    [BusinessType.smallBusiness]: 'Small Business',
    [BusinessType.startup]: 'Startup',
    [BusinessType.brand]: 'Brand',
    [BusinessType.other]: 'Other',
  };
  return map[type] ?? 'Unknown';
}

function getTypeBadgeVariant(type: BusinessType): 'default' | 'secondary' | 'outline' {
  if (type === BusinessType.startup) return 'default';
  if (type === BusinessType.brand) return 'secondary';
  return 'outline';
}

export default function BusinessTable({ businesses }: BusinessTableProps) {
  if (businesses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center bg-card rounded-2xl border border-border">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <Droplets className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No Businesses Yet</h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          Be the first to register your business and start your water bottle advertising campaign.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-2xl border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              <TableHead className="font-semibold text-foreground">Business</TableHead>
              <TableHead className="font-semibold text-foreground">Contact Person</TableHead>
              <TableHead className="font-semibold text-foreground">Type</TableHead>
              <TableHead className="font-semibold text-foreground">Brand</TableHead>
              <TableHead className="font-semibold text-foreground">Tagline</TableHead>
              <TableHead className="font-semibold text-foreground">Target Area</TableHead>
              <TableHead className="font-semibold text-foreground text-right">Bottles</TableHead>
              <TableHead className="font-semibold text-foreground">Registered</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {businesses.map((business) => (
              <TableRow key={business.id} className="hover:bg-muted/20 transition-colors">
                {/* Business name + email */}
                <TableCell>
                  <div className="flex items-center gap-2.5">
                    {/* Logo thumbnail */}
                    {business.logoUrl ? (
                      <div className="w-8 h-8 rounded-lg border border-border overflow-hidden flex-shrink-0 bg-muted/30">
                        <img
                          src={business.logoUrl}
                          alt={`${business.name} logo`}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            const el = e.currentTarget as HTMLImageElement;
                            el.style.display = 'none';
                            const fallback = el.nextElementSibling as HTMLElement | null;
                            if (fallback) fallback.style.display = 'flex';
                          }}
                        />
                        <div
                          className="w-full h-full items-center justify-center hidden"
                          style={{ color: business.brandColor ?? undefined }}
                        >
                          <Droplets className="w-4 h-4" />
                        </div>
                      </div>
                    ) : (
                      <div
                        className="w-8 h-8 rounded-lg border border-border flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor: business.brandColor ? `${business.brandColor}18` : undefined,
                          color: business.brandColor ?? undefined,
                        }}
                      >
                        <Droplets className="w-4 h-4 text-muted-foreground" />
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-foreground">{business.name}</p>
                      <p className="text-xs text-muted-foreground truncate max-w-[160px]">
                        {business.email}
                      </p>
                    </div>
                  </div>
                </TableCell>

                <TableCell className="text-muted-foreground">{business.contactPerson}</TableCell>

                <TableCell>
                  <Badge variant={getTypeBadgeVariant(business.businessType)}>
                    {formatBusinessType(business.businessType)}
                  </Badge>
                </TableCell>

                {/* Brand color swatch */}
                <TableCell>
                  {business.brandColor ? (
                    <div className="flex items-center gap-2">
                      <div
                        className="w-5 h-5 rounded-full border border-border shadow-sm flex-shrink-0"
                        style={{ backgroundColor: business.brandColor }}
                        title={business.brandColor}
                      />
                      <span className="text-xs font-mono text-muted-foreground">
                        {business.brandColor}
                      </span>
                    </div>
                  ) : (
                    <span className="text-muted-foreground/40 text-sm">—</span>
                  )}
                </TableCell>

                {/* Tagline */}
                <TableCell>
                  {business.tagline ? (
                    <div className="flex items-center gap-1.5 max-w-[200px]">
                      <Tag className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                      <span className="text-sm text-muted-foreground truncate" title={business.tagline}>
                        {business.tagline}
                      </span>
                    </div>
                  ) : (
                    <span className="text-muted-foreground/40 text-sm">—</span>
                  )}
                </TableCell>

                <TableCell className="text-muted-foreground">{business.campaignDetails.city}</TableCell>

                <TableCell className="text-right">
                  <span className="font-semibold text-primary">
                    {Number(business.campaignDetails.quantity).toLocaleString()}
                  </span>
                </TableCell>

                <TableCell className="text-muted-foreground text-sm">
                  {formatDate(business.registeredAt)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
