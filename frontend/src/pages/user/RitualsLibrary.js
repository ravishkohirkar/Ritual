import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Clock, Heart, Check } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from 'sonner';

const RitualsLibrary = () => {
  const [rituals, setRituals] = useState([]);
  const [selectedRitual, setSelectedRitual] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

  useEffect(() => {
    fetchRituals();
  }, []);

  const fetchRituals = async () => {
    try {
      const response = await axios.get(`${API_URL}/rituals`);
      setRituals(response.data);
    } catch (error) {
      toast.error('Failed to fetch rituals');
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async (ritualId) => {
    try {
      await axios.post(`${API_URL}/rituals/${ritualId}/complete`);
      toast.success('Ritual completed!');
      fetchRituals();
    } catch (error) {
      toast.error('Failed to mark as complete');
    }
  };

  const handleFavorite = async (ritualId) => {
    try {
      await axios.post(`${API_URL}/rituals/${ritualId}/favorite`);
      toast.success('Favorite updated');
      fetchRituals();
    } catch (error) {
      toast.error('Failed to update favorite');
    }
  };

  const RitualCard = ({ ritual }) => (
    <Card 
      className="rounded-2xl hover:shadow-md transition-all duration-300 cursor-pointer hover:-translate-y-1 h-full"
      onClick={() => setSelectedRitual(ritual)}
      data-testid={`ritual-card-${ritual.id}`}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="font-serif text-xl mb-2">{ritual.title}</CardTitle>
            <CardDescription className="line-clamp-2">{ritual.intention}</CardDescription>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="p-1 h-8 w-8 rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              handleFavorite(ritual.id);
            }}
          >
            <Heart className={`h-5 w-5 ${ritual.is_favorite ? 'fill-red-500 text-red-500' : ''}`} />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{ritual.duration_minutes} min</span>
            </div>
            <span>•</span>
            <span className="inline-flex px-2 py-1 bg-accent/20 rounded-full text-xs">
              {ritual.category}
            </span>
          </div>
          <div className="text-sm text-muted-foreground">
            Completed {ritual.completed_count} times
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <div className="noise-overlay" />
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        <div className="mb-8">
          <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-2" data-testid="rituals-library">
            My Rituals
          </h1>
          <p className="text-lg text-muted-foreground">Your personal ritual library</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : rituals.length === 0 ? (
          <Card className="rounded-2xl text-center py-12">
            <CardContent>
              <p className="text-lg text-muted-foreground">
                No rituals yet. Start a chat with the AI to create your first ritual.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rituals.map((ritual) => (
              <RitualCard key={ritual.id} ritual={ritual} />
            ))}
          </div>
        )}
      </div>

      {/* Ritual Detail Dialog */}
      <Dialog open={!!selectedRitual} onOpenChange={() => setSelectedRitual(null)}>
        <DialogContent className="max-w-2xl rounded-2xl">
          {selectedRitual && (
            <>
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl">{selectedRitual.title}</DialogTitle>
                <DialogDescription>{selectedRitual.intention}</DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6">
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{selectedRitual.duration_minutes} minutes</span>
                  </div>
                  <span className="inline-flex px-3 py-1 bg-accent/20 rounded-full text-sm">
                    {selectedRitual.category}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-lg mb-2">When to use:</h3>
                  <p className="text-muted-foreground">{selectedRitual.when_to_use}</p>
                </div>

                <div>
                  <h3 className="font-serif text-lg mb-3">Steps:</h3>
                  <ol className="space-y-3">
                    {selectedRitual.steps.map((step, index) => (
                      <li key={index} className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent flex items-center justify-center text-sm font-medium text-accent-foreground">
                          {index + 1}
                        </span>
                        <span className="flex-1 leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    className="flex-1 rounded-full"
                    onClick={() => {
                      handleComplete(selectedRitual.id);
                      setSelectedRitual(null);
                    }}
                    data-testid="complete-ritual-btn"
                  >
                    <Check className="mr-2 h-5 w-5" />
                    Mark as Complete
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-full"
                    onClick={() => handleFavorite(selectedRitual.id)}
                  >
                    <Heart className={`h-5 w-5 ${selectedRitual.is_favorite ? 'fill-red-500 text-red-500' : ''}`} />
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RitualsLibrary;