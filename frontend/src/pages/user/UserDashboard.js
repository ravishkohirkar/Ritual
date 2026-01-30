import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Sparkles, MessageCircle, BookOpen, TrendingUp, Heart, Flame, Smile, AlertCircle } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { getDailyQuote } from '@/utils/indianWisdom';

const UserDashboard = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [rituals, setRituals] = useState([]);
  const [journeys, setJourneys] = useState([]);
  const [loading, setLoading] = useState(true);
  const dailyQuote = getDailyQuote();

  const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [ritualsRes, journeysRes] = await Promise.all([
        axios.get(`${API_URL}/rituals`),
        axios.get(`${API_URL}/journeys`)
      ]);
      
      setRituals(ritualsRes.data.slice(0, 3));
      setJourneys(journeysRes.data.filter(j => j.is_active).slice(0, 2));
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const QuickActionCard = ({ icon: Icon, title, description, to, color }) => (
    <Link to={to}>
      <Card className="rounded-2xl border hover:shadow-md transition-all duration-300 cursor-pointer hover:-translate-y-1 h-full">
        <CardHeader>
          <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center mb-2`}>
            <Icon className="h-6 w-6" />
          </div>
          <CardTitle className="font-serif text-xl">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <div className="noise-overlay" />
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-2" data-testid="user-dashboard">
            {t('welcomeBack')}, {user?.full_name?.split(' ')[0]}
          </h1>
          <p className="text-lg text-muted-foreground">{t('continueJourney')}</p>
        </div>

        {/* Daily Quote */}
        <Card className="mb-12 rounded-2xl bg-gradient-to-br from-lime-50 to-stone-50 border-lime-100" data-testid="daily-quote-card">
          <CardContent className="py-6">
            <div className="flex items-start gap-4">
              <Sparkles className="h-8 w-8 text-accent-foreground flex-shrink-0 mt-1" />
              <div className="flex-1">
                <p className="text-lg md:text-xl leading-relaxed font-serif italic text-foreground mb-3">
                  "{dailyQuote.text}"
                </p>
                <p className="text-sm text-muted-foreground">
                  — {dailyQuote.author}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mb-12">
          <h2 className="font-serif text-2xl mb-6">{t('quickActions')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <QuickActionCard
              icon={Sparkles}
              title={t('dailyWisdom')}
              description={t('ancientTeachings')}
              to="/dashboard/inspiration"
              color="bg-accent"
            />
            <QuickActionCard
              icon={AlertCircle}
              title={t('emergencyCalm')}
              description={t('panicRelief')}
              to="/dashboard/emergency"
              color="bg-red-100"
            />
            <QuickActionCard
              icon={MessageCircle}
              title={t('aiChat')}
              description={t('getRitualHelp')}
              to="/dashboard/chat"
              color="bg-stone-100"
            />
            <QuickActionCard
              icon={Smile}
              title={t('gratitude')}
              description={t('dailyPractice')}
              to="/dashboard/gratitude"
              color="bg-stone-100"
            />
            <QuickActionCard
              icon={Flame}
              title={t('streaks')}
              description={t('trackConsistency')}
              to="/dashboard/streaks"
              color="bg-stone-100"
            />
            <QuickActionCard
              icon={BookOpen}
              title={t('rituals')}
              description={t('yourLibrary')}
              to="/dashboard/rituals"
              color="bg-stone-100"
            />
            <QuickActionCard
              icon={TrendingUp}
              title={t('journeys')}
              description={t('multiDayPaths')}
              to="/dashboard/journeys"
              color="bg-stone-100"
            />
            <QuickActionCard
              icon={Heart}
              title={t('patterns')}
              description={t('emotionalInsights')}
              to="/dashboard/patterns"
              color="bg-stone-100"
            />
          </div>
        </div>

        {/* Recent Rituals */}
        {rituals.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl">Recent Rituals</h2>
              <Link to="/dashboard/rituals">
                <Button variant="ghost" className="rounded-full" data-testid="view-all-rituals-btn">
                  View all
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {rituals.map((ritual) => (
                <Card key={ritual.id} className="rounded-2xl">
                  <CardHeader>
                    <CardTitle className="font-serif text-lg">{ritual.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{ritual.intention}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{ritual.duration_minutes} min</span>
                      <span>•</span>
                      <span>{ritual.completed_count} times</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Active Journeys */}
        {journeys.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl">Active Journeys</h2>
              <Link to="/dashboard/journeys">
                <Button variant="ghost" className="rounded-full">
                  View all
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {journeys.map((journey) => (
                <Card key={journey.id} className="rounded-2xl">
                  <CardHeader>
                    <CardTitle className="font-serif text-lg">{journey.title}</CardTitle>
                    <CardDescription>{journey.goal}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span className="font-medium">
                          Day {journey.current_day + 1} of {journey.duration_days}
                        </span>
                      </div>
                      <div className="w-full bg-stone-100 rounded-full h-2">
                        <div 
                          className="bg-accent rounded-full h-2 transition-all"
                          style={{ width: `${((journey.current_day + 1) / journey.duration_days) * 100}%` }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && rituals.length === 0 && journeys.length === 0 && (
          <Card className="rounded-2xl text-center py-12">
            <CardContent>
              <Sparkles className="h-16 w-16 text-accent mx-auto mb-4" />
              <h3 className="font-serif text-2xl mb-2">Start Your Journey</h3>
              <p className="text-muted-foreground mb-6">
                Chat with the AI Ritual Architect to create your first personalized ritual
              </p>
              <Link to="/dashboard/chat">
                <Button className="rounded-full" data-testid="start-chat-btn">
                  Start Chat
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;