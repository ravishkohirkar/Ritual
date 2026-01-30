import React, { useState } from 'react';
import { AlertCircle, Heart, Wind } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const EmergencyCalm = () => {
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [breathCount, setBreathCount] = useState(0);

  const emergencySteps = [
    {
      title: "You're Safe",
      instruction: "First, know this: You are safe right now. This feeling will pass.",
      action: "Take one deep breath",
      duration: 5
    },
    {
      title: "Ground Yourself",
      instruction: "Press your feet firmly into the ground. Feel the surface beneath you.",
      action: "Notice 3 things you can see",
      duration: 10
    },
    {
      title: "Breathe With Me",
      instruction: "We'll do 5 calming breaths together. Breathe in for 4, hold for 4, out for 6.",
      action: "Start breathing",
      duration: 60
    },
    {
      title: "You're Doing Great",
      instruction: "Place your hand on your heart. Feel it beating. You're here. You're okay.",
      action: "Rest here for a moment",
      duration: 10
    }
  ];

  const startEmergencyRitual = () => {
    setIsActive(true);
    setCurrentStep(0);
    setBreathCount(0);
  };

  const nextStep = () => {
    if (currentStep < emergencySteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsActive(false);
      setCurrentStep(0);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <div className="noise-overlay" />
      <Navbar />
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        {!isActive ? (
          <div className="space-y-8">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="h-10 w-10 text-red-600" />
              </div>
              <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-4" data-testid="emergency-calm">
                Emergency Calm
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                For panic attacks, acute anxiety, or overwhelming moments
              </p>
            </div>

            <Card className="rounded-2xl border-red-200 bg-red-50">
              <CardContent className="py-8 text-center">
                <h2 className="font-serif text-2xl mb-4">Feeling panic or overwhelming anxiety?</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  This 90-second ritual will help ground you and calm your nervous system. Press the button when you're ready.
                </p>
                <Button
                  size="lg"
                  className="rounded-full px-8 py-6 text-lg"
                  onClick={startEmergencyRitual}
                  data-testid="start-emergency-btn"
                >
                  I Need Calm Now
                </Button>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="font-serif text-xl">When to use this</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p>• Panic attack or severe anxiety</p>
                  <p>• Overwhelming emotional distress</p>
                  <p>• Feeling disconnected from reality</p>
                  <p>• Can't catch your breath</p>
                  <p>• Need immediate grounding</p>
                </CardContent>
              </Card>

              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="font-serif text-xl">What this does</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p>• Activates your parasympathetic nervous system</p>
                  <p>• Grounds you in the present moment</p>
                  <p>• Slows your heart rate and breathing</p>
                  <p>• Provides immediate emotional safety</p>
                  <p>• Takes only 90 seconds</p>
                </CardContent>
              </Card>
            </div>

            <Card className="rounded-2xl bg-accent/10 border-accent/20">
              <CardContent className="py-6">
                <p className="text-sm text-center">
                  <strong>Note:</strong> This is an emergency grounding ritual, not a substitute for professional mental health care. If you're in crisis, please contact a mental health professional or crisis helpline.
                </p>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="space-y-8">
            <Card className="rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100">
              <CardContent className="py-12 text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto">
                  {currentStep === 2 ? (
                    <Wind className="h-8 w-8 text-blue-600 animate-pulse" />
                  ) : (
                    <Heart className="h-8 w-8 text-blue-600" />
                  )}
                </div>

                <div>
                  <h2 className="font-serif text-3xl mb-2">
                    {emergencySteps[currentStep].title}
                  </h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    {emergencySteps[currentStep].instruction}
                  </p>
                </div>

                {currentStep === 2 && (
                  <div className="space-y-4">
                    <div className="text-6xl font-serif font-bold text-blue-900">
                      {breathCount}/5
                    </div>
                    <p className="text-sm text-muted-foreground">breaths completed</p>
                  </div>
                )}

                <Button
                  size="lg"
                  className="rounded-full px-8 py-6"
                  onClick={() => {
                    if (currentStep === 2 && breathCount < 5) {
                      setBreathCount(breathCount + 1);
                    } else {
                      nextStep();
                    }
                  }}
                  data-testid="next-step-btn"
                >
                  {currentStep === 2 && breathCount < 5
                    ? "Breath Complete"
                    : emergencySteps[currentStep].action}
                </Button>
              </CardContent>
            </Card>

            {/* Progress */}
            <div className="flex gap-2 justify-center">
              {emergencySteps.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all ${
                    index <= currentStep ? 'w-12 bg-blue-600' : 'w-2 bg-stone-200'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmergencyCalm;