import { Droplets, Tag } from 'lucide-react';

interface BrandCustomizationPreviewProps {
  logoUrl: string;
  brandColor: string;
  tagline: string;
  businessName?: string;
}

export default function BrandCustomizationPreview({
  logoUrl,
  brandColor,
  tagline,
  businessName,
}: BrandCustomizationPreviewProps) {
  const hasLogo = logoUrl.trim().length > 0;
  const hasTagline = tagline.trim().length > 0;
  const hasColor = brandColor.trim().length > 0;
  const hasName = businessName && businessName.trim().length > 0;

  const accentColor = hasColor ? brandColor : '#0d9488';

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
      {/* Preview header bar using brand color */}
      <div
        className="h-2 w-full"
        style={{ backgroundColor: accentColor }}
      />

      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
          Live Brand Preview
        </p>

        {/* Bottle mockup card */}
        <div className="rounded-xl border border-border bg-muted/30 p-4 flex items-center gap-4">
          {/* Logo area */}
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden border border-border"
            style={{ backgroundColor: hasColor ? `${accentColor}18` : undefined }}
          >
            {hasLogo ? (
              <img
                src={logoUrl}
                alt="Brand logo preview"
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                  (e.currentTarget.nextElementSibling as HTMLElement | null)?.style.setProperty('display', 'flex');
                }}
              />
            ) : null}
            <div
              className={`w-full h-full items-center justify-center ${hasLogo ? 'hidden' : 'flex'}`}
            >
              <Droplets
                className="w-7 h-7"
                style={{ color: accentColor }}
              />
            </div>
          </div>

          {/* Brand info */}
          <div className="flex-1 min-w-0">
            <p
              className="font-bold text-base truncate"
              style={{ color: hasName ? accentColor : undefined }}
            >
              {hasName ? businessName : (
                <span className="text-muted-foreground italic">Your Business Name</span>
              )}
            </p>
            {hasTagline ? (
              <p className="text-sm text-muted-foreground mt-0.5 flex items-center gap-1.5 truncate">
                <Tag className="w-3 h-3 flex-shrink-0" />
                {tagline}
              </p>
            ) : (
              <p className="text-sm text-muted-foreground/50 mt-0.5 italic">
                Your tagline will appear here
              </p>
            )}
          </div>

          {/* Color swatch */}
          <div className="flex-shrink-0 flex flex-col items-center gap-1">
            <div
              className="w-8 h-8 rounded-full border-2 border-white shadow-sm"
              style={{ backgroundColor: accentColor }}
            />
            {hasColor && (
              <span className="text-[10px] text-muted-foreground font-mono">{brandColor}</span>
            )}
          </div>
        </div>

        {/* Bottle label strip */}
        <div
          className="mt-3 rounded-lg px-4 py-2.5 flex items-center justify-between"
          style={{ backgroundColor: `${accentColor}15`, borderLeft: `3px solid ${accentColor}` }}
        >
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4" style={{ color: accentColor }} />
            <span className="text-xs font-medium text-foreground">
              {hasName ? businessName : 'Your Brand'} · Hydration Campaign
            </span>
          </div>
          <span className="text-xs text-muted-foreground">Bottle Label</span>
        </div>
      </div>
    </div>
  );
}
