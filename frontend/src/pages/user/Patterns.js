import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { TrendingUp, Activity } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';

const Patterns = () => {
  const [patterns, setPatterns] = useState([]);
  const [emotionsFreq, setEmotionsFreq] = useState({});
  const [loading, setLoading] = useState(true);

  const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

  useEffect(() => {
    fetchPatterns();
  }, []);

  const fetchPatterns = async () => {
    try {
      const response = await axios.get(`${API_URL}/patterns`);
      setPatterns(response.data.patterns);
      setEmotionsFreq(response.data.emotions_frequency);
    } catch (error) {
      toast.error('Failed to fetch patterns');
    } finally {
      setLoading(false);
    }
  };

  const emotionColors = {
    anxiety: 'bg-orange-100 text-orange-900',
    stress: 'bg-red-100 text-red-900',
    overwhelm: 'bg-purple-100 text-purple-900',
    sadness: 'bg-blue-100 text-blue-900',
    joy: 'bg-green-100 text-green-900',
    calm: 'bg-teal-100 text-teal-900',
    anger: 'bg-rose-100 text-rose-900',
    fear: 'bg-amber-100 text-amber-900'
  };

  const getEmotionColor = (emotion) => {
    return emotionColors[emotion.toLowerCase()] || 'bg-stone-100 text-stone-900';
  };

  const maxFreq = Math.max(...Object.values(emotionsFreq), 1);

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <div className="noise-overlay" />
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        <div className="mb-8">
          <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-2" data-testid="patterns-page">
            Emotional Patterns
          </h1>
          <p className="text-lg text-muted-foreground">Insights from your emotional journey</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Patterns Insights */}
            <div className="lg:col-span-2">
              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="font-serif text-2xl flex items-center gap-2">
                    <TrendingUp className="h-6 w-6 text-accent-foreground" />
                    Key Patterns
                  </CardTitle>
                  <CardDescription>
                    AI-detected patterns from your emotional check-ins
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {patterns.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">
                      Not enough data yet. Keep checking in to see patterns emerge.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {patterns.map((pattern, index) => (
                        <div 
                          key={index}
                          className="p-4 bg-stone-50 rounded-xl border border-stone-100"
                          data-testid={`pattern-${index}`}
                        >
                          <p className="leading-relaxed">{pattern}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Emotions Frequency */}
            <div>
              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="font-serif text-2xl flex items-center gap-2">
                    <Activity className="h-6 w-6 text-accent-foreground" />
                    Emotion Frequency
                  </CardTitle>
                  <CardDescription>
                    Your most common emotions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {Object.keys(emotionsFreq).length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">
                      No emotions tracked yet.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {Object.entries(emotionsFreq)
                        .sort((a, b) => b[1] - a[1])
                        .map(([emotion, count]) => (
                          <div key={emotion} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span 
                                className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getEmotionColor(emotion)}`}
                                data-testid={`emotion-${emotion}`}
                              >
                                {emotion}
                              </span>
                              <span className="text-sm text-muted-foreground">{count}x</span>
                            </div>
                            <div className="w-full bg-stone-100 rounded-full h-1.5">
                              <div 
                                className="bg-accent rounded-full h-1.5 transition-all"
                                style={{ width: `${(count / maxFreq) * 100}%` }}
                              />
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Insights Card */}
        {!loading && Object.keys(emotionsFreq).length > 0 && (
          <Card className="rounded-2xl mt-6 bg-accent/10 border-accent/20">
            <CardContent className="py-6">
              <p className="text-sm leading-relaxed">
                <strong>Insight:</strong> Understanding your emotional patterns is the first step toward transformation. 
                The AI Ritual Architect uses these insights to design rituals that address your specific patterns.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Patterns;