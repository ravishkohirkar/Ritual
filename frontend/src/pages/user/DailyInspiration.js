import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCw, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/Navbar';
import { indianQuotes, indianStories } from '@/utils/indianWisdom';

const dailyQuotes = [
  { text: "You are not your thoughts. You are the awareness behind them.", author: "Unknown" },
  { text: "Transformation isn't about becoming someone else. It's about becoming more of who you truly are.", author: "RitualOS" },
  { text: "Small daily rituals create the person you're becoming.", author: "James Clear" },
  { text: "The present moment is the only time over which we have dominion.", author: "Thích Nhất Hạnh" },
  { text: "You don't have to be perfect. You just have to show up.", author: "Unknown" },
  { text: "Healing happens when you stop trying to fix yourself and start accepting where you are.", author: "Unknown" },
  { text: "Your anxiety doesn't define you. It's just weather passing through.", author: "RitualOS" },
  { text: "Between stimulus and response there is a space. In that space is our power to choose.", author: "Viktor Frankl" },
  { text: "The only way out is through.", author: "Robert Frost" },
  { text: "You are allowed to be both a masterpiece and a work in progress simultaneously.", author: "Sophia Bush" },
  { text: "Self-care is how you take your power back.", author: "Lalah Delia" },
  { text: "The wound is the place where the Light enters you.", author: "Rumi" },
  { text: "You can't stop the waves, but you can learn to surf.", author: "Jon Kabat-Zinn" },
  { text: "Breathe. It's just a bad day, not a bad life.", author: "Unknown" },
  { text: "The most important relationship is the one you have with yourself.", author: "Diane Von Furstenberg" }
];

const dailyStories = [
  {
    title: "The Cracked Pot",
    story: "A water bearer had two large pots. One was perfect, the other had a crack. The perfect pot was proud, delivering a full portion of water. The cracked pot was ashamed, arriving half empty.\n\nOne day, the cracked pot spoke: 'I am ashamed. This crack in my side causes water to leak out all the way back to your house.'\n\nThe water bearer smiled. 'Did you notice the flowers on your side of the path, but not on the other pot's side? I've always known about your flaw, so I planted flower seeds on your side. Every day while we walk back, you water them. For two years I have been able to pick these beautiful flowers to decorate my table. Without you being just the way you are, there would not be this beauty.'",
    moral: "Your flaws and imperfections are not weaknesses—they can create beauty and meaning in unexpected ways. What you see as broken might be exactly what the world needs."
  },
  {
    title: "The Stone Cutter",
    story: "A stone cutter was unhappy with his life. One day, he saw a wealthy merchant and wished to be rich. His wish was granted.\n\nAs a merchant, he saw a powerful official and wished to be powerful. Again, granted.\n\nAs an official, he felt the scorching sun and wished to be the sun. He became the sun.\n\nBut a cloud blocked his rays. He wished to be a cloud. As a cloud, he poured rain but couldn't move a massive stone. He wished to be the stone.\n\nAs a stone, he felt a chisel breaking him apart. He looked down and saw a stone cutter working. He realized that as a stone cutter, he had the power to shape stone.",
    moral: "Often the power we seek is already within us. Instead of wanting to be someone else, discover the strength in who you already are."
  },
  {
    title: "The Two Wolves",
    story: "A grandfather tells his grandson about two wolves fighting inside him.\n\n'One wolf is fear, anger, envy, regret, greed, arrogance, self-pity, guilt, resentment, and ego.'\n\n'The other is joy, peace, love, hope, serenity, humility, kindness, empathy, generosity, truth, and compassion.'\n\nThe grandson asks, 'Which wolf wins?'\n\nThe grandfather replies: 'The one you feed.'",
    moral: "Every day, you choose which version of yourself to nurture. Your attention is the most powerful tool for transformation. What you focus on grows."
  },
  {
    title: "The Bamboo Tree",
    story: "When you plant bamboo, you water and fertilize it for years. For the first four years, you see almost nothing above ground.\n\nMany give up, thinking the seed is dead.\n\nBut in year five, the bamboo shoots up 80 feet in just six weeks.\n\nThe question is: Did the bamboo grow 80 feet in six weeks, or in five years?\n\nThe answer: It grew in five years. Those first four years, the bamboo was developing a massive root system underground—a foundation strong enough to support its dramatic growth.",
    moral: "Transformation often happens beneath the surface before you see any results. Trust the process. Your daily rituals are building roots, even when you can't see growth yet."
  },
  {
    title: "The Starfish Story",
    story: "An old man walked along a beach covered with thousands of starfish washed ashore. A young girl was throwing them back into the ocean, one by one.\n\n'Why do you bother?' the man asked. 'You can't possibly make a difference—there are too many.'\n\nThe girl picked up another starfish, looked at it, and threw it into the waves.\n\n'I made a difference to that one,' she said.",
    moral: "You don't have to fix everything to matter. One small ritual, one moment of self-compassion, one breath of awareness—it makes a difference. Start where you are."
  },
  {
    title: "The Empty Cup",
    story: "A learned professor visited a Zen master to learn about Zen. The master served tea.\n\nHe poured the visitor's cup full, then kept pouring. Tea overflowed onto the table and floor.\n\n'Stop! The cup is full. No more will go in!' the professor said.\n\n'Like this cup,' the master replied, 'you are full of your own opinions and ideas. How can I show you Zen unless you first empty your cup?'",
    moral: "To learn and grow, you must sometimes let go of what you think you know. Being 'empty' isn't weakness—it's openness to transformation."
  },
  {
    title: "The Buddha and the Angry Man",
    story: "A man interrupted the Buddha's teaching, shouting insults. The Buddha stayed calm. When the man finished, the Buddha asked:\n\n'If someone offers you a gift and you refuse it, to whom does the gift belong?'\n\n'To the one who offered it,' the man replied.\n\n'Exactly,' said the Buddha. 'You have offered me anger, but I do not accept it. So it remains yours.'",
    moral: "You choose what energy you accept from others and yourself. You don't have to carry every negative thought or emotion that arises. You can simply observe it and let it pass."
  }
];

