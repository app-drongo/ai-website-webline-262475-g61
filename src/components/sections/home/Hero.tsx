'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CheckCircle, Zap, Target } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  logoUrl: 'https://pub-${CLOUDFLARE_ACCOUNT_ID}.r2.dev/2b44d1d900c64bee0fdb00c0dbd9ad82.png',
  logoAlt: 'Webline Logo',
  badge: 'Expert Web Development',
  title: 'Clean, Modern Web Solutions That Drive Results',
  subtitle:
    'Transform your business with streamlined, efficient websites tailored to your unique needs. We deliver reliable digital solutions that help you grow.',
  ctaText: 'Start Your Project',
  ctaHref: '/contact',
  secondaryCtaText: 'View Our Work',
  secondaryCtaHref: '/portfolio',
  features: [
    'Results-driven design approach',
    'Seamless user experiences',
    'Expert development team',
  ],
  heroImageUrl:
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2426&q=80',
  heroImageAlt: 'Modern web development workspace',
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handlePrimaryCTA = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryCTA = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section id="hero" className="bg-background text-foreground min-h-screen flex items-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid gap-12 lg:gap-20 lg:grid-cols-2 items-center">
          {/* Content Column */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Logo */}
            <div className="flex items-center space-x-4">
              <Image
                src={config.logoUrl}
                alt={config.logoAlt}
                width={120}
                height={40}
                className="h-10 w-auto"
                data-editable-src="logoUrl"
                priority
              />
            </div>

            {/* Badge */}
            <Badge
              variant="secondary"
              className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors inline-flex items-center gap-2"
            >
              <Zap className="w-4 h-4" />
              <span data-editable="badge">{config.badge}</span>
            </Badge>

            {/* Main Heading */}
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                <span data-editable="title">{config.title}</span>
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-3">
              {config.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground" data-editable={`features[${idx}]`}>
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                onClick={handlePrimaryCTA}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 group"
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleSecondaryCTA}
                className="border-border hover:bg-accent hover:text-accent-foreground transition-all duration-200"
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
              >
                <Target className="w-4 h-4 mr-2" />
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>

          {/* Image Column */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="relative rounded-2xl overflow-hidden bg-card shadow-2xl">
              <Image
                src={config.heroImageUrl}
                alt={config.heroImageAlt}
                width={800}
                height={600}
                className="w-full h-auto object-cover"
                data-editable-src="heroImageUrl"
                priority
              />

              {/* Overlay gradient for better text contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/10 rounded-full blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
