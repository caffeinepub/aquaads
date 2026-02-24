import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, Loader2, AlertCircle, Palette, Image, Tag } from 'lucide-react';
import { useRegisterBusiness } from '@/hooks/useQueries';
import { BusinessType } from '@/backend';

interface FormData {
  businessName: string;
  contactPerson: string;
  email: string;
  phone: string;
  businessType: string;
  description: string;
  city: string;
  quantity: string;
  logoUrl: string;
  brandColor: string;
  tagline: string;
}

interface FormErrors {
  businessName?: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  businessType?: string;
  description?: string;
  city?: string;
  quantity?: string;
  logoUrl?: string;
  tagline?: string;
}

interface BusinessRegistrationFormProps {
  onFormDataChange?: (data: { logoUrl: string; brandColor: string; tagline: string; businessName: string }) => void;
}

const QUANTITY_OPTIONS = [
  { value: '500', label: '500 bottles' },
  { value: '1000', label: '1,000 bottles' },
  { value: '2500', label: '2,500 bottles' },
  { value: '5000', label: '5,000+ bottles' },
];

const BUSINESS_TYPE_MAP: Record<string, BusinessType> = {
  smallBusiness: BusinessType.smallBusiness,
  startup: BusinessType.startup,
  brand: BusinessType.brand,
  other: BusinessType.other,
};

const PRESET_COLORS = [
  '#0d9488', // teal
  '#2563eb', // blue
  '#7c3aed', // violet
  '#dc2626', // red
  '#ea580c', // orange
  '#16a34a', // green
  '#db2777', // pink
  '#ca8a04', // yellow
];

