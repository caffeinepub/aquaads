import { ClipboardList, MapPin, Truck, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: ClipboardList,
    step: '01',
    title: 'Sign Up & Share Your Brand',
    description:
      'Register your business and tell us about your brand. Share your advertising goals and what makes your business unique.',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: MapPin,
    step: '02',
    title: 'Choose Your Target Area',
    description:
      'Select the city or region where you want your branded bottles distributed. Pick the quantity that fits your campaign budget.',
    color: 'bg-accent/20 text-accent-foreground',
  },
  {
    icon: Truck,
    step: '03',
    title: 'We Distribute Your Bottles',
    description:
      'Our team distributes your branded water bottles throughout your chosen area, putting your brand directly in the hands of your community.',
    color: 'bg-secondary text-secondary-foreground',
  },
  {
    icon: CheckCircle,
    step: '04',
    title: 'Build Trust & Visibility',
    description:
      'Your brand gains visibility while genuinely helping people. Community members associate your brand with care and generosity.',
    color: 'bg-success/10 text-success',
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-widest mb-3">
            Simple Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
            How AquaAds Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From sign-up to distribution, we make it easy for your brand to make a real impact in your community.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative group">
                {/* Connector line (desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-border z-0 -translate-x-1/2" />
                )}

                <div className="relative z-10 flex flex-col items-center text-center p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-md transition-all duration-300">
                  {/* Step number */}
                  <span className="text-xs font-bold text-muted-foreground/50 mb-3 tracking-widest">
                    STEP {step.step}
                  </span>

                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8" />
                  </div>

                  {/* Content */}
                  <h3 className="text-base font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
