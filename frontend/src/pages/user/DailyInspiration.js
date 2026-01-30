import React, { useState, useEffect } from 'react';
import { Sparkles, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { useLanguage } from '@/context/LanguageContext';

// Multilingual quotes and stories
const getLocalizedContent = (language) => {
  const content = {
    en: {
      pageTitle: 'Daily Wisdom',
      pageSubtitle: 'Timeless wisdom for modern transformation',
      quoteOfDay: 'Wisdom of the Day',
      storyTitle: 'Story of the Day',
      theTeaching: 'The Teaching:',
      reflectionPrompt: 'Take a moment to reflect: How does this wisdom apply to your journey today?',
      quotes: [
        { text: "You have the right to work, but never to the fruit of work.", author: "Bhagavad Gita 2.47" },
        { text: "The mind is restless and difficult to restrain, but it is subdued by practice.", author: "Bhagavad Gita 6.35" },
        { text: "You are what your deep, driving desire is.", author: "Brihadaranyaka Upanishad 4.4.5" }
      ],
      stories: [
        {
          title: "The Two Birds",
          story: "Two birds, inseparable companions, perch on the same tree. One eats the fruit, the other looks on without eating. The first bird is busy with pleasures and pains. The second bird witnesses everything but remains at peace.",
          moral: "Within you exists both the doer and the witness. When you identify with the witness—your true Self—you transcend all suffering."
        }
      ]
    },
    hi: {
      pageTitle: 'दैनिक ज्ञान',
      pageSubtitle: 'आधुनिक परिवर्तन के लिए कालातीत ज्ञान',
      quoteOfDay: 'आज का ज्ञान',
      storyTitle: 'आज की कहानी',
      theTeaching: 'शिक्षा:',
      reflectionPrompt: 'एक पल रुककर सोचें: यह ज्ञान आज आपकी यात्रा पर कैसे लागू होता है?',
      quotes: [
        { text: "कर्म करने में तुम्हारा अधिकार है, लेकिन फल में कभी नहीं।", author: "भगवद गीता 2.47" },
        { text: "मन चंचल और कठिन है, लेकिन अभ्यास से वश में किया जा सकता है।", author: "भगवद गीता 6.35" },
        { text: "तुम वही हो जो तुम्हारी गहरी इच्छा है।", author: "बृहदारण्यक उपनिषद 4.4.5" }
      ],
      stories: [
        {
          title: "दो पक्षी",
          story: "दो पक्षी, अविभाज्य साथी, एक ही पेड़ पर बैठते हैं। एक फल खाता है, दूसरा बिना खाए देखता रहता है। पहला पक्षी सुख-दुख में व्यस्त है। दूसरा पक्षी सब कुछ देखता है लेकिन शांत रहता है।",
          moral: "आपके भीतर कर्ता और साक्षी दोनों मौजूद हैं। जब आप साक्षी से पहचान करते हैं—आपका सच्चा स्व—आप सभी दुखों से परे हो जाते हैं।"
        }
      ]
    },
    te: {
      pageTitle: 'దినచర్య జ్ఞానం',
      pageSubtitle: 'ఆధునిక పరిణామానికి శాశ్వత జ్ఞానం',
      quoteOfDay: 'నేటి జ్ఞానం',
      storyTitle: 'నేటి కథ',
      theTeaching: 'బోధన:',
      reflectionPrompt: 'ఆలోచించండి: ఈ జ్ఞానం నేడు మీ ప్రయాణానికి ఎలా వర్తిస్తుంది?',
      quotes: [
        { text: "పని చేసే హక్కు మీకు ఉంది, కానీ ఫలితంపై ఎప్పుడూ కాదు.", author: "భగవద్గీత 2.47" },
        { text: "మనస్సు చంచలమైనది మరియు నిగ్రహించడం కష్టం, కానీ అభ్యాసంతో దాన్ని వశం చేయవచ్చు.", author: "భగవద్గీత 6.35" },
        { text: "మీరు మీ లోతైన కోరిక వంటివారు.", author: "బృహదారణ్యక ఉపనిషత్ 4.4.5" }
      ],
      stories: [
        {
          title: "రెండు పక్షులు",
          story: "రెండు పక్షులు, విడదీయరాని సహచరులు, ఒకే చెట్టుపై కూర్చుంటాయి. ఒకటి పండు తింటుంది, మరొకటి తినకుండా చూస్తూ ఉంటుంది. మొదటి పక్షి ఆనందం-బాధలలో బిజీగా ఉంటుంది. రెండవ పక్షి అన్నీ చూస్తుంది కానీ శాంతంగా ఉంటుంది.",
          moral: "మీలో కర్త మరియు సాక్షి రెండూ ఉన్నాయి. మీరు సాక్షితో గుర్తించినప్పుడు—మీ నిజమైన స్వరూపం—మీరు అన్ని బాధలను అధిగమిస్తారు."
        }
      ]
    }
  };
  
  return content[language] || content.en;
};

const DailyInspiration = () => {
  const { language } = useLanguage();
  const [quote, setQuote] = useState(null);
  const [story, setStory] = useState(null);
  
  const content = getLocalizedContent(language);

  useEffect(() => {
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
    const quoteIndex = dayOfYear % content.quotes.length;
    const storyIndex = dayOfYear % content.stories.length;
    
    setQuote(content.quotes[quoteIndex]);
    setStory(content.stories[storyIndex]);
  }, [language]);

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
            <p className="text-lg text-muted-foreground">Timeless wisdom for modern transformation</p>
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