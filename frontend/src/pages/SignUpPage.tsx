import { useState } from 'react';
import BusinessRegistrationForm from '@/components/BusinessRegistrationForm';
import BrandCustomizationPreview from '@/components/BrandCustomizationPreview';
import { Droplets, CheckCircle } from 'lucide-react';

const perks = [
  'Targeted distribution in your chosen area',
  'Brand visibility on every bottle',
  'Community goodwill and trust building',
  'Flexible quantity options starting at 500 bottles',
  'Dedicated campaign support team',
];

export default function SignUpPage() {
  const [previewData, setPreviewData] = useState({
    logoUrl: '',
    brandColor: '#0d9488',
    tagline: '',
    businessName: '',
  });

  return (
    <div className="min-h-screen bg-muted/20 py-12 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">

          {/* Left sticky panel */}
          <div className="lg:sticky lg:top-24 space-y-6">
            {/* Illustration */}
            <div className="rounded-2xl overflow-hidden shadow-md">
              <img
                src="/assets/generated/business-owner.dim_400x400.png"
                alt="Business owner"
                className="w-full object-cover"
              />
            </div>

            {/* Perks */}
            <div className="bg-card rounded-2xl border border-border p-6 space-y-3">
              <h3 className="font-bold text-foreground text-lg">What you get</h3>
              <ul className="space-y-2.5">
                {perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                    {perk}
                  </li>
                ))}
              </ul>
            </div>

            {/* Live brand preview */}
            <BrandCustomizationPreview
              logoUrl={previewData.logoUrl}
              brandColor={previewData.brandColor}
              tagline={previewData.tagline}
              businessName={previewData.businessName}
            />
          </div>

          {/* Right: Registration form */}
          <div className="bg-card rounded-2xl border border-border p-6 sm:p-8 shadow-sm">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <Droplets className="w-5 h-5 text-primary" />
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                  Partner Registration
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                Start Your Campaign
              </h2>
              <p className="text-muted-foreground mt-1.5">
                Fill in your details and customize your brand appearance on every bottle.
              </p>
            </div>

            <BusinessRegistrationForm onFormDataChange={setPreviewData} />
          </div>

        </div>
      </div>
    </div>
  );
}
