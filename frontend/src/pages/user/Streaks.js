import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Flame, Award, Calendar } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Streaks = () => {
  const [streakData, setStreakData] = useState({
    current_streak: 0,
    longest_streak: 0,
    total_rituals_completed: 0,
    last_ritual_date: null
  });

  const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

  useEffect(() => {
    fetchStreakData();
  }, []);

  const fetchStreakData = async () => {
    try {
      const response = await axios.get(`${API_URL}/streaks`);
      setStreakData(response.data);
    } catch (error) {
      console.error('Failed to fetch streak data:', error);
    }
  };

  const milestones = [
    { days: 7, title: '7-Day Warrior', icon: '🔥', achieved: streakData.longest_streak >= 7 },
    { days: 14, title: '2-Week Champion', icon: '⭐', achieved: streakData.longest_streak >= 14 },
    { days: 21, title: 'Habit Former', icon: '💎', achieved: streakData.longest_streak >= 21 },
    { days: 30, title: 'Monthly Master', icon: '👑', achieved: streakData.longest_streak >= 30 },
    { days: 50, title: 'Transformation Hero', icon: '🏆', achieved: streakData.longest_streak >= 50 },
    { days: 100, title: 'Century Legend', icon: '🌟', achieved: streakData.longest_streak >= 100 }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <div className="noise-overlay" />
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        <div className="mb-8">
          <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-2" data-testid="streaks-page">
            Your Transformation Streak
          </h1>
          <p className="text-lg text-muted-foreground">Consistency creates transformation</p>
        </div>

        {/* Current Streak */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="rounded-2xl bg-gradient-to-br from-orange-50 to-red-50 border-orange-100">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">Current Streak</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <Flame className="h-12 w-12 text-orange-600" />
                <div>
                  <div className="text-4xl font-serif font-bold text-orange-900">
                    {streakData.current_streak}
                  </div>
                  <div className="text-sm text-muted-foreground">days</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">Longest Streak</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <Award className="h-12 w-12 text-accent-foreground" />
                <div>
                  <div className="text-4xl font-serif font-bold">
                    {streakData.longest_streak}
                  </div>
                  <div className="text-sm text-muted-foreground">days</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Rituals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <Calendar className="h-12 w-12 text-primary" />
                <div>
                  <div className="text-4xl font-serif font-bold">
                    {streakData.total_rituals_completed}
                  </div>
                  <div className="text-sm text-muted-foreground">completed</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Milestones */}
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="font-serif text-2xl">Milestones</CardTitle>
            <CardDescription>Track your transformation journey</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {milestones.map((milestone) => (
                <div
                  key={milestone.days}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    milestone.achieved
                      ? 'bg-accent/10 border-accent'
                      : 'bg-stone-50 border-stone-200 opacity-50'
                  }`}
                  data-testid={`milestone-${milestone.days}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{milestone.icon}</span>
                    <div className="flex-1">
                      <div className="font-serif text-lg font-semibold">{milestone.title}</div>
                      <div className="text-sm text-muted-foreground">{milestone.days} day streak</div>
                    </div>
                    {milestone.achieved && (
                      <div className="text-accent-foreground text-sm font-medium">✓ Unlocked</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Motivation */}
        <Card className="rounded-2xl mt-8 bg-accent/10 border-accent/20">
          <CardContent className="py-6 text-center">
            <p className="text-lg leading-relaxed">
              {streakData.current_streak === 0
                ? "Start your transformation journey today. Every ritual completed builds momentum."
                : streakData.current_streak < 7
                ? `You're on day ${streakData.current_streak}! Keep going - consistency is everything.`
                : streakData.current_streak < 21
                ? `${streakData.current_streak} days strong! You're building a powerful habit.`
                : `${streakData.current_streak} days of transformation! You're becoming who you want to be.`}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Streaks;