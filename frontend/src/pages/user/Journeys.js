import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, TrendingUp, Calendar, Check } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const Journeys = () => {
  const [journeys, setJourneys] = useState([]);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [goal, setGoal] = useState('');
  const [duration, setDuration] = useState('7');
  const [loading, setLoading] = useState(false);

  const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

  useEffect(() => {
    fetchJourneys();
  }, []);

  const fetchJourneys = async () => {
    try {
      const response = await axios.get(`${API_URL}/journeys`);
      setJourneys(response.data);
    } catch (error) {
      toast.error('Failed to fetch journeys');
    }
  };

  const handleCreateJourney = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${API_URL}/journeys/create`, {
        goal,
        duration_days: parseInt(duration)
      });
      
      toast.success('Journey created!');
      setShowCreateDialog(false);
      setGoal('');
      setDuration('7');
      fetchJourneys();
    } catch (error) {
      toast.error('Failed to create journey');
    } finally {
      setLoading(false);
    }
  };

  const handleProgressUpdate = async (journeyId) => {
    try {
      const response = await axios.post(`${API_URL}/journeys/${journeyId}/progress`);
      
      if (response.data.is_complete) {
        toast.success('Journey completed! 🎉');
      } else {
        toast.success(`Day ${response.data.current_day} completed!`);
      }
      
      fetchJourneys();
    } catch (error) {
      toast.error('Failed to update progress');
    }
  };

  const JourneyCard = ({ journey }) => {
    const progress = ((journey.current_day + 1) / journey.duration_days) * 100;
    const isComplete = !journey.is_active;

    return (
      <Card className="rounded-2xl" data-testid={`journey-card-${journey.id}`}>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="font-serif text-xl mb-2">{journey.title}</CardTitle>
              <CardDescription>{journey.goal}</CardDescription>
            </div>
            {isComplete && (
              <div className="inline-flex px-3 py-1 bg-accent rounded-full text-xs font-medium text-accent-foreground">
                Completed
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">
                Day {journey.current_day + 1} of {journey.duration_days}
              </span>
            </div>
            <div className="w-full bg-stone-100 rounded-full h-2">
              <div 
                className="bg-accent rounded-full h-2 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {journey.daily_rituals.length > 0 && (
            <div>
              <h4 className="text-sm font-medium mb-2">Today's Practice:</h4>
              <p className="text-sm text-muted-foreground">
                {journey.daily_rituals[journey.current_day] || 'Rest day'}
              </p>
            </div>
          )}

          {journey.is_active && (
            <Button
              className="w-full rounded-full"
              onClick={() => handleProgressUpdate(journey.id)}
              data-testid="complete-day-btn"
            >
              <Check className="mr-2 h-4 w-4" />
              Complete Day {journey.current_day + 1}
            </Button>
          )}
        </CardContent>
      </Card>
    );
  };

  const activeJourneys = journeys.filter(j => j.is_active);
  const completedJourneys = journeys.filter(j => !j.is_active);

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <div className="noise-overlay" />
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-2" data-testid="journeys-page">
              Transformation Journeys
            </h1>
            <p className="text-lg text-muted-foreground">Multi-day paths to lasting change</p>
          </div>
          <Button 
            className="rounded-full"
            onClick={() => setShowCreateDialog(true)}
            data-testid="create-journey-btn"
          >
            <Plus className="mr-2 h-5 w-5" />
            New Journey
          </Button>
        </div>

        {/* Active Journeys */}
        {activeJourneys.length > 0 && (
          <div className="mb-12">
            <h2 className="font-serif text-2xl mb-6">Active Journeys</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeJourneys.map((journey) => (
                <JourneyCard key={journey.id} journey={journey} />
              ))}
            </div>
          </div>
        )}

        {/* Completed Journeys */}
        {completedJourneys.length > 0 && (
          <div>
            <h2 className="font-serif text-2xl mb-6">Completed Journeys</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {completedJourneys.map((journey) => (
                <JourneyCard key={journey.id} journey={journey} />
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {journeys.length === 0 && (
          <Card className="rounded-2xl text-center py-12">
            <CardContent>
              <TrendingUp className="h-16 w-16 text-accent mx-auto mb-4" />
              <h3 className="font-serif text-2xl mb-2">Start Your First Journey</h3>
              <p className="text-muted-foreground mb-6">
                Create a multi-day transformation journey tailored to your goals
              </p>
              <Button 
                className="rounded-full"
                onClick={() => setShowCreateDialog(true)}
              >
                <Plus className="mr-2 h-5 w-5" />
                Create Journey
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Create Journey Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Create New Journey</DialogTitle>
            <DialogDescription>
              Design a transformation journey with AI guidance
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleCreateJourney} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="goal">What do you want to work on?</Label>
              <Input
                id="goal"
                placeholder="e.g., anxiety, self-worth, focus, heartbreak"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                required
                className="rounded-xl"
                data-testid="journey-goal-input"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration">Journey Duration</Label>
              <Select value={duration} onValueChange={setDuration}>
                <SelectTrigger className="rounded-xl" data-testid="journey-duration-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">7 days</SelectItem>
                  <SelectItem value="14">14 days</SelectItem>
                  <SelectItem value="21">21 days</SelectItem>
                  <SelectItem value="30">30 days</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              className="w-full rounded-full"
              disabled={loading}
              data-testid="create-journey-submit-btn"
            >
              {loading ? 'Creating Journey...' : 'Create Journey'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Journeys;