function generateId(): string {
  return `biz_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateUrl(url: string): boolean {
  if (!url.trim()) return true; // optional
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export default function BusinessRegistrationForm({ onFormDataChange }: BusinessRegistrationFormProps) {
  const navigate = useNavigate();
  const { mutateAsync: registerBusiness, isPending } = useRegisterBusiness();
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const [formData, setFormData] = useState<FormData>({
    businessName: '',
    contactPerson: '',
    email: '',
    phone: '',
    businessType: '',
    description: '',
    city: '',
    quantity: '',
    logoUrl: '',
    brandColor: '#0d9488',
    tagline: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (field: keyof FormData, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    // Notify parent for live preview
    if (onFormDataChange) {
      onFormDataChange({
        logoUrl: updated.logoUrl,
        brandColor: updated.brandColor,
        tagline: updated.tagline,
        businessName: updated.businessName,
      });
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.businessName.trim()) newErrors.businessName = 'Business name is required';
    if (!formData.contactPerson.trim()) newErrors.contactPerson = 'Contact person name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.businessType) newErrors.businessType = 'Please select a business type';
    if (!formData.description.trim()) newErrors.description = 'Please describe your advertising goal';
    if (!formData.city.trim()) newErrors.city = 'Target city/region is required';
    if (!formData.quantity) newErrors.quantity = 'Please select a bottle quantity';
    if (formData.logoUrl && !validateUrl(formData.logoUrl)) {
      newErrors.logoUrl = 'Please enter a valid URL (e.g. https://example.com/logo.png)';
    }
    if (formData.tagline.length > 100) {
      newErrors.tagline = 'Tagline must be 100 characters or fewer';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validate()) return;

    try {
      const id = generateId();
      const businessType = BUSINESS_TYPE_MAP[formData.businessType];
      const quantity = BigInt(formData.quantity);

      await registerBusiness({
        id,
        name: formData.businessName,
        contactPerson: formData.contactPerson,
        email: formData.email,
        phone: formData.phone,
        businessType,
        description: formData.description,
        city: formData.city,
        quantity,
        logoUrl: formData.logoUrl.trim() || undefined,
        brandColor: formData.brandColor.trim() || undefined,
        tagline: formData.tagline.trim() || undefined,
      });

      setSuccess(true);
      setTimeout(() => {
        navigate({ to: '/dashboard' });
      }, 3000);
    } catch (err) {
      setServerError('Something went wrong. Please try again.');
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mb-6">
          <CheckCircle className="w-10 h-10 text-success" />
        </div>
        <h3 className="text-2xl font-bold text-foreground mb-3">You're In!</h3>
        <p className="text-muted-foreground max-w-sm mb-2">
          Your business has been successfully registered. We'll be in touch soon to get your campaign started.
        </p>
        <p className="text-sm text-muted-foreground">Redirecting to dashboard...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {serverError && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{serverError}</AlertDescription>
        </Alert>
      )}

      {/* Business Info */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider border-b border-border pb-2">
          Business Information
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="businessName">Business Name *</Label>
            <Input
              id="businessName"
              placeholder="e.g. Green Valley Café"
              value={formData.businessName}
              onChange={(e) => handleChange('businessName', e.target.value)}
              className={errors.businessName ? 'border-destructive' : ''}
            />
            {errors.businessName && (
              <p className="text-xs text-destructive">{errors.businessName}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="contactPerson">Contact Person *</Label>
            <Input
              id="contactPerson"
              placeholder="e.g. Sarah Johnson"
              value={formData.contactPerson}
              onChange={(e) => handleChange('contactPerson', e.target.value)}
              className={errors.contactPerson ? 'border-destructive' : ''}
            />
            {errors.contactPerson && (
              <p className="text-xs text-destructive">{errors.contactPerson}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@company.com"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className={errors.email ? 'border-destructive' : ''}
            />
            {errors.email && (
              <p className="text-xs text-destructive">{errors.email}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className={errors.phone ? 'border-destructive' : ''}
            />
            {errors.phone && (
              <p className="text-xs text-destructive">{errors.phone}</p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="businessType">Business Type *</Label>
          <Select
            value={formData.businessType}
            onValueChange={(val) => handleChange('businessType', val)}
          >
            <SelectTrigger className={errors.businessType ? 'border-destructive' : ''}>
              <SelectValue placeholder="Select your business type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="smallBusiness">Small Business</SelectItem>
              <SelectItem value="startup">Startup</SelectItem>
              <SelectItem value="brand">Brand</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
          {errors.businessType && (
            <p className="text-xs text-destructive">{errors.businessType}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="description">Advertising Goal *</Label>
          <Textarea
            id="description"
            placeholder="Tell us about your brand and what you hope to achieve with this campaign..."
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            className={`min-h-[100px] resize-none ${errors.description ? 'border-destructive' : ''}`}
          />
          {errors.description && (
            <p className="text-xs text-destructive">{errors.description}</p>
          )}
        </div>
      </div>

      {/* Campaign Targeting */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider border-b border-border pb-2">
          Campaign Targeting
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="city">Target City / Region *</Label>
            <Input
              id="city"
              placeholder="e.g. Austin, TX"
              value={formData.city}
              onChange={(e) => handleChange('city', e.target.value)}
              className={errors.city ? 'border-destructive' : ''}
            />
            {errors.city && (
              <p className="text-xs text-destructive">{errors.city}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="quantity">Estimated Bottle Quantity *</Label>
            <Select
              value={formData.quantity}
              onValueChange={(val) => handleChange('quantity', val)}
            >
              <SelectTrigger className={errors.quantity ? 'border-destructive' : ''}>
                <SelectValue placeholder="Select quantity" />
              </SelectTrigger>
              <SelectContent>
                {QUANTITY_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.quantity && (
              <p className="text-xs text-destructive">{errors.quantity}</p>
            )}
          </div>
        </div>
      </div>

      {/* Brand Customization */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider border-b border-border pb-2 flex items-center gap-2">
          <Palette className="w-4 h-4 text-primary" />
          Brand Customization
          <span className="text-muted-foreground font-normal normal-case tracking-normal text-xs ml-1">(optional)</span>
        </h3>

        {/* Logo URL */}
        <div className="space-y-1.5">
          <Label htmlFor="logoUrl" className="flex items-center gap-1.5">
            <Image className="w-3.5 h-3.5" />
            Brand Logo URL
          </Label>
          <Input
            id="logoUrl"
            type="url"
            placeholder="https://yourcompany.com/logo.png"
            value={formData.logoUrl}
            onChange={(e) => handleChange('logoUrl', e.target.value)}
            className={errors.logoUrl ? 'border-destructive' : ''}
          />
          {errors.logoUrl ? (
            <p className="text-xs text-destructive">{errors.logoUrl}</p>
          ) : (
            <p className="text-xs text-muted-foreground">
              Paste a direct link to your logo image (PNG, JPG, SVG)
            </p>
          )}
        </div>

        {/* Brand Color */}
        <div className="space-y-2">
          <Label className="flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5" />
            Primary Brand Color
          </Label>
          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                type="color"
                id="brandColorPicker"
                value={formData.brandColor}
                onChange={(e) => handleChange('brandColor', e.target.value)}
                className="w-10 h-10 rounded-lg border border-border cursor-pointer p-0.5 bg-card"
                title="Pick a color"
              />
            </div>
            <Input
              id="brandColor"
              placeholder="#0d9488"
              value={formData.brandColor}
              onChange={(e) => handleChange('brandColor', e.target.value)}
              className="w-32 font-mono text-sm"
              maxLength={7}
            />
            <div className="flex items-center gap-1.5 flex-wrap">
              {PRESET_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  title={color}
                  onClick={() => handleChange('brandColor', color)}
                  className="w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1"
                  style={{
                    backgroundColor: color,
                    borderColor: formData.brandColor === color ? 'white' : 'transparent',
                    boxShadow: formData.brandColor === color ? `0 0 0 2px ${color}` : undefined,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div className="space-y-1.5">
          <Label htmlFor="tagline" className="flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5" />
            Campaign Tagline / Slogan
          </Label>
          <div className="relative">
            <Input
              id="tagline"
              placeholder="e.g. Refreshing your community, one bottle at a time"
              value={formData.tagline}
              onChange={(e) => handleChange('tagline', e.target.value)}
              maxLength={100}
              className={errors.tagline ? 'border-destructive pr-16' : 'pr-16'}
            />
            <span
              className={`absolute right-3 top-1/2 -translate-y-1/2 text-xs tabular-nums ${
                formData.tagline.length > 90 ? 'text-destructive' : 'text-muted-foreground'
              }`}
            >
              {formData.tagline.length}/100
            </span>
          </div>
          {errors.tagline && (
            <p className="text-xs text-destructive">{errors.tagline}</p>
          )}
        </div>
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full rounded-full text-base font-semibold"
        disabled={isPending}
      >
        {isPending ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Registering...
          </>
        ) : (
          'Register My Business'
        )}
      </Button>

      <p className="text-xs text-center text-muted-foreground">
        By registering, you agree to our terms of service. We'll contact you within 24 hours to discuss your campaign.
      </p>
    </form>
  );
}
