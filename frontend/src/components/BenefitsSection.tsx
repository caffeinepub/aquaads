import { Link } from '@tanstack/react-router';
import { TrendingUp, Users, Shield, Leaf, Target, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const benefits = [
  {
    icon: TrendingUp,
    title: 'Boost Brand Visibility',
    description:
      'Your logo and message reach hundreds or thousands of people in your target area through a tangible, memorable medium.',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: Users,
    title: 'Community Goodwill',
    description:
      'By providing free water, your brand becomes associated with generosity and care — creating genuine emotional connections.',
    color: 'bg-accent/20 text-accent-foreground',
  },
  {
    icon: Shield,
    title: 'Build Customer Trust',
    description:
      'Consumers trust brands that give back. Showing you care about your community translates directly into customer loyalty.',
    color: 'bg-secondary text-secondary-foreground',
  },
  {
    icon: Target,
    title: 'Hyper-Local Targeting',
    description:
      'Choose exactly where your bottles are distributed. Reach the neighborhoods, events, or areas most relevant to your business.',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: Leaf,
    title: 'Sustainable Impact',
    description:
      'Our eco-conscious approach ensures your advertising campaign also contributes positively to the environment and community health.',
    color: 'bg-success/10 text-success',
  },
  {
    icon: Star,
    title: 'Affordable for All Sizes',
    description:
      'Whether you\'re a small local shop or a growing startup, our flexible packages make impactful advertising accessible to everyone.',
    color: 'bg-accent/20 text-accent-foreground',
  },
];

export default function BenefitsSection() {
  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-widest mb-3">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
            Advertising That Does More
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            AquaAds isn't just advertising — it's a movement. Every bottle you sponsor helps your brand and your community at the same time.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-card rounded-2xl border border-border p-6 hover:shadow-md hover:border-primary/20 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-xl ${benefit.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="relative overflow-hidden bg-primary rounded-3xl p-8 md:p-12 text-center">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/5 blur-2xl" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-white/5 blur-2xl" />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-primary-foreground mb-3">
              Ready to Make an Impact?
            </h3>
            <p className="text-primary-foreground/80 text-base mb-6 max-w-xl mx-auto">
              Join businesses already building trust and visibility through community-focused advertising.
            </p>
            <Link to="/signup">
              <Button
                size="lg"
                variant="secondary"
                className="rounded-full px-8 text-base font-semibold shadow-md"
              >
                Start Your Campaign Today
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