const DailyInspiration = () => {
  const [quote, setQuote] = useState(null);
  const [story, setStory] = useState(null);

  const getDailyContent = () => {
    const today = new Date().toDateString();
    const savedDate = localStorage.getItem('dailyContentDate');
    
    if (savedDate !== today) {
      // New day - get new content based on day of year
      const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
      const quoteIndex = dayOfYear % indianQuotes.length;
      const storyIndex = dayOfYear % indianStories.length;
      
      const selectedQuote = indianQuotes[quoteIndex];
      const selectedStory = indianStories[storyIndex];
      
      localStorage.setItem('dailyContentDate', today);
      localStorage.setItem('dailyQuote', JSON.stringify(selectedQuote));
      localStorage.setItem('dailyStory', JSON.stringify(selectedStory));
      
      setQuote(selectedQuote);
      setStory(selectedStory);
    } else {
      // Same day - use saved content
      const savedQuote = localStorage.getItem('dailyQuote');
      const savedStory = localStorage.getItem('dailyStory');
      
      if (savedQuote) setQuote(JSON.parse(savedQuote));
      if (savedStory) setStory(JSON.parse(savedStory));
    }
  };

  useEffect(() => {
    getDailyContent();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <div className="noise-overlay" />
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-2" data-testid="daily-inspiration">
              Daily Wisdom
            </h1>
            <p className="text-lg text-muted-foreground">Ancient Indian wisdom for modern transformation</p>
          </div>
        </div>

        <div className="space-y-8">
          {/* Daily Quote */}
          {quote && (
            <Card className="rounded-2xl bg-gradient-to-br from-lime-50 to-stone-50 border-lime-100" data-testid="daily-quote-card">
              <CardHeader>
                <CardTitle className="font-serif text-2xl flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-accent-foreground" />
                  Wisdom of the Day
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-xl md:text-2xl leading-relaxed font-serif italic text-foreground">
                  "{quote.text}"
                </p>
                <div className="text-muted-foreground text-right space-y-1">
                  <p className="font-medium">— {quote.author}</p>
                  <p className="text-sm">from {quote.source}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Daily Story */}
          {story && (
            <Card className="rounded-2xl" data-testid="daily-story-card">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="font-serif text-2xl mb-2">{story.title}</CardTitle>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <BookOpen className="h-4 w-4" />
                      from {story.source}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="prose max-w-none">
                  {story.story.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="leading-relaxed text-foreground mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>
                
                <div className="bg-accent/10 rounded-xl p-6 border border-accent/20">
                  <h3 className="font-serif text-lg mb-2 text-accent-foreground">The Teaching:</h3>
                  <p className="leading-relaxed text-foreground">{story.moral}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Reflection Prompt */}
          <Card className="rounded-2xl bg-stone-50">
            <CardContent className="py-6">
              <p className="text-center text-muted-foreground italic">
                Take a moment to reflect: How does this wisdom apply to your journey today?
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DailyInspiration;