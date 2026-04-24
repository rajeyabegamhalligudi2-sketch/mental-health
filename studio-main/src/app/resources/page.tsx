'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Image from 'next/image';
import {PlaceHolderImages} from '@/lib/placeholder-images';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs';
import {Badge} from '@/components/ui/badge';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  PlayCircle,
  Headphones,
  BookText,
  Globe,
  Search,
  Languages,
  Clock,
  ExternalLink,
} from 'lucide-react';

const resources = [
  {
    id: '1',
    title: 'Mindfulness for Exam Stress',
    type: 'video',
    category: 'Anxiety',
    language: 'English, Hindi',
    duration: '15 mins',
    imageId: 'resource-meditation',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    description: 'Learn simple breathing exercises and grounding techniques to stay calm during high-pressure exam periods.',
  },
  {
    id: '2',
    title: 'The Art of Sleep Hygiene',
    type: 'guide',
    category: 'Wellness',
    language: 'English, Spanish',
    duration: '10 min read',
    imageId: 'resource-sleep',
    description: 'A comprehensive guide on creating the perfect bedtime routine to improve sleep quality and daily energy levels.',
    content: `Optimal sleep is the foundation of mental health. Follow these three key pillars:

    1. Consistency: Go to bed and wake up at the same time, even on weekends. This helps regulate your body's internal clock.
    2. Environment: Keep your bedroom dark, cool, and quiet. Consider using blackout curtains or a white noise machine if needed.
    3. Routine: Wind down with reading, journaling, or light stretching 30 minutes before sleep. Avoid screens as blue light suppresses melatonin.`
  },
  {
    id: '3',
    title: 'Calming Campus Walks',
    type: 'audio',
    category: 'Relaxation',
    language: 'Bilingual',
    duration: '20 mins',
    imageId: 'resource-stress',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    description: 'A guided audio experience designed to be listened to while walking across campus to reduce physiological stress.',
  },
  {
    id: '4',
    title: 'Managing Burnout in Grad School',
    type: 'video',
    category: 'Productivity',
    language: 'English',
    duration: '45 mins',
    imageId: 'resource-meditation',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    description: 'Expert advice for PhD and Master students on identifying and overcoming academic exhaustion.',
  },
  {
    id: '5',
    title: 'Guided Deep Breathing',
    type: 'audio',
    category: 'Relaxation',
    language: 'Universal',
    duration: '5 mins',
    imageId: 'resource-stress',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    description: 'A quick 5-minute audio session for immediate relief from sudden anxiety or panic symptoms.',
  },
  {
    id: '6',
    title: 'Navigating Social Anxiety',
    type: 'guide',
    category: 'Social',
    language: 'Multi-lingual',
    duration: '12 min read',
    imageId: 'resource-sleep',
    description: 'Practical strategies for managing social interactions and building confidence in a campus environment.',
    content: `Social anxiety on campus is very common among students. Try these evidence-based techniques:

    1. Small Steps: Start with low-pressure interactions, like saying hello to a librarian or a classmate you recognize.
    2. Focus Outward: Pay attention to the conversation details rather than your own internal dialogue or physical sensations.
    3. Mindful Breathing: Use deep belly breaths to calm your nervous system before entering social spaces or during uncomfortable moments.`
  },
];

export default function ResourceHub() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const getIcon = (type: string) => {
    switch(type) {
      case 'video': return <PlayCircle className="h-5 w-5" />;
      case 'audio': return <Headphones className="h-5 w-5" />;
      case 'guide': return <BookText className="h-5 w-5" />;
      default: return <BookText className="h-5 w-5" />;
    }
  };

  const filteredResources = resources.filter(res => 
    res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    res.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isMounted) return null;

  const ResourceGrid = ({ items }: { items: typeof resources }) => (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const img = PlaceHolderImages.find(p => p.id === item.imageId);
        return (
          <Card key={item.id} className="group overflow-hidden border shadow-sm transition-all hover:shadow-md flex flex-col">
            <div className="relative h-48 w-full overflow-hidden">
              {img && (
                <Image
                  src={img.imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                  data-ai-hint={img.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-3 left-3 flex gap-2">
                <Badge variant="secondary" className="bg-white/20 text-white backdrop-blur-md border-none text-[10px]">
                  {item.duration}
                </Badge>
                <Badge variant="secondary" className="bg-primary/80 text-white border-none text-[10px]">
                  {item.category}
                </Badge>
              </div>
              <div className="absolute top-3 right-3 bg-white/10 backdrop-blur-md rounded-full p-2 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                {getIcon(item.type)}
              </div>
            </div>
            <CardHeader className="p-5 flex-1">
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                <Globe className="h-3 w-3" />
                {item.language}
              </div>
              <CardTitle className="font-headline text-lg group-hover:text-primary transition-colors line-clamp-2">
                {item.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full rounded-full gap-2" suppressHydrationWarning>
                    {getIcon(item.type)}
                    {item.type === 'video' ? 'Play Video' : item.type === 'audio' ? 'Listen Now' : 'Read Guide'}
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden rounded-2xl border-none">
                  {item.type === 'video' ? (
                    <div className="flex flex-col">
                      <video 
                        controls 
                        autoPlay 
                        className="w-full aspect-video bg-black"
                        src={item.videoUrl}
                      >
                        Your browser does not support the video tag.
                      </video>
                      <div className="p-6 bg-background">
                        <DialogHeader>
                          <DialogTitle className="font-headline text-2xl mb-1">{item.title}</DialogTitle>
                          <DialogDescription className="text-sm">
                            {item.description}
                          </DialogDescription>
                        </DialogHeader>
                      </div>
                    </div>
                  ) : item.type === 'audio' ? (
                    <div className="p-6 bg-background">
                      <DialogHeader>
                        <DialogTitle className="font-headline text-2xl mb-2">{item.title}</DialogTitle>
                        <DialogDescription className="text-base leading-relaxed">
                          {item.description}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="mt-6 p-8 rounded-xl border bg-muted/30 flex flex-col items-center">
                        <audio controls autoPlay className="w-full" src={item.audioUrl}>
                          Your browser does not support the audio element.
                        </audio>
                      </div>
                    </div>
                  ) : (
                    <div className="p-6 bg-background">
                      <DialogHeader>
                        <DialogTitle className="font-headline text-2xl mb-2">{item.title}</DialogTitle>
                        <DialogDescription className="text-base leading-relaxed">
                          {item.description}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="mt-4 space-y-4 max-h-[400px] overflow-y-auto pr-2">
                         <div className="prose prose-sm max-w-none text-foreground leading-relaxed whitespace-pre-line">
                           {item.content}
                         </div>
                      </div>
                    </div>
                  )}
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="container mx-auto max-w-6xl flex-1 px-4 py-8">
        <div className="mb-12 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight">Wellness Hub</h1>
          <p className="mt-4 mx-auto max-w-2xl text-muted-foreground">
            A curated library of digital resources, relaxation techniques, and mental wellness guides 
            adapted to regional contexts and campus life.
          </p>
          
          <div className="mt-8 flex max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search guides, audio, videos..." 
              className="pl-10 rounded-full bg-white shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              suppressHydrationWarning
            />
          </div>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <TabsList className="bg-muted/50 rounded-full p-1 self-start">
              <TabsTrigger value="all" className="rounded-full">All Resources</TabsTrigger>
              <TabsTrigger value="video" className="rounded-full">Videos</TabsTrigger>
              <TabsTrigger value="audio" className="rounded-full">Audio</TabsTrigger>
              <TabsTrigger value="guide" className="rounded-full">Guides</TabsTrigger>
            </TabsList>
            
            <div className="flex items-center gap-2 text-sm font-medium text-primary bg-primary/5 px-4 py-2 rounded-full border border-primary/10">
              <Languages className="h-4 w-4" />
              Available in Multiple Languages
            </div>
          </div>

          <TabsContent value="all" className="mt-0 outline-none focus-visible:ring-0">
            <ResourceGrid items={filteredResources} />
          </TabsContent>
          
          <TabsContent value="video" className="mt-0 outline-none focus-visible:ring-0">
            <ResourceGrid items={filteredResources.filter(r => r.type === 'video')} />
          </TabsContent>

          <TabsContent value="audio" className="mt-0 outline-none focus-visible:ring-0">
            <ResourceGrid items={filteredResources.filter(r => r.type === 'audio')} />
          </TabsContent>

          <TabsContent value="guide" className="mt-0 outline-none focus-visible:ring-0">
            <ResourceGrid items={filteredResources.filter(r => r.type === 'guide')} />
          </TabsContent>
        </Tabs>

        <section className="mt-20 rounded-3xl bg-secondary/5 p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-headline text-3xl font-bold">Culturally Adapted Support</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Mental wellness isn't one-size-fits-all. Our resources are specifically curated to address 
                the unique academic, social, and cultural challenges faced by students in our region.
              </p>
              <Button size="lg" className="rounded-full" suppressHydrationWarning>Request a Specific Language</Button>
            </div>
            <div className="relative">
              <div className="absolute -inset-2 rounded-2xl bg-white/40 blur-lg" />
              <div className="relative rounded-2xl bg-white p-6 shadow-xl border border-secondary/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-12 w-12 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold">
                    GL
                  </div>
                  <div>
                    <h4 className="font-bold">Latest Translation</h4>
                    <p className="text-xs text-muted-foreground">New guides available in several regional languages</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[75%]" />
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-secondary w-[45%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
