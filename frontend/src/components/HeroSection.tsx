import { Link } from '@tanstack/react-router';
import { ArrowRight, Droplets, Heart, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-hero-gradient pt-16 pb-20 md:pt-24 md:pb-28">
      {/* Decorative wave background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute top-1/2 -left-32 w-80 h-80 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-secondary/20 blur-2xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <Droplets className="w-4 h-4" />
              Advertising with Purpose
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight tracking-tight mb-3">
              Advertise Your Brand.{' '}
              <span className="text-primary">Hydrate</span>{' '}
              Your Community.
            </h1>

            <p className="text-sm font-medium text-muted-foreground mb-6 tracking-wide">
              By Danish Siddiqui
            </p>

            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Put your brand on water bottles distributed in your target area. Every bottle is a conversation starter — and a genuine act of community care that builds lasting trust.
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-10">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <span>Targeted Distribution</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                  <Heart className="w-4 h-4 text-accent-foreground" />
                </div>
                <span>Community Impact</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                  <Droplets className="w-4 h-4 text-secondary-foreground" />
                </div>
                <span>Brand Trust</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/signup">
                <Button size="lg" className="rounded-full px-8 text-base font-semibold shadow-md hover:shadow-lg transition-shadow w-full sm:w-auto">
                  Start Your Campaign
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <a href="#how-it-works">
                <Button size="lg" variant="outline" className="rounded-full px-8 text-base font-semibold w-full sm:w-auto">
                  How It Works
                </Button>
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl transform rotate-3 scale-105" />
              <img
                src="/assets/generated/hero-banner.dim_1200x500.png"
                alt="Branded water bottles being distributed in the community"
                className="relative rounded-3xl shadow-2xl w-full object-cover"
                style={{ aspectRatio: '1200/500' }}
              />
              {/* Floating card */}
              <div className="absolute -bottom-4 -left-4 bg-card rounded-2xl shadow-lg p-4 flex items-center gap-3 border border-border">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Droplets className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Bottles Distributed</p>
                  <p className="text-lg font-bold text-foreground">10,000+</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
