import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Heart, Plus } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

const Gratitude = () => {
  const [gratitudeItems, setGratitudeItems] = useState(['', '', '']);
  const [todayEntry, setTodayEntry] = useState(null);
  const [pastEntries, setPastEntries] = useState([]);
  const [loading, setLoading] = useState(false);

  const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

  useEffect(() => {
    fetchGratitudeData();
  }, []);

  const fetchGratitudeData = async () => {
    try {
      const [todayRes, pastRes] = await Promise.all([
        axios.get(`${API_URL}/gratitude/today`),
        axios.get(`${API_URL}/gratitude`)
      ]);
      
      setTodayEntry(todayRes.data);
      setPastEntries(pastRes.data);
    } catch (error) {
      console.error('Failed to fetch gratitude data:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validItems = gratitudeItems.filter(item => item.trim());
    if (validItems.length === 0) {
      toast.error('Please add at least one gratitude item');
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API_URL}/gratitude`, {
        gratitude_items: validItems
      });
      
      toast.success('Gratitude saved! 🙏');
      setGratitudeItems(['', '', '']);
      fetchGratitudeData();
    } catch (error) {
      toast.error('Failed to save gratitude');
    } finally {
      setLoading(false);
    }
  };

  const handleItemChange = (index, value) => {
    const newItems = [...gratitudeItems];
    newItems[index] = value;
    setGratitudeItems(newItems);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <div className="noise-overlay" />
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        <div className="mb-8">
          <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-2" data-testid="gratitude-page">
            Daily Gratitude
          </h1>
          <p className="text-lg text-muted-foreground">What are you grateful for today?</p>
        </div>

        {/* Today's Gratitude */}
        {!todayEntry ? (
          <Card className="rounded-2xl mb-8 bg-gradient-to-br from-pink-50 to-red-50 border-pink-100">
            <CardHeader>
              <CardTitle className="font-serif text-2xl flex items-center gap-2">
                <Heart className="h-6 w-6 text-red-500" />
                Today's Gratitude Practice
              </CardTitle>
              <CardDescription>
                Write 3 things you're grateful for. They can be as small as a warm cup of tea or as big as a life-changing moment.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {gratitudeItems.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-sm font-medium text-red-900">
                      {index + 1}
                    </span>
                    <Input
                      placeholder="I'm grateful for..."
                      value={item}
                      onChange={(e) => handleItemChange(index, e.target.value)}
                      className="rounded-xl"
                      data-testid={`gratitude-input-${index}`}
                    />
                  </div>
                ))}
                <Button
                  type="submit"
                  className="w-full rounded-full"
                  disabled={loading}
                  data-testid="save-gratitude-btn"
                >
                  Save Today's Gratitude
                </Button>
              </form>
            </CardContent>
          </Card>
        ) : (
          <Card className="rounded-2xl mb-8 bg-gradient-to-br from-green-50 to-emerald-50 border-green-100">
            <CardHeader>
              <CardTitle className="font-serif text-2xl flex items-center gap-2">
                <Heart className="h-6 w-6 text-green-600 fill-green-600" />
                You practiced gratitude today! ✨
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {todayEntry.gratitude_items.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-sm font-medium text-green-900 mt-1">
                      {index + 1}
                    </span>
                    <p className="flex-1 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Past Entries */}
        {pastEntries.length > 0 && (
          <div>
            <h2 className="font-serif text-2xl mb-6">Your Gratitude Journey</h2>
            <div className="space-y-4">
              {pastEntries.slice(0, 7).map((entry, index) => (
                <Card key={entry.id || index} className="rounded-2xl">
                  <CardContent className="py-4">
                    <div className="text-sm text-muted-foreground mb-3">
                      {new Date(entry.timestamp).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </div>
                    <div className="space-y-2">
                      {entry.gratitude_items.map((item, idx) => (
                        <p key={idx} className="text-sm leading-relaxed">• {item}</p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Motivation */}
        <Card className="rounded-2xl mt-8 bg-accent/10 border-accent/20">
          <CardContent className="py-6 text-center">
            <p className="text-sm leading-relaxed">
              <strong>Why Gratitude?</strong> Research shows that daily gratitude practice improves mental health, reduces stress, and increases overall life satisfaction. Just 3 minutes a day can reshape your brain's neural pathways.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Gratitude;