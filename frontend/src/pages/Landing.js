import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Zap, Heart, TrendingUp, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Landing = () => {
  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <div className="noise-overlay" />
      
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block px-4 py-2 bg-accent/20 rounded-full">
                <span className="text-xs font-sans uppercase tracking-widest font-semibold text-foreground">
                  AI Ritual Designer
                </span>
              </div>
              
              <h1 className="font-serif text-5xl md:text-7xl tracking-tight leading-[0.9]">
                Transform who you're becoming
              </h1>
              
              <p className="text-lg md:text-xl font-sans leading-relaxed text-muted-foreground max-w-lg">
                Not another productivity app. RitualOS designs meaningful personal rituals that create real transformation in your emotional life.
              </p>
              
              <div className="flex gap-4">
                <Link to="/signup">
                  <Button 
                    size="lg" 
                    className="rounded-full px-8 py-6 text-base font-medium transition-all hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
                    data-testid="get-started-btn"
                  >
                    Get Started <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/login">
                  <Button 
                    variant="secondary" 
                    size="lg"
                    className="rounded-full px-8 py-6 text-base font-medium"
                  >
                    Login
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
                <img 
                  src="https://images.unsplash.com/photo-1636604902570-db546fae9813?crop=entropy&cs=srgb&fm=jpg&q=85"
                  alt="Abstract Aura"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-4">
              How it works
            </h2>
            <p className="text-lg text-muted-foreground">
              A multi-agent system designed for transformation
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-stone-50 rounded-2xl p-8 space-y-4 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-accent-foreground" />
              </div>
              <h3 className="font-serif text-2xl">Share how you feel</h3>
              <p className="text-muted-foreground leading-relaxed">
                Tell the AI Ritual Architect about your emotional state. It understands anxiety, stress, overwhelm, and everything in between.
              </p>
            </div>
            
            <div className="bg-stone-50 rounded-2xl p-8 space-y-4 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                <Zap className="h-6 w-6 text-accent-foreground" />
              </div>
              <h3 className="font-serif text-2xl">Get a personalized ritual</h3>
              <p className="text-muted-foreground leading-relaxed">
                Receive a custom 1-10 minute ritual designed specifically for your situation. Short, meaningful, and doable.
              </p>
            </div>
            
            <div className="bg-stone-50 rounded-2xl p-8 space-y-4 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                <Heart className="h-6 w-6 text-accent-foreground" />
              </div>
              <h3 className="font-serif text-2xl">Transform over time</h3>
              <p className="text-muted-foreground leading-relaxed">
                The system learns from your feedback and patterns, adapting rituals to create lasting identity-level change.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Flows Section */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-4">
              Four ways to transform
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-stone-100 p-8 space-y-4">
              <h3 className="font-serif text-2xl">Immediate Help</h3>
              <p className="text-muted-foreground">
                Feeling anxious, overwhelmed, or stuck right now? Get an instant ritual designed for your current emotional state.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl border border-stone-100 p-8 space-y-4">
              <h3 className="font-serif text-2xl">Daily Rituals</h3>
              <p className="text-muted-foreground">
                Build morning or evening rituals that anchor your day with intention and create consistent transformation.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl border border-stone-100 p-8 space-y-4">
              <h3 className="font-serif text-2xl">Transformation Journeys</h3>
              <p className="text-muted-foreground">
                7, 14, or 21-day journeys for deeper work on anxiety, self-worth, focus, heartbreak, or any personal transformation.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl border border-stone-100 p-8 space-y-4">
              <h3 className="font-serif text-2xl">Soft Restart</h3>
              <p className="text-muted-foreground">
                Skipped rituals? No guilt. Get a gentle restart ritual that helps you ease back in without shame.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-stone-900 text-stone-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight">
            Ready to reshape who you're becoming?
          </h2>
          <p className="text-xl text-stone-300">
            Join thousands using RitualOS for emotional transformation.
          </p>
          <Link to="/signup">
            <Button 
              size="lg" 
              className="rounded-full px-8 py-6 text-base font-medium bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg hover:scale-105 transition-all"
            >
              Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Landing